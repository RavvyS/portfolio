import { NextResponse } from "next/server";
import { isAdmin, sameOrigin } from "@/lib/admin/auth";
import { ContentConflict, publishPortfolio, readPortfolio } from "@/lib/admin/content-store";
import { portfolioSchema } from "@/lib/portfolio-schema";

import { InvalidBody, readJson } from "@/lib/admin/request-body";

export const runtime = "nodejs";
export async function GET() {
  if (!await isAdmin()) return NextResponse.json({ error: "Please sign in" }, { status: 401 });
  try { return NextResponse.json(await readPortfolio(), { headers: { "Cache-Control": "no-store" } }); }
  catch { return NextResponse.json({ error: "Could not load saved content. Try again shortly." }, { status: 503 }); }
}
export async function PUT(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid request origin" }, { status: 403 });
  if (!await isAdmin()) return NextResponse.json({ error: "Your session expired. Sign in again; your draft remains in this tab." }, { status: 401 });
  try {
    const body = await readJson(request, 500000);
    const parsed = portfolioSchema.safeParse(body.content);
    if (!parsed.success) return NextResponse.json({ error: "Please correct the highlighted content.", issues: parsed.error.issues.map(issue => ({ path: issue.path.join("."), message: issue.message })) }, { status: 400 });
    if (typeof body.revision !== "string" || body.revision.length > 128) return NextResponse.json({ error: "Missing content revision. Reload first." }, { status: 400 });
    return NextResponse.json(await publishPortfolio(parsed.data, body.revision), { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof InvalidBody) return NextResponse.json({ error: error.message }, { status: error.status });
    if (error instanceof ContentConflict) return NextResponse.json({ error: error.message }, { status: 409 });
    return NextResponse.json({ error: "Publish failed. Your draft is unchanged. Try again shortly." }, { status: 503 });
  }
}
