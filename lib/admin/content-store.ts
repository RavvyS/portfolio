import "server-only";
import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import defaults from "../../data/portfolio.json";
import { portfolioSchema, type Portfolio, type ContentSnapshot } from "../portfolio-schema";
import { redisCommand, redisConfigured, storageKey } from "./redis";

const initialContent = portfolioSchema.parse(defaults);
const initialRevision = createHash("sha256").update(JSON.stringify(initialContent)).digest("hex");
const initial: ContentSnapshot = { content: initialContent, revision: initialRevision, updatedAt: null };
export class ContentConflict extends Error {}
export const localStorageAllowed = () => !process.env.VERCEL && process.env.NODE_ENV !== "production";
export const storageReady = () => redisConfigured() || localStorageAllowed();
const directory = () => path.resolve(process.env.PORTFOLIO_LOCAL_DATA_DIR || ".portfolio-data");

function parseSnapshot(raw: string): ContentSnapshot {
  const value = JSON.parse(raw);
  if (typeof value.revision !== "string" || (value.updatedAt !== null && typeof value.updatedAt !== "string")) throw new Error("Invalid stored content");
  return { content: portfolioSchema.parse(value.content), revision: value.revision, updatedAt: value.updatedAt };
}

export async function readPortfolio(): Promise<ContentSnapshot> {
  if (redisConfigured()) {
    const raw = await redisCommand<string | null>("GET", storageKey("content"));
    return raw === null ? structuredClone(initial) : parseSnapshot(raw);
  }
  if (!localStorageAllowed()) return structuredClone(initial);
  try { return parseSnapshot(await readFile(path.join(directory(), "content.json"), "utf8")); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return structuredClone(initial);
    throw error;
  }
}

export async function publishPortfolio(content: Portfolio, expectedRevision: string): Promise<ContentSnapshot> {
  const next: ContentSnapshot = { content: portfolioSchema.parse(content), revision: randomUUID(), updatedAt: new Date().toISOString() };
  if (redisConfigured()) {
    const script = `local current = redis.call('GET', KEYS[1])
      local revision = ARGV[3]
      if current then revision = cjson.decode(current).revision end
      if revision ~= ARGV[1] then return 0 end
      redis.call('SET', KEYS[1], ARGV[2]) return 1`;
    const saved = await redisCommand<number>("EVAL", script, 1, storageKey("content"), expectedRevision, JSON.stringify(next), initialRevision);
    if (saved !== 1) throw new ContentConflict("Content changed in another session. Reload before publishing.");
    return next;
  }
  if (!localStorageAllowed()) throw new Error("Connect persistent storage before publishing");
  const dir = directory();
  await mkdir(dir, { recursive: true, mode: 0o700 });
  const lock = path.join(dir, "write.lock");
  try { await mkdir(lock); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") throw new ContentConflict("Another publish is in progress. Try again shortly.");
    throw error;
  }
  try {
    const current = await readPortfolio();
    if (current.revision !== expectedRevision) throw new ContentConflict("Content changed in another session. Reload before publishing.");
    const temp = path.join(dir, `${randomUUID()}.tmp`);
    await writeFile(temp, JSON.stringify(next, null, 2), { mode: 0o600 });
    await rename(temp, path.join(dir, "content.json"));
    return next;
  } finally { await rm(lock, { recursive: true, force: true }); }
}
