import { HumanizerTool } from "./HumanizerTool";

export function Hero() {
  return (
    <section className="hero" id="tool" style={{ paddingTop: 60 }}>
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <span className="pill eyebrow">✶ أول محرك أنسنة مصمَّم للعربية</span>
            <h1>
              حوّل نصوص الذكاء الاصطناعي
              <br />
              إلى كتابة{" "}
              <span className="stroke accent">
                بشريّة
                <svg viewBox="0 0 200 14" preserveAspectRatio="none">
                  <path
                    d="M2 9 C50 2 150 2 198 7"
                    stroke="#CF5B36"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              لا تُكتشف
            </h1>
            <p className="sub">
              يأخذ «حِبر» ما تكتبه نماذج مثل (ChatGPT) و(Claude) و(Gemini)،
              ويعيد صياغته بأسلوب إنساني طبيعي يتجاوز كل كواشف الذكاء الاصطناعي —
              مع الحفاظ التام على المعنى.
            </p>
            <div className="hero-stats">
              <div className="stat">
                <div className="n">٩٩٫٤٪</div>
                <div className="l">نسبة نجاح التجاوز</div>
              </div>
              <div className="stat">
                <div className="n">+٤٢٠ ألف</div>
                <div className="l">كاتب يثق بنا</div>
              </div>
              <div className="stat">
                <div className="n">+٥٠</div>
                <div className="l">لغة ولهجة مدعومة</div>
              </div>
            </div>
          </div>

          <HumanizerTool />
        </div>
      </div>
    </section>
  );
}
