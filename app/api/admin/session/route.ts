import { NextResponse } from "next/server";
import { authConfigured, createSession, isAdmin, passwordMatches, sameOrigin, SESSION_COOKIE, sessionOptions } from "@/lib/admin/auth";
import { loginAllowed } from "@/lib/admin/rate-limit";
import { storageReady } from "@/lib/admin/content-store";

import { InvalidBody, readJson } from "@/lib/admin/request-body";

export const runtime = "nodejs";
export async function GET() {
  return NextResponse.json({ authenticated: await isAdmin() }, { headers: { "Cache-Control": "no-store" } });
}
export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  if (!authConfigured() || !storageReady()) return NextResponse.json({ error: "Admin setup is incomplete. See docs/ADMIN_SETUP.md." }, { status: 503 });
  try {
    if (!await loginAllowed(request)) return NextResponse.json({ error: "Too many sign-in attempts. Try again in 15 minutes." }, { status: 429, headers: { "Retry-After": "900" } });
    const body = await readJson(request, 4096);
    if (typeof body.password !== "string" || !passwordMatches(body.password)) return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
    const response = NextResponse.json({ authenticated: true }, { headers: { "Cache-Control": "no-store" } });
    response.cookies.set(SESSION_COOKIE, createSession(), sessionOptions());
    return response;
  } catch (error) {
    if (error instanceof InvalidBody) return NextResponse.json({ error: error.message }, { status: error.status });
    return NextResponse.json({ error: "Sign-in is unavailable. Check your configuration and try again." }, { status: 503 }); }
}
export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(SESSION_COOKIE, "", { ...sessionOptions(), maxAge: 0 });
  return response;
}
