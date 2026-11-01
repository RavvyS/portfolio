require('./register-typescript.cjs');
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { randomBytes } = require('node:crypto');
const { mkdtemp, rm } = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { portfolioSchema } = require('../lib/portfolio-schema.ts');
const defaults = require('../data/portfolio.json');
const auth = require('../lib/admin/auth.ts');
const store = require('../lib/admin/content-store.ts');
const { readJson, InvalidBody } = require('../lib/admin/request-body.ts');
const originalEnv = { ...process.env };
after(() => { process.env = originalEnv; });

// Sequential top-level tests share deliberate environment fixtures.
test('existing content validates; unsafe URLs and invalid career types are rejected', () => {
  assert.equal(portfolioSchema.safeParse(defaults).success, true);
  for (const url of ['javascript:alert(1)', 'data:text/html,bad', 'ftp://example.com']) {
    const draft = structuredClone(defaults); draft.profile.github = url;
    assert.equal(portfolioSchema.safeParse(draft).success, false);
  }
  const invalid = structuredClone(defaults); invalid.timeline[0].type = 'unknown';
  assert.equal(portfolioSchema.safeParse(invalid).success, false);
  invalid.timeline[0].type = 'job'; invalid.profile.portrait = '//evil.example/image';
  assert.equal(portfolioSchema.safeParse(invalid).success, false);
  invalid.profile.portrait = 'https://';
  assert.equal(portfolioSchema.safeParse(invalid).success, false);
});
test('session requires configured secrets and rejects tampering, expiry, and rotated credentials', () => {
  delete process.env.ADMIN_PASSWORD; delete process.env.ADMIN_SESSION_SECRET;
  assert.equal(auth.validSession('anything'), false);
  process.env.ADMIN_PASSWORD = randomBytes(24).toString('hex');
  process.env.ADMIN_SESSION_SECRET = randomBytes(32).toString('hex');
  const now = Date.now(); const token = auth.createSession(now);
  assert.equal(auth.passwordMatches(process.env.ADMIN_PASSWORD), true);
  assert.equal(auth.passwordMatches('wrong'), false);
  assert.equal(auth.validSession(token, now), true);
  assert.equal(auth.validSession(token + 'x', now), false);
  assert.equal(auth.validSession(token, now + auth.SESSION_SECONDS * 1000), false);
  process.env.ADMIN_PASSWORD = randomBytes(24).toString('hex');
  assert.equal(auth.validSession(token, now), false);
});
test('mutations require an exact same-origin header', () => {
  const request = origin => new Request('https://portfolio.example/api/admin/content', { method: 'PUT', headers: origin ? { origin } : {} });
  assert.equal(auth.sameOrigin(request('https://portfolio.example')), true);
  assert.equal(auth.sameOrigin(request('https://evil.example')), false);
  assert.equal(auth.sameOrigin(request(null)), false);
  assert.equal(auth.sameOrigin(new Request('http://localhost:3111/api/admin/session', { method: 'POST', headers: { host: '127.0.0.1:3111', origin: 'http://127.0.0.1:3111' } })), true);
  assert.equal(auth.sameOrigin(new Request('https://portfolio.example/api/admin/session', { method: 'POST', headers: { origin: 'https://evil.example', 'x-forwarded-host': 'evil.example' } })), false);
});
test('body limits apply to streamed bodies, malformed JSON and wrong content type', async () => {
  const req = body => new Request('https://example.com', { method: 'POST', headers: { 'content-type': 'application/json' }, body });
  assert.deepEqual(await readJson(req('{"ok":true}'), 100), { ok: true });
  await assert.rejects(readJson(req('x'.repeat(101)), 100), error => error instanceof InvalidBody && error.status === 413);
  await assert.rejects(readJson(req('{bad'), 100), InvalidBody);
  await assert.rejects(readJson(req('null'), 100), InvalidBody);
  await assert.rejects(readJson(new Request('https://example.com', { method: 'POST', body: '{}' }), 100), error => error.status === 415);
});
test('local publishing persists and stale revisions cannot overwrite newer content', async () => {
  delete process.env.VERCEL; delete process.env.REDIS_URL; delete process.env.UPSTASH_REDIS_REST_URL; delete process.env.UPSTASH_REDIS_REST_TOKEN;
  process.env.NODE_ENV = 'test';
  const dir = await mkdtemp(path.join(os.tmpdir(), 'portfolio-store-test-'));
  process.env.PORTFOLIO_LOCAL_DATA_DIR = dir;
  try {
    const first = await store.readPortfolio();
    const edited = structuredClone(first.content); edited.profile.greeting = 'Integration fixture';
    const next = await store.publishPortfolio(edited, first.revision);
    assert.notEqual(next.revision, first.revision);
    assert.equal((await store.readPortfolio()).content.profile.greeting, 'Integration fixture');
    await assert.rejects(store.publishPortfolio(first.content, first.revision), store.ContentConflict);
    assert.equal((await store.readPortfolio()).revision, next.revision);
    process.env.NODE_ENV = 'production';
    assert.equal(store.storageReady(), false);
    await assert.rejects(store.publishPortfolio(edited, next.revision), /persistent storage/);
    process.env.NODE_ENV = 'test'; process.env.VERCEL = '1';
    assert.equal(store.storageReady(), false);
  } finally { await rm(dir, { recursive: true, force: true }); delete process.env.VERCEL; process.env.NODE_ENV = 'test'; }
});
test('Redis publishing uses atomic revision comparison and reports conflicts', async () => {
  process.env.UPSTASH_REDIS_REST_URL = 'https://redis.fixture.invalid';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'synthetic-test-token';
  const previousFetch = global.fetch; let latest = null;
  global.fetch = async (_url, init) => {
    const command = JSON.parse(init.body);
    assert.equal(init.cache, 'no-store');
    if (command[0] === 'GET') return Response.json({ result: latest });
    assert.equal(command[0], 'EVAL');
    assert.match(command[1], /revision ~= ARGV\[1\]/);
    const expected = latest ? JSON.parse(latest).revision : command[6];
    const saved = command[4] === expected;
    if (saved) latest = command[5];
    return Response.json({ result: saved ? 1 : 0 });
  };
  try {
    const first = await store.readPortfolio();
    const next = await store.publishPortfolio(first.content, first.revision);
    assert.equal((await store.readPortfolio()).revision, next.revision);
    await assert.rejects(store.publishPortfolio(first.content, first.revision), store.ContentConflict);
  } finally { global.fetch = previousFetch; delete process.env.UPSTASH_REDIS_REST_URL; delete process.env.UPSTASH_REDIS_REST_TOKEN; }
});
test('login rate limits after ten attempts', async () => {
  const { loginAllowed } = require('../lib/admin/rate-limit.ts');
  const request = new Request('https://example.com');
  for (let i = 0; i < 10; i++) assert.equal(await loginAllowed(request), true);
  assert.equal(await loginAllowed(request), false);
});
