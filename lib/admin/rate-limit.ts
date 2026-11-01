import "server-only";
import { createHash } from "node:crypto";
import { redisCommand, redisConfigured, storageKey } from "./redis";

const attempts = new Map<string, { count: number; expires: number }>();
export async function loginAllowed(request: Request) {
  // Vercel overwrites this header; do not trust arbitrary forwarded headers on other hosts.
  const source = process.env.VERCEL ? request.headers.get("x-vercel-forwarded-for") || "unknown" : "local";
  const id = createHash("sha256").update(source).digest("hex");
  if (redisConfigured()) {
    const count = await redisCommand<number>("EVAL", "local n = redis.call('INCR', KEYS[1]); if n == 1 then redis.call('EXPIRE', KEYS[1], 900) end; return n", 1, storageKey(`login:${id}`));
    return count <= 10;
  }
  if (process.env.NODE_ENV === "production" || process.env.VERCEL) return false;
  const now = Date.now();
  for (const [key, value] of attempts) if (value.expires <= now) attempts.delete(key);
  const value = attempts.get(id) || { count: 0, expires: now + 900000 };
  value.count++;
  attempts.set(id, value);
  return value.count <= 10;
}
