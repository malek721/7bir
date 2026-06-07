import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// عميل Redis مُشترك — يُستخدم للتخزين المؤقت وتحديد سقف الاستخدام
export const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? Redis.fromEnv()
    : null;

// محدّد المعدّل: 10 طلبات في كل 10 ثوانٍ لكل عنوان IP
// يمنع الروبوتات من سحب الكلمات وإغراق محرّك الأنسنة
export const ratelimit = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(10, "10 s"),
      analytics: true,
      prefix: "hibr:rl",
    })
  : null;

// مفتاح التخزين المؤقت لنتائج الفحص — يتجنّب إعادة الحساب لنفس النص
export function detectCacheKey(text: string) {
  // بصمة خفيفة للنص
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }
  return `hibr:detect:${hash}`;
}
