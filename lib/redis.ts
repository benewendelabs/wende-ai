// Wende.ai — Client Redis (Upstash) pour cache, sessions, rate limiting
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// Client Redis principal
export const redis = new Redis({
  url: process.env.UPSTASH_REDIS_URL!,
  token: process.env.UPSTASH_REDIS_TOKEN!,
});

// Rate limiter pour les routes API IA — 10 requêtes par minute par utilisateur
export const aiRateLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "1 m"),
  analytics: true,
  prefix: "wende:ratelimit:ai",
});

// Rate limiter global API — 60 requêtes par minute
export const apiRateLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(60, "1 m"),
  analytics: true,
  prefix: "wende:ratelimit:api",
});
