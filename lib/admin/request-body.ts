import "server-only";

export class InvalidBody extends Error {
  constructor(message: string, public status = 400) { super(message); }
}
export async function readJson(request: Request, maxBytes: number) {
  const length = request.headers.get("content-length");
  if (length && Number(length) > maxBytes) throw new InvalidBody("Request is too large", 413);
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) throw new InvalidBody("Use application/json", 415);
  if (!request.body) throw new InvalidBody("Request body is required");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) { await reader.cancel(); throw new InvalidBody("Request is too large", 413); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  try {
    const parsed: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    return parsed as Record<string, unknown>;
  } catch { throw new InvalidBody("Invalid JSON object"); }
}
