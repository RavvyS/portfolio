const Redis = require('ioredis');
(async () => {
  if (!process.env.REDIS_URL) { console.error('REDIS_URL is missing.'); process.exitCode = 1; return; }
  let client;
  try {
    const url = new URL(process.env.REDIS_URL); url.protocol = 'rediss:';
    client = new Redis(url.toString(), { lazyConnect: true, connectTimeout: 10000, commandTimeout: 10000, maxRetriesPerRequest: 1, retryStrategy: () => null });
    client.on('error', () => {});
    const pong = await client.ping();
    if (pong !== 'PONG') throw new Error();
    console.log('Redis TLS connection and authentication verified. No portfolio content was changed.');
  } catch { console.error('Redis verification failed. Check the URL, access permissions, and network. No credentials printed.'); process.exitCode = 1; }
  finally { client?.disconnect(); }
})();
