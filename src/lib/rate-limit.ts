import "server-only";

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

/**
 * Limiteur en mémoire (par instance). Suffisant pour freiner les abus simples ;
 * pour un déploiement multi-instance, remplacer par un stockage partagé.
 */
export function rateLimit(key: string, limit: number, windowMs: number): { ok: boolean; retryAfterS: number } {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    if (buckets.size > 5000) {
      for (const [k, b] of buckets) if (b.resetAt < now) buckets.delete(k);
    }
    return { ok: true, retryAfterS: 0 };
  }
  bucket.count += 1;
  if (bucket.count > limit) return { ok: false, retryAfterS: Math.ceil((bucket.resetAt - now) / 1000) };
  return { ok: true, retryAfterS: 0 };
}
