import { createGroq } from "@ai-sdk/groq";
import { MODE_GUIDE, DIALECT_GUIDE } from "./prompts";

export type HumanizeMode = "BALANCED" | "LIGHT" | "RADICAL";
export type Dialect =
  | "MSA"
  | "EGYPTIAN"
  | "GULF"
  | "LEVANTINE"
  | "MAGHREBI"
  | "IRAQI";

export function getModel() {
  const groq = createGroq({ apiKey: process.env.GROQ_API_KEY });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return groq("llama-3.3-70b-versatile") as any;
}

interface BuildPromptArgs {
  mode: HumanizeMode;
  dialect: Dialect;
  styleSamples?: string[];
}

export function buildSystemPrompt({
  mode,
  dialect,
  styleSamples,
}: BuildPromptArgs): string {
  const styleBlock = styleSamples?.length
    ? `\n\nعيّنات أسلوب الكاتب — حاكِ نبرته:\n"""\n${styleSamples
        .slice(0, 3)
        .join("\n---\n")}\n"""`
    : "";

  return `أنت "حِبر"، محرّك متخصّص في أنسنة النصوص العربية المُولّدة بالذكاء الاصطناعي.

مهمتك: إعادة صياغة النص ليبدو وكأن إنساناً كتبه مع الحفاظ التامّ على المعنى.

اللهجة: ${DIALECT_GUIDE[dialect]}
كثافة الأنسنة: ${MODE_GUIDE[mode]}

قواعد إلزامية:
- لا تحذف أي معلومة ولا تضف معلومات غير موجودة.
- كسّر الأنماط الآلية: نوّع أطوال الجمل، تجنّب («علاوة على ذلك»، «تجدر الإشارة»، «بشكل فعّال»).
- استخدم تراكيب طبيعية وإيقاعاً بشرياً غير منتظم.
- أعِد النص المُؤنسَن فقط دون أي مقدّمات أو شروح.${styleBlock}`;
}