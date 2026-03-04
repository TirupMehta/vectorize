import { Redis } from "@upstash/redis"

// We support Upstash Redis via REST.
// If the required env vars are present, we use the real client.
// If not, we gracefully fall back to an in-memory store so routes don't crash.

type RedisLike = {
  get: (key: string) => Promise<string | null>
  setex: (key: string, ttlSeconds: number, value: string) => Promise<"OK" | null>
}

const REST_URL = process.env.KV_REST_API_URL || "" // Upstash Redis REST URL
const REST_TOKEN = process.env.KV_REST_API_TOKEN || "" // Upstash Redis REST Token

let client: RedisLike

if (REST_URL && REST_TOKEN) {
  // Real Upstash Redis client with a small wrapper to provide setex
  const upstash = new Redis({
    url: REST_URL,
    token: REST_TOKEN,
  })

  client = {
    async get(key: string) {
      // Upstash returns unknown; coerce to string | null
      const val = await upstash.get<string | null>(key)
      return val ?? null
    },
    async setex(key: string, ttlSeconds: number, value: string) {
      // Upstash "SET" supports EX option
      // Using set with expiration instead of a separate SETEX command for portability
      await upstash.set(key, value, { ex: ttlSeconds })
      return "OK"
    },
  }
  // eslint-disable-next-line no-console
  console.log("[redis] Using Upstash Redis via REST.")
} else {
  // Fallback: in-memory store to avoid crashing when integration is missing
  // Note: This is non-persistent and only suitable for local/dev without Redis.
  const mem = new Map<string, { value: string; expiresAt: number | null }>()

  // Cleanup expired keys periodically (lightweight)
  const interval = setInterval(() => {
    const now = Date.now()
    for (const [k, v] of mem.entries()) {
      if (v.expiresAt && v.expiresAt <= now) {
        mem.delete(k)
      }
    }
  }, 30_000)
  // Do not keep Node.js process alive because of this interval in serverless runtimes
  // @ts-expect-error Node.js only
  if (interval.unref) interval.unref()

  client = {
    async get(key: string) {
      const entry = mem.get(key)
      if (!entry) return null
      if (entry.expiresAt && entry.expiresAt <= Date.now()) {
        mem.delete(key)
        return null
      }
      return entry.value
    },
    async setex(key: string, ttlSeconds: number, value: string) {
      const expiresAt = Date.now() + ttlSeconds * 1000
      mem.set(key, { value, expiresAt })
      return "OK"
    },
  }
  // eslint-disable-next-line no-console
  console.warn(
    "[redis] Upstash Redis env vars not found (KV_REST_API_URL/KV_REST_API_TOKEN). Falling back to in-memory store. Rate limits will not persist across requests.",
  )
}

export default client
