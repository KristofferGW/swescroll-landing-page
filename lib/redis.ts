import { Redis } from "@upstash/redis";

// Marketplace installs may inject either UPSTASH_* or KV_* names depending on
// the chosen prefix; accept both. Lazy so `next build` works before provisioning.
let client: Redis | null = null;

export function getRedis(): Redis | null {
  if (client) return client;
  const url =
    process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  client = new Redis({ url, token });
  return client;
}
