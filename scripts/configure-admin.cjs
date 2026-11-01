// Accept a Redis URL over hidden stdin, validate it, and store only in ignored .env.local.
// This helper never prints credentials. Existing environment values are preserved.
const fs = require('node:fs');
const { randomBytes } = require('node:crypto');
if (process.stdin.isTTY) process.stdin.setRawMode(true);
process.stdout.write('Ready for private Redis configuration on stdin (input hidden).\n');
let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => {
  if (chunk.includes('\u0003')) process.exit(1);
  input += chunk;
  if (!input.includes('\n') && !input.includes('\r')) return;
  try {
    const data = JSON.parse(input.trim());
    const url = new URL(data.redisUrl);
    if (!['redis:', 'rediss:'].includes(url.protocol) || !url.password || !url.hostname.endsWith('.upstash.io')) throw new Error();
    url.protocol = 'rediss:';
    const file = '.env.local';
    let env = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    if (!/^REDIS_URL=/m.test(env)) env += `\nREDIS_URL=${JSON.stringify(url.toString())}\n`;
    if (!/^ADMIN_PASSWORD=/m.test(env)) env += `ADMIN_PASSWORD=${randomBytes(24).toString('base64url')}\n`;
    if (!/^ADMIN_SESSION_SECRET=/m.test(env)) env += `ADMIN_SESSION_SECRET=${randomBytes(32).toString('hex')}\n`;
    fs.writeFileSync(file, env, { mode: 0o600 });
    fs.chmodSync(file, 0o600);
    console.log('Saved private local configuration. No credentials printed. Admin password is in .env.local.');
    process.exit(0);
  } catch { console.error('Configuration was not saved: invalid input.'); process.exit(1); }
});
