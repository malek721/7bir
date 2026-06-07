# حِبر — منصّة أنسنة النصوص العربية

منصّة ويب لإعادة صياغة النصوص العربية المُولّدة بالذكاء الاصطناعي بأسلوب بشري طبيعي يتجاوز كواشف الذكاء الاصطناعي مع الحفاظ التامّ على المعنى.

نفس التصميم الأصلي (هوية «حِبر» البصرية الكاملة) مُعاد بناؤه بالكامل على مكدّس تقني حديث.

## المكدّس التقني

| الطبقة | التقنية |
|--------|---------|
| الإطار | **Next.js 15** (App Router + React Server Components) |
| التصميم | **Tailwind CSS v4** (رموز التصميم عبر `@theme`) |
| إدارة الحالة | **Zustand** |
| جلب البيانات والتخزين المؤقت | **TanStack Query** |
| محرك الذكاء الاصطناعي | **Vercel AI SDK** + OpenAI (GPT-4o) / Anthropic (Claude 3.5 Sonnet) — مع الـ Streaming |
| الـ API | **Next.js Route Handlers** |
| قاعدة البيانات | **PostgreSQL** (Supabase / Neon) عبر **Prisma ORM** |
| التخزين المؤقت وتحديد المعدّل | **Upstash Redis** + **Upstash Ratelimit** |
| الهوية | **Auth.js (NextAuth v5)** |
| المدفوعات | Stripe / Tap (نقاط ربط جاهزة) |

## التشغيل

```bash
# 1) ثبّت الاعتماديات
npm install        # أو: bun install

# 2) جهّز المتغيّرات
cp .env.example .env
# املأ المفاتيح (قاعدة البيانات، مفتاح الذكاء الاصطناعي، Upstash...)

# 3) جهّز قاعدة البيانات
npm run db:generate
npm run db:push

# 4) شغّل بيئة التطوير
npm run dev        # http://localhost:3000
```

> للتشغيل بأقصى سرعة استخدم **Bun**: `bun run dev`.

## بنية المشروع

```
src/
├── app/
│   ├── layout.tsx          # RTL + خطوط عربية (Reem Kufi, Tajawal, Aref Ruqaa, Space Mono)
│   ├── globals.css         # Tailwind v4 + رموز التصميم + أنماط المكوّنات
│   ├── page.tsx            # تركيب صفحة الهبوط (RSC)
│   ├── providers.tsx       # مزوّد TanStack Query
│   └── api/
│       ├── humanize/route.ts   # الأنسنة المتدفّقة (streamText)
│       ├── detect/route.ts     # الكاشف المدمج (generateObject + cache)
│       └── auth/[...nextauth]/route.ts
├── components/             # مكوّنات الواجهة (Hero, Bento, Pricing, ...)
├── store/humanizer.ts      # حالة الأداة (Zustand)
└── lib/
    ├── ai.ts               # اختيار المحرّك + هندسة الأوامر لكل لهجة ونمط
    ├── prisma.ts           # عميل Prisma
    ├── ratelimit.ts        # Upstash (rate limiting + caching)
    └── auth.ts             # إعداد Auth.js
```

## كيف تتكامل المكتبات

- **Zustand** يحمل حالة المحرّر (النص، النمط، اللهجة، التبويب النشط، النتيجة).
- **Vercel AI SDK** يبثّ النص المُؤنسَن كلمة بكلمة عبر `useCompletion` ↔ `/api/humanize`.
- **TanStack Query** يدير طلب الفحص (`/api/detect`) عبر `useMutation`.
- **Upstash** يحدّ من المعدّل ويخزّن نتائج الفحص مؤقتاً.

## ملاحظات

- التصميم RTL افتراضياً، والألوان والخطوط مطابقة لهوية «حِبر».
- نسب «نجاح التجاوز» المعروضة هي محتوى تسويقي للواجهة؛ المحرّك الفعلي يعتمد على هندسة الأوامر في `src/lib/ai.ts`.
- يلزم مفتاح `OPENAI_API_KEY` أو `ANTHROPIC_API_KEY` لتشغيل الأنسنة والفحص فعلياً.
