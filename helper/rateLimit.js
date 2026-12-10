// Sliding-window rate limit over a plain Map of key -> request timestamps.
// Pure apart from the Map it is given, so the rule can be exercised without a server.
// Serverless instances do not share memory: callers get a cap per warm instance, not a global quota.
export const isWithinRateLimit = (hits, key, now, limit, windowMs) => {
  const isRecent = (time) => time > now - windowMs

  // Forget keys whose requests have all left the window, so the Map cannot grow without bound.
  for (const [ip, timestamps] of hits) {
    const recent = timestamps.filter(isRecent)
    if (recent.length === 0) hits.delete(ip)
    else hits.set(ip, recent)
  }

  const own = hits.get(key) || []
  if (own.length >= limit) {
    return { allowed: false, retryAfterMs: windowMs - (now - own[0]) }
  }

  hits.set(key, [...own, now])
  return { allowed: true }
}

// Vercel sets these to the client's IP and overwrites x-forwarded-for, so it cannot be spoofed there.
export const clientIpOf = (req) =>
  String(req.headers['x-vercel-forwarded-for'] || req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '')
    .split(',')[0]
    .trim() || req.socket?.remoteAddress || 'unknown'
