# Portfolio admin

Open `/admin` to manage About/contact, projects, career/education, skills and writing. Add, edit, remove and reorder entries, then choose **Publish changes**. Reordering projects applies within the featured/non-featured groups. Mark selected work with the featured checkbox. Career entries have an explicit current-role checkbox.

Unpublished edits remain in the current tab. Navigating away warns about unsaved work. **Backup** downloads the currently published content as JSON; it does not include credentials. **Reload published content** discards the current draft after confirmation. Conflicting publishes are rejected rather than overwriting another session. You can reauthenticate without losing the in-memory draft.

Portrait and CV fields accept an existing `/public-file` path or an externally hosted HTTPS asset URL. This version does not upload files; it edits their URLs. Changes to name, role and introduction also update public page metadata. All published content is public; do not put private information in these fields.

## Local development

Create `.env.local` with:

```dotenv
ADMIN_PASSWORD=<a unique password of at least 16 characters>
ADMIN_SESSION_SECRET=<a random secret of at least 32 characters>
```

Generate a session secret with `openssl rand -hex 32`. Keep the file private; `.env.local` is ignored by Git. Do not use the QA fixture password for your actual deployment. Restart Next after changing environment variables.

Run `npm run dev -- --webpack` and visit `http://localhost:3000/admin`. Without Redis configuration, local development saves content in the ignored `.portfolio-data/content.json` file. That directory is for local development only. Local edits are not automatically transferred to Vercel. The file uses atomic replacement and a write lock; if a process crashes during a publish and leaves `write.lock`, stop all local servers and remove that lock directory before retrying.

If local development is connected to Redis, it uses Redis instead of a file. Choose a separate `PORTFOLIO_STORAGE_NAMESPACE` to avoid editing production accidentally.

## Vercel production setup

This app now needs Next.js server hosting. Static export/GitHub Pages cannot run authenticated editing routes or persistent publishing. The previous Pages workflow has been replaced with type, test and build checks; deploy this app as a Next.js project on Vercel.

1. Use your existing Upstash Redis database (or connect one using Vercel Marketplace).
2. Set these **server-only** environment variables for Production:

```dotenv
ADMIN_PASSWORD=<your unique password, minimum 16 characters>
ADMIN_SESSION_SECRET=<random secret, minimum 32 characters>
REDIS_URL=<rediss://default:password@host:6379>
PORTFOLIO_STORAGE_NAMESPACE=portfolio
```

3. Redeploy so the server receives the variables. The homepage displays the existing seed content until the first publish. `/admin` stays closed if password/session/storage configuration is missing; there is no default password.
4. Sign in at `https://your-domain/admin`, make a small edit, publish, and verify it in an incognito visit to `/`. Download a backup before large changes.

Do not set secrets with the `NEXT_PUBLIC_` prefix. Do not paste credentials into the repository or chat. Use a read-write connection. The TCP URL is automatically upgraded to TLS. Alternatively, set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN instead of REDIS_URL to use the HTTPS REST API. Use separate Preview credentials or a distinct namespace (Preview defaults to `portfolio-preview`). Avoid copying `PORTFOLIO_STORAGE_NAMESPACE=portfolio` to Preview unless you intentionally want previews to edit production.

Content is stored at `<namespace>:content`. An atomic Redis Lua operation compares revisions before writing. Login attempts are rate-limited in Redis (10 attempts per source per 15 minutes). The server uses signed, HttpOnly, SameSite=Strict session cookies, Secure on production, expiring after eight hours. Changing the password or session secret invalidates existing sessions. Session cookies are bearer credentials: signing out removes the browser cookie; rotate secrets to revoke other sessions. On Vercel the platform-owned forwarded client header identifies rate-limit sources. Other hosts need a trusted client-IP integration before production use.

If Redis is unavailable, publishing fails and retains the current draft. The public page reports a load error instead of silently reverting to old seed data. With storage completely unconfigured, the public page can still display seed content but admin sign-in/publishing is disabled. No runtime writes use Vercel's ephemeral filesystem. A private local `.env.local` can contain REDIS_URL and the generated admin credentials; set the same names in Vercel through its environment settings. Rotate any Redis credential that has been shared in chat.

Storage contract: [Upstash Redis REST API](https://upstash.com/docs/redis/features/restapi), [Lua EVAL](https://upstash.com/docs/redis/sdks/ts/commands/scripts/eval).

## Verification

- `npm run typecheck`
- `npm run test:admin` — schema, unsafe URL rejection, sessions, CSRF, body limits, local persistence, mocked Redis conflict behavior and rate limits.
- `npm run test:admin:integration` — starts an isolated loopback development server with generated session secret and synthetic credentials, uses a temporary content directory, then checks the real HTTP login/publish/public-render flow and cleans up. Default port: 3111; override with `PORTFOLIO_TEST_PORT`.
- `node --env-file=.env.local --test tests/redis-live.test.cjs` — optional live Redis persistence/conflict check using one temporary namespace, removed afterward.
- `npm run build -- --webpack` — full Next.js server build with type validation enabled.

The integration test never edits your actual database or `.portfolio-data` directory. Actual Upstash/Vercel operation still needs verification after credentials are configured.
