import { Reveal } from "./Reveal";

export function Languages() {
  const dialects = [
    { label: "الفصحى المعاصرة", hot: true },
    { label: "مصرية" },
    { label: "خليجية" },
    { label: "شامية" },
    { label: "مغاربية" },
    { label: "عراقية" },
    { label: "+ ٥٠ لغة عالمية" },
  ];
  return (
    <section id="langs">
      <div className="wrap">
        <div className="lang-wrap">
          <Reveal>
            <span
              className="tag"
              style={{
                color: "var(--clay)",
                fontWeight: 700,
                letterSpacing: "2px",
                fontSize: 13,
              }}
            >
              تنوّع لغوي
            </span>
            <h2
              style={{
                fontSize: "clamp(28px,4vw,42px)",
                margin: "14px 0 18px",
              }}
            >
              لهجتك... صوتك
            </h2>
            <p
              style={{
                color: "var(--muted)",
                fontSize: 17,
                marginBottom: 26,
              }}
            >
              لا نكتفي بالفصحى. اختر اللهجة التي تناسب جمهورك ليصلهم المحتوى بصوت
              قريب وطبيعي.
            </p>
            <div className="dialects">
              {dialects.map((d) => (
                <span key={d.label} className={`dia ${d.hot ? "hot" : ""}`}>
                  {d.label}
                </span>
              ))}
            </div>
            <div className="lang-note">
              <span style={{ color: "var(--clay)" }}>✦</span>
              <span>
                المحرّك يميّز بين الفصحى والعامية الفصيحة، ويتجنّب الترجمة الحرفية
                من الإنجليزية ليبدو النص عربياً أصيلاً.
              </span>
            </div>
          </Reveal>
          <Reveal className="lang-visual">
            <div className="big">
              حِبرٌ
              <br />
              بكلِّ اللهجات
            </div>
            <div className="small-glob">من المحيط إلى الخليج، وأبعد</div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  const items = [
    {
      ic: "✍️",
      h: "صنّاع المحتوى",
      p: "مقالات ومنشورات بصوت بشري يصمد أمام خوارزميات المنصّات.",
    },
    {
      ic: "📣",
      h: "المسوّقون",
      p: "نصوص إعلانية مقنعة تتجاوز الكشف وتحرّك الجمهور.",
    },
    {
      ic: "🔎",
      h: "خبراء السيو",
      p: "محتوى آمن من عقوبات محرّكات البحث مع حفظ الكلمات المفتاحية.",
    },
    {
      ic: "🏢",
      h: "المتاجر والشركات",
      p: "أوصاف منتجات ورسائل بريد تعكس هوية علامتك بصدق.",
    },
  ];
  return (
    <section style={{ background: "var(--ink)", color: "var(--paper)" }}>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="tag" style={{ color: "var(--gold)" }}>
            لمن صُمّم
          </span>
          <h2 style={{ color: "var(--paper)" }}>مناسب لكل من يكتب</h2>
        </Reveal>
        <Reveal className="industries">
          {items.map((it) => (
            <div
              className="ind"
              key={it.h}
              style={{ background: "#23302A", borderColor: "#3A4940" }}
            >
              <div className="iic">{it.ic}</div>
              <h3 style={{ color: "var(--paper)" }}>{it.h}</h3>
              <p style={{ color: "#B9C2B7" }}>{it.p}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
