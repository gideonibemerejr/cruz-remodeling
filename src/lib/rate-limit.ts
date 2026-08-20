// Best-effort in-memory rate limiting, per warm function instance. This is an
// abuse damper in front of reCAPTCHA and the database, not a distributed
// limiter; cold starts and multiple instances reset it. Recorded as a known
// limitation in the Pass 02 evidence.

type Bucket = { count: number; windowStart: number };

const buckets = new Map<string, Bucket>();
const MAX_KEYS = 10_000;

export function isRateLimited(
	key: string,
	limit: number,
	windowMs: number
): boolean {
	const now = Date.now();
	const bucket = buckets.get(key);
	if (!bucket || now - bucket.windowStart >= windowMs) {
		if (buckets.size >= MAX_KEYS) buckets.clear();
		buckets.set(key, { count: 1, windowStart: now });
		return false;
	}
	bucket.count += 1;
	return bucket.count > limit;
}

export function clientIpFrom(headers: Headers): string {
	return (
		headers.get("x-real-ip") ??
		headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
		"unknown"
	);
}
