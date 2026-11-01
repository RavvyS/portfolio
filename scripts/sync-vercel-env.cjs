// Copy only the admin's required credentials to the linked Vercel production
// environment. Secrets travel through stdin, never command-line arguments or logs.
const { spawnSync } = require('node:child_process');
const { loadEnvConfig } = require('@next/env');
loadEnvConfig(process.cwd(), true, { info() {}, error() {} });
const names = ['ADMIN_PASSWORD', 'ADMIN_SESSION_SECRET', 'REDIS_URL'];
for (const name of names) {
  if (!process.env[name]) { console.error(`Missing ${name}; no variables were uploaded.`); process.exit(1); }
}
for (const name of names) {
  const result = spawnSync('vercel', ['env', 'add', name, 'production', '--sensitive', '--yes'], {
    input: process.env[name] + '\n', encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'],
  });
  if (result.status !== 0) {
    console.error(`Could not configure ${name}. No secret values printed. Inspect the linked project's environment settings.`);
    process.exit(1);
  }
  console.log(`Configured ${name} for production.`);
}
