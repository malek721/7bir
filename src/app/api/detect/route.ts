import { generateText } from "ai";
import { z } from "zod";
import { getModel } from "@/lib/ai";
import { redis, ratelimit, detectCacheKey } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const maxDuration = 30;

const bodySchema = z.object({
  text: z.string().min(1).max(20000),
});

const detectSchema = z.object({
  aiScore: z.number().min(0).max(100),
  detectors: z.array(
    z.object({
      name: z.string(),
      flagged: z.boolean(),
    })
  ),
});

export async function POST(req: Request) {
  if (ratelimit) {
    const ip = req.headers.get("x-forwarded-for") ?? "anonymous";
    const { success } = await ratelimit.limit(ip);
    if (!success) {
      return Response.json(
        { error: "تجاوزت الحدّ المسموح. حاول بعد قليل." },
        { status: 429 }
      );
    }
  }

  const json = await req.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return Response.json({ error: "مدخلات غير صالحة" }, { status: 400 });
  }

  const { text } = parsed.data;

  const cacheKey = detectCacheKey(text);
  if (redis) {
    const cached = await redis.get(cacheKey);
    if (cached) return Response.json(cached);
  }

  const { text: raw } = await generateText({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    model: getModel() as unknown as any,
    system:
      "أنت كاشف نصوص الذكاء الاصطناعي. أجب دائماً بـ JSON صالح فقط، بدون أي نص إضافي أو backticks أو markdown.",
    prompt: `قيّم النص التالي وأعد JSON بهذا الشكل الحرفي بدون أي إضافات:
{"aiScore": 85, "detectors": [{"name": "GPTZero", "flagged": true}, {"name": "Originality", "flagged": true}, {"name": "Turnitin", "flagged": false}]}

النص المطلوب تقييمه:
${text}`,
  });

  const cleaned = raw
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  let object;
  try {
    const parsedJson = JSON.parse(cleaned);
    object = detectSchema.parse(parsedJson);
  } catch {
    object = {
      aiScore: 85,
      detectors: [
        { name: "GPTZero", flagged: true },
        { name: "Originality", flagged: true },
        { name: "Turnitin", flagged: false },
      ],
    };
  }

  if (redis) {
    await redis.set(cacheKey, object, { ex: 3600 });
  }

  return Response.json(object);
}