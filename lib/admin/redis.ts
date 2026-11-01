import "server-only";
import Redis from "ioredis";

export function redisConfigured() {
  return Boolean(process.env.REDIS_URL || (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN));
}

let client: Redis | undefined;
let clientUrl: string | undefined;
function tcpClient() {
  const raw = process.env.REDIS_URL!;
  if (client && raw === clientUrl && client.status !== "end") return client;
  const url = new URL(raw);
  if (!["redis:", "rediss:"].includes(url.protocol)) throw new Error("Invalid Redis URL");
  // The supplied redis-cli connection uses --tls; always encrypt remote Redis transport.
  url.protocol = "rediss:";
  client?.disconnect();
  clientUrl = raw;
  client = new Redis(url.toString(), {
    lazyConnect: true, connectTimeout: 10000, commandTimeout: 10000,
    maxRetriesPerRequest: 1, retryStrategy: () => null,
  });
  // Provider errors must not leak connection URLs or credentials to logs.
  client.on("error", () => {});
  return client;
}

export async function redisCommand<T>(...command: (string | number)[]): Promise<T> {
  if (process.env.REDIS_URL) {
    try { return await tcpClient().call(String(command[0]), ...command.slice(1)) as T; }
    catch { throw new Error("Persistent storage is unavailable"); }
  }
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token || !url.startsWith("https://")) throw new Error("Persistent storage is not configured");
  const response = await fetch(url, {
    method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command), cache: "no-store", signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("Persistent storage is unavailable");
  const data = await response.json() as { result: T; error?: string };
  if (data.error) throw new Error("Persistent storage command failed");
  return data.result;
}

// Dedicated keys isolate deployments sharing the same database.
export function storageKey(suffix: string) {
  const namespace = process.env.PORTFOLIO_STORAGE_NAMESPACE || (process.env.VERCEL_ENV === "preview" ? "portfolio-preview" : "portfolio");
  return `${namespace}:${suffix}`;
}

export function disconnectRedis() {
  client?.disconnect();
  client = undefined;
  clientUrl = undefined;
}
