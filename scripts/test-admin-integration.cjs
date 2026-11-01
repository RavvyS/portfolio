// Real HTTP checks against an isolated Next development server and temporary data directory.
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { randomBytes } = require('node:crypto');
const { mkdtemp, rm, readFile } = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');

(async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'portfolio-http-test-'));
  const port = Number(process.env.PORTFOLIO_TEST_PORT || 3111);
  const base = `http://127.0.0.1:${port}`;
  // This fixed fixture is only used by this isolated loopback QA server, never by the app default.
  const password = 'local-admin-qa-fixture-only';
  const server = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'dev', '--webpack', '--hostname', '127.0.0.1', '--port', String(port)], {
    env: { ...process.env, NODE_ENV: 'development', VERCEL: '', REDIS_URL: '', PORTFOLIO_TEST_DIST_DIR: '.next-admin-qa', UPSTASH_REDIS_REST_URL: '', UPSTASH_REDIS_REST_TOKEN: '', ADMIN_PASSWORD: password, ADMIN_SESSION_SECRET: randomBytes(32).toString('hex'), PORTFOLIO_LOCAL_DATA_DIR: dir, NEXT_TELEMETRY_DISABLED: '1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let logs = '';
  server.stdout.on('data', chunk => { logs = (logs + chunk).slice(-8000); });
  server.stderr.on('data', chunk => { logs = (logs + chunk).slice(-8000); });
  const stop = async () => { server.kill('SIGTERM'); await delay(1000); if (server.exitCode === null) server.kill('SIGKILL'); await rm(dir, { recursive: true, force: true }); };
  process.on('SIGINT', async () => { await stop(); process.exit(0); });
  process.on('SIGTERM', async () => { await stop(); process.exit(0); });
  try {
    let ready = false;
    for (let i = 0; i < 120; i++) {
      if (server.exitCode !== null) throw new Error(`QA server exited: ${logs}`);
      try { if ((await fetch(`${base}/api/admin/session`)).ok) { ready = true; break; } } catch {}
      await delay(500);
    }
    assert.equal(ready, true, `QA server did not become ready: ${logs}`);
    const request = (url, method = 'GET', body, cookie = '', origin = base) => fetch(base + url, { method, headers: { 'Content-Type': 'application/json', Origin: origin, Cookie: cookie }, body: body === undefined ? undefined : JSON.stringify(body) });
    assert.equal((await request('/api/admin/content')).status, 401);
    assert.equal((await request('/admin')).status, 200);
    const incorrect = await request('/api/admin/session', 'POST', { password: 'incorrect' });
    assert.equal(incorrect.status, 401, await incorrect.text());
    assert.equal((await request('/api/admin/session', 'POST', { password }, '', 'https://evil.example')).status, 403);
    const login = await request('/api/admin/session', 'POST', { password });
    assert.equal(login.status, 200);
    const cookieHeader = login.headers.get('set-cookie');
    assert.match(cookieHeader, /HttpOnly/i); assert.match(cookieHeader, /SameSite=strict/i);
    const cookie = cookieHeader.split(';')[0];
    const initial = await (await request('/api/admin/content', 'GET', undefined, cookie)).json();
    const draft = structuredClone(initial.content);
    draft.profile.greeting = 'HTTP persistence fixture';
    draft.projects[0].title = 'HTTP project fixture';
    draft.timeline[0].title = 'HTTP career fixture';
    draft.skills.push({ label: 'HTTP skill fixture', category: 'QA', emoji: '✦' });
    draft.articles[0].title = 'HTTP article fixture';
    const invalid = structuredClone(draft); invalid.profile.github = 'javascript:alert(1)';
    assert.equal((await request('/api/admin/content', 'PUT', { content: invalid, revision: initial.revision }, cookie)).status, 400);
    assert.equal((await request('/api/admin/content', 'PUT', { content: draft, revision: initial.revision }, '', base)).status, 401);
    assert.equal((await request('/api/admin/content', 'PUT', { content: draft, revision: initial.revision }, cookie, 'https://evil.example')).status, 403);
    const published = await request('/api/admin/content', 'PUT', { content: draft, revision: initial.revision }, cookie);
    assert.equal(published.status, 200, await published.clone().text());
    const saved = await published.json();
    assert.equal((await request('/api/admin/content', 'PUT', { content: initial.content, revision: initial.revision }, cookie)).status, 409);
    assert.equal(JSON.parse(await readFile(path.join(dir, 'content.json'), 'utf8')).revision, saved.revision);
    const publicPage = await (await request('/')).text();
    for (const fixture of ['HTTP persistence fixture', 'HTTP project fixture', 'HTTP career fixture', 'HTTP skill fixture', 'HTTP article fixture']) assert.ok(publicPage.includes(fixture), `Public page missing ${fixture}`);
    const adminPage = await (await request('/admin', 'GET', undefined, cookie)).text();
    assert.ok(adminPage.includes('About &amp; contact')); assert.ok(adminPage.includes('Publish changes'));
    assert.equal((await request('/api/admin/session', 'DELETE', undefined, cookie)).status, 200);
    console.log('PASS: login, protected reads/writes, CSRF rejection, validation, cookie flags, persistent publish, stale-write rejection, all five public sections, authenticated editor, and logout.');
    // Restore the fixture before optional browser inspection.
    assert.equal((await request('/api/admin/content', 'PUT', { content: initial.content, revision: saved.revision }, cookie)).status, 200);
    if (process.argv.includes('--keep-server')) {
      console.log(`Isolated browser QA server ready at ${base}/admin (15-minute maximum).`);
      await delay(15 * 60 * 1000);
    }
  } catch (error) { console.error(error); console.error(logs); process.exitCode = 1; }
  finally { await stop(); }
})();
