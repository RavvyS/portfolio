// Opt-in test. Uses a unique disposable namespace; never touches published content.
require('./register-typescript.cjs');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { readPortfolio, publishPortfolio, ContentConflict } = require('../lib/admin/content-store.ts');
const { redisCommand, storageKey, disconnectRedis } = require('../lib/admin/redis.ts');

test('live Redis persists content and rejects stale writes in a disposable namespace', async () => {
  assert.ok(process.env.REDIS_URL || process.env.UPSTASH_REDIS_REST_URL, 'Configure Redis for this opt-in test');
  process.env.PORTFOLIO_STORAGE_NAMESPACE = `portfolio:verification:${randomUUID()}`;
  try {
    const initial = await readPortfolio();
    const draft = structuredClone(initial.content); draft.profile.greeting = 'Disposable verification fixture';
    const saved = await publishPortfolio(draft, initial.revision);
    await redisCommand('EXPIRE', storageKey('content'), 60);
    assert.equal((await readPortfolio()).content.profile.greeting, 'Disposable verification fixture');
    await assert.rejects(publishPortfolio(initial.content, initial.revision), ContentConflict);
    assert.equal((await readPortfolio()).revision, saved.revision);
  } finally {
    try { await redisCommand('DEL', storageKey('content')); } finally { disconnectRedis(); }
  }
});
