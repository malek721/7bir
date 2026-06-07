"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { toArabicDigits } from "@/store/humanizer";

interface Plan {
  tag: string;
  name: string;
  monthly: number;
  unit: string;
  features: string[];
  cta: string;
  pop?: boolean;
  fixed?: boolean;
}

const PLANS: Plan[] = [
  {
    tag: "للتجربة",
    name: "مجّاني",
    monthly: 0,
    unit: "دائماً",
    features: [
      "٥٠٠ كلمة شهرياً",
      "نمط أنسنة واحد",
      "كاشف ذكاء أساسي",
      "دعم الفصحى",
    ],
    cta: "ابدأ الآن",
    fixed: true,
  },
  {
    tag: "الأكثر شيوعاً",
    name: "المحترف",
    monthly: 39,
    unit: "ريال / شهر",
    features: [
      "٥٠٬٠٠٠ كلمة شهرياً",
      "كل أنماط الأنسنة",
      "كل اللهجات العربية",
      "البصمة الأسلوبية الشخصية",
      "كاشف ذكاء متقدّم",
      "حفظ الكلمات المفتاحية",
    ],
    cta: "اشترك",
    pop: true,
  },
  {
    tag: "للفرق والوكالات",
    name: "غير محدود",
    monthly: 149,
    unit: "ريال / شهر",
    features: [
      "كلمات غير محدودة",
      "معالجة بالجملة",
      "واجهة برمجية (API)",
      "حسابات فريق",
      "دعم ذو أولوية",
    ],
    cta: "تواصل معنا",
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section className="pricing" id="pricing">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="tag">باقات مرنة</span>
          <h2>ادفع بقدر ما تكتب</h2>
          <p>ابدأ مجاناً، وارتقِ حين تحتاج المزيد.</p>
        </Reveal>
        <Reveal className="toggle">
          <div className="toggle-inner">
            <span
              className={!yearly ? "on" : ""}
              onClick={() => setYearly(false)}
            >
              شهري
            </span>
            <span
              className={yearly ? "on" : ""}
              onClick={() => setYearly(true)}
            >
              سنوي — وفّر ٣٥٪
            </span>
          </div>
        </Reveal>
        <Reveal className="plans">
          {PLANS.map((p) => {
            const price = p.fixed
              ? 0
              : yearly
                ? Math.round(p.monthly * 0.65)
                : p.monthly;
            return (
              <div className={`plan ${p.pop ? "pop" : ""}`} key={p.name}>
                <div className="ptag">{p.tag}</div>
                <h3>{p.name}</h3>
                <div className="price">
                  {toArabicDigits(price)} <small>{p.unit}</small>
                </div>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <button className="btn btn-out">{p.cta}</button>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
