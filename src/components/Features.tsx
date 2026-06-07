import { Reveal } from "./Reveal";

export function Steps() {
  const steps = [
    {
      n: "٠١",
      h: "الصق نصّك",
      p: "انسخ المحتوى المُولَّد بالذكاء الاصطناعي والصقه، أو ارفع ملفاً مباشرة من جهازك.",
    },
    {
      n: "٠٢",
      h: "اختر النمط واضغط",
      p: "حدّد قوة الأنسنة المناسبة لهدفك، ودع المحرك يعيد صياغة النص في ثوانٍ.",
    },
    {
      n: "٠٣",
      h: "انسخ واستخدم بثقة",
      p: "احصل على نص بشري خالٍ من البصمة الآلية، جاهز للنشر أينما شئت دون قلق.",
    },
  ];
  return (
    <section>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="tag">بثلاث خطوات</span>
          <h2>الطريق إلى نص بشري</h2>
        </Reveal>
        <Reveal className="steps">
          {steps.map((s) => (
            <div className="step" key={s.n}>
              <div className="num mono">{s.n}</div>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section style={{ background: "var(--paper-2)" }}>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="tag">لماذا حِبر</span>
          <h2>محرك بُني للعربية أولاً</h2>
          <p>أغلب الأدوات تُجيد الإنجليزية وتتعثّر في العربية. نحن عكسنا المعادلة.</p>
        </Reveal>
        <Reveal className="bento">
          <div className="feat tall dark">
            <div>
              <div className="fic bg-gold">✦</div>
              <h3>البصمة الأسلوبية الشخصية</h3>
              <p>
                ارفع نماذج من كتابتك، ليتعلّم «حِبر» أسلوبك ويحوّل النصوص لتبدو
                وكأنك أنت من كتبها بنفسك.
              </p>
            </div>
            <span className="mono" style={{ fontSize: 12, color: "var(--gold)" }}>
              PERSONAL_STYLE
            </span>
          </div>
          <div className="feat wide">
            <div className="fic bg-clay">🔍</div>
            <h3>كاشف ذكاء مدمج</h3>
            <p>
              افحص نصّك على عدة كواشف عالمية داخل المنصة قبل النشر — دون أدوات
              خارجية.
            </p>
          </div>
          <div className="feat">
            <div className="fic bg-sage">🎚️</div>
            <h3>تحكّم بالكثافة</h3>
            <p>من تعديل خفيف إلى إعادة كتابة جذرية.</p>
          </div>
          <div className="feat">
            <div className="fic bg-pap">🔁</div>
            <h3>إعادة تكيّفية</h3>
            <p>يعيد المحاولة تلقائياً حتى يتجاوز الكاشف.</p>
          </div>
          <div className="feat clay wide">
            <div className="fic" style={{ background: "rgba(255,255,255,.2)" }}>
              🗣️
            </div>
            <h3>لهجات عربية أصيلة</h3>
            <p>
              فصحى معاصرة، مصرية، خليجية، شامية، مغاربية — ميزة فريدة لا توفّرها
              أي منصة منافسة.
            </p>
          </div>
          <div className="feat">
            <div className="fic bg-gold">🛡️</div>
            <h3>خالٍ من الانتحال</h3>
            <p>محتوى أصيل لا يتشابه مع غيره.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
