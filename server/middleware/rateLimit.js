// Simple in-memory rate limiter: max 20 requests per IP per day
const WINDOW_MS = 24 * 60 * 60 * 1000;
const MAX_REQUESTS = 20;
const hits = new Map(); // ip -> [timestamps]

export function rateLimit(req, res, next) {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);

  if (list.length >= MAX_REQUESTS) {
    return res.status(429).json({
      error: "Rate limit reached. You can make up to 20 analyses per day — try again tomorrow.",
    });
  }

  list.push(now);
  hits.set(ip, list);
  next();
}
