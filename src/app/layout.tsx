import type { Metadata } from "next";
import { Reem_Kufi, Tajawal, Aref_Ruqaa, Space_Mono } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const reemKufi = Reem_Kufi({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-reem-kufi",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-aref-ruqaa",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "حِبر — أنسنة النصوص العربية",
  description:
    "منصّة عربية لأنسنة النصوص المُولّدة بالذكاء الاصطناعي، تجعل كتابتك طبيعية وأصيلة وغير قابلة للكشف مع الحفاظ التامّ على المعنى.",
  keywords: [
    "أنسنة النصوص",
    "كاشف الذكاء الاصطناعي",
    "تجاوز GPTZero",
    "محتوى عربي",
    "إعادة صياغة",
  ],
  openGraph: {
    title: "حِبر — أنسنة النصوص العربية",
    description: "حوّل نصوص الذكاء الاصطناعي إلى كتابة بشريّة لا تُكتشف.",
    locale: "ar_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${reemKufi.variable} ${tajawal.variable} ${arefRuqaa.variable} ${spaceMono.variable}`}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
