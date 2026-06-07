import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

// يعمل بـ JWT بدون DB في بيئة التطوير.
// لتفعيل PrismaAdapter (الإنتاج) أضف DATABASE_URL وفعّل الكود المُعلَّق أدناه.

// ── تفعيل في الإنتاج (بعد npx prisma generate + DATABASE_URL) ──
// import { PrismaAdapter } from "@auth/prisma-adapter";
// import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  // adapter: PrismaAdapter(prisma),  // فعّلها بعد إعداد DB
  session: { strategy: "jwt" },
  secret: process.env.AUTH_SECRET ?? "hibr-dev-secret-change-in-production",
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID ?? "",
      clientSecret: process.env.AUTH_GOOGLE_SECRET ?? "",
    }),
  ],
  pages: {
    signIn: "/",
  },
});
