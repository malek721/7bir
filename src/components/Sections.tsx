import { Reveal } from "./Reveal";

export function Testimonials() {
  const revs = [
    {
      av: "ل",
      nm: "لمى العتيبي",
      hd: "كاتبة محتوى",
      p: "«أخيراً أداة تفهم العربية فعلاً. كنت أجرّب أدوات أجنبية تُخرج نصاً ركيكاً، أما هنا فالنتيجة تقرأ كأن إنساناً كتبها.»",
    },
    {
      av: "ك",
      nm: "كريم منصور",
      hd: "مسوّق رقمي",
      p: "«ميزة اللهجات غيّرت عملي. أكتب للجمهور المصري بلهجته وللخليجي بلهجته من نفس المنصة.»",
    },
    {
      av: "س",
      nm: "سارة حدّاد",
      hd: "خبيرة سيو",
      p: "«الكاشف المدمج وفّر عليّ وقتاً هائلاً. أكتب، أُنسِن، أفحص، وأنشر — كل ذلك في مكان واحد.»",
    },
  ];
  return (
    <section>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="tag">آراء المستخدمين</span>
          <h2>كتّاب صاروا أكثر ثقة</h2>
        </Reveal>
        <Reveal className="reviews">
          {revs.map((r) => (
            <div className="rev" key={r.nm}>
              <div className="stars">★★★★★</div>
              <p>{r.p}</p>
              <div className="who">
                <div className="av">{r.av}</div>
                <div>
                  <div className="nm">{r.nm}</div>
                  <div className="hd">{r.hd}</div>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  const items = [
    {
      q: "ما المقصود بأنسنة النصوص؟",
      a: "هي إعادة صياغة المحتوى المُولَّد بالذكاء الاصطناعي ليبدو وكأن إنساناً كتبه، عبر كسر الأنماط المتوقعة وتنويع التراكيب وإضافة لمسة طبيعية، بحيث يتجاوز كواشف الذكاء الاصطناعي مع الحفاظ على المعنى.",
      open: true,
    },
    {
      q: "هل يحافظ «حِبر» على معنى نصّي الأصلي؟",
      a: "نعم. المحرك مصمَّم لإعادة الصياغة دون تشويه الفكرة أو حذف المعلومات، فيتغيّر الأسلوب لا المضمون.",
    },
    {
      q: "كم لهجة ولغة يدعم؟",
      a: "يدعم خمس لهجات عربية رئيسية إضافة إلى الفصحى المعاصرة، وأكثر من خمسين لغة عالمية أخرى.",
    },
    {
      q: "هل توجد خطة مجانية؟",
      a: "نعم، خطة مجانية دائمة تتيح أنسنة ٥٠٠ كلمة شهرياً لتجربة المنصة قبل الاشتراك.",
    },
    {
      q: "هل بياناتي آمنة؟",
      a: "نصوصك تُعالَج بسرّية، ولا نشاركها مع أي طرف ثالث، ويمكنك حذف سجلّك في أي وقت.",
    },
  ];
  return (
    <section id="faq" style={{ background: "var(--paper-2)" }}>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="tag">أسئلة شائعة</span>
          <h2>ما قد يدور في ذهنك</h2>
        </Reveal>
        <Reveal className="faq-list">
          {items.map((it) => (
            <details className="faq" key={it.q} open={it.open}>
              <summary>
                {it.q} <span className="pm">+</span>
              </summary>
              <div className="ans">{it.a}</div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="cta">
      <div className="wrap">
        <Reveal className="cta-box">
          <h2>أعطِ نصوصك روحاً بشرية</h2>
          <p>جرّب «حِبر» مجاناً اليوم — دون بطاقة ائتمان.</p>
          <button className="btn">ابدأ الأنسنة مجاناً ✶</button>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const cols = [
    {
      h: "المنتج",
      links: ["أنسنة النص", "كاشف الذكاء", "اللهجات", "واجهة API"],
    },
    { h: "الشركة", links: ["من نحن", "المدوّنة", "تواصل معنا", "الوظائف"] },
    { h: "قانوني", links: ["شروط الاستخدام", "سياسة الخصوصية", "سياسة الاسترداد"] },
  ];
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a href="#" className="logo">
              <span className="mark">ح</span>حِبر
            </a>
            <p className="foot-about">
              منصّة عربية لأنسنة النصوص المُولَّدة بالذكاء الاصطناعي، تجعل كتابتك
              طبيعية، أصيلة، وغير قابلة للكشف.
            </p>
          </div>
          {cols.map((c) => (
            <div className="foot-col" key={c.h}>
              <h4>{c.h}</h4>
              {c.links.map((l) => (
                <a href="#" key={l}>
                  {l}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="foot-bottom">
          <span>© ٢٠٢٦ حِبر. جميع الحقوق محفوظة.</span>
          <div className="socials">
            <a href="#">𝕏</a>
            <a href="#">in</a>
            <a href="#">f</a>
            <a href="#">▶</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
