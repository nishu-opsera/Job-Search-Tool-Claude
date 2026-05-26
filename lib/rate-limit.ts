// Simple in-memory fixed-window rate limiter. Per-IP, per-minute.
// NOTE: For multi-instance deployments, swap for Redis (e.g. Upstash) — this only
// rate-limits within a single Node process, which is sufficient for localhost.

interface Bucket {
  count: number;
  windowStart: number;
}

const WINDOW_MS = 60_000;
const DEFAULT_LIMIT = Number(process.env.RATE_LIMIT_PER_MINUTE) || 20;
const MAX_TRACKED_IPS = 10_000;

const buckets = new Map<string, Bucket>();

const sweep = () => {
  const now = Date.now();
  for (const [ip, bucket] of buckets) {
    if (now - bucket.windowStart > WINDOW_MS * 2) buckets.delete(ip);
  }
};

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  limit: number;
  resetAt: number;
}

export const checkRateLimit = (key: string, limit = DEFAULT_LIMIT): RateLimitResult => {
  const now = Date.now();

  if (buckets.size > MAX_TRACKED_IPS) sweep();

  let bucket = buckets.get(key);
  if (!bucket || now - bucket.windowStart >= WINDOW_MS) {
    bucket = { count: 0, windowStart: now };
    buckets.set(key, bucket);
  }

  bucket.count += 1;
  const allowed = bucket.count <= limit;
  return {
    allowed,
    remaining: Math.max(0, limit - bucket.count),
    limit,
    resetAt: bucket.windowStart + WINDOW_MS,
  };
};
