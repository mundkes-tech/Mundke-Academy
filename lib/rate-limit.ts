/**
 * Simple fixed-window rate limiter kept in memory.
 * Limitation: on serverless hosts each instance has its own memory and instances
 * are recycled, so this is a speed bump rather than a guarantee. Move it to a
 * shared store (for example Redis or a MongoDB TTL collection) for production use.
 */
type Window = { count: number; resetAt: number };

const globalStore = globalThis as typeof globalThis & { __rateLimit?: Map<string, Window> };
const store = (globalStore.__rateLimit ??= new Map());

export function rateLimit(key: string, { limit, windowMs }: { limit: number; windowMs: number }) {
  const now = Date.now();
  const current = store.get(key);
  if (!current || current.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    if (store.size > 5000) {
      for (const [k, w] of store) if (w.resetAt <= now) store.delete(k);
    }
    return { allowed: true, retryAfterMs: 0 };
  }
  if (current.count >= limit) return { allowed: false, retryAfterMs: current.resetAt - now };
  current.count += 1;
  return { allowed: true, retryAfterMs: 0 };
}
