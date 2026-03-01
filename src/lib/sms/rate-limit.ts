const rateMap = new Map<string, { count: number; time: number }>();

export function rateLimit(key: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const record = rateMap.get(key);

  if (!record) {
    rateMap.set(key, { count: 1, time: now });
    return true;
  }

  if (now - record.time > windowMs) {
    rateMap.set(key, { count: 1, time: now });
    return true;
  }

  if (record.count >= limit) return false;

  record.count++;
  return true;
}
