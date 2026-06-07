import { streamText } from "ai";
import { z } from "zod";
import { getModel, buildSystemPrompt } from "@/lib/ai";
import { ratelimit } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const maxDuration = 60;


const bodySchema = z.object({
  text: z.string().min(1).max(20000),
  mode: z.enum(["BALANCED", "LIGHT", "RADICAL"]).default("BALANCED"),
  dialect: z
    .enum(["MSA", "EGYPTIAN", "GULF", "LEVANTINE", "MAGHREBI", "IRAQI"])
    .default("MSA"),
  styleSamples: z.array(z.string()).optional(),
});

export async function POST(req: Request) {
  // تحديد سقف الاستخدام عبر Upstash لمنع إساءة الاستخدام
  if (ratelimit) {
    const ip = req.headers.get("x-forwarded-for") ?? "anonymous";
    const { success } = await ratelimit.limit(ip);
    if (!success) {
      return new Response(
        JSON.stringify({ error: "تجاوزت الحدّ المسموح. حاول بعد قليل." }),
        { status: 429, headers: { "Content-Type": "application/json" } }
      );
    }
  }

  const json = await req.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return new Response(JSON.stringify({ error: "مدخلات غير صالحة" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { text, mode, dialect, styleSamples } = parsed.data;

  // بثّ النص المؤنسن كلمة بكلمة (Streaming)
  const result = streamText({
    model: getModel(),
    system: buildSystemPrompt({ mode, dialect, styleSamples }),
    prompt: `أنسِن النص التالي:\n\n${text}`,
    temperature: mode === "RADICAL" ? 0.9 : mode === "LIGHT" ? 0.5 : 0.7,
  });

return result.toTextStreamResponse();
}
