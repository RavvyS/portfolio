import "server-only";
import { createHash, createHmac, timingSafeEqual, randomUUID } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "portfolio_admin";
export const SESSION_SECONDS = 8 * 60 * 60;
export function authConfigured() {
  return (process.env.ADMIN_PASSWORD?.length || 0) >= 16 && (process.env.ADMIN_SESSION_SECRET?.length || 0) >= 32;
}
function hash(value: string) { return createHash("sha256").update(value).digest(); }
export function passwordMatches(password: string) {
  return authConfigured() && timingSafeEqual(hash(password), hash(process.env.ADMIN_PASSWORD!));
}
function signature(value: string) {
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET!).update(process.env.ADMIN_PASSWORD!).update(value).digest("base64url");
}
export function createSession(now = Date.now()) {
  if (!authConfigured()) throw new Error("Admin access is not configured");
  const payload = Buffer.from(JSON.stringify({ exp: now + SESSION_SECONDS * 1000, nonce: randomUUID() })).toString("base64url");
  return `${payload}.${signature(payload)}`;
}
export function validSession(token: string | undefined, now = Date.now()) {
  if (!authConfigured() || !token || token.length > 1024) return false;
  try {
    const [payload, signed, extra] = token.split(".");
    if (!payload || !signed || extra || !timingSafeEqual(hash(signed), hash(signature(payload)))) return false;
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof exp === "number" && exp > now && exp <= now + SESSION_SECONDS * 1000;
  } catch { return false; }
}
export async function isAdmin() {
  return validSession((await cookies()).get(SESSION_COOKIE)?.value);
}
export const sessionOptions = () => ({ httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" as const, path: "/", maxAge: SESSION_SECONDS });

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  // Require an Origin header on every mutation, even when a session cookie exists.
  const destination = new URL(request.url);
  // Next can canonicalize request.url to localhost in development. The HTTP Host
  // retains the browser's actual destination; ignore user-controlled forwarded hosts.
  const host = request.headers.get("host") || destination.host;
  try { return origin !== null && origin === new URL(`${destination.protocol}//${host}`).origin; }
  catch { return false; }
}
