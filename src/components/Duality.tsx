import { Reveal } from "./Reveal";

export function Trust() {
  const brands = ["المنصّة", "رواق", "سطور", "مُحتوى", "نون", "قلم"];
  return (
    <div className="trust">
      <div className="wrap">
        <p>يستخدمه كتّاب ومسوّقون في</p>
        <div className="brands">
          {brands.map((b) => (
            <span key={b} className="brand">
              {b}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Duality() {
  return (
    <section className="duality" id="detect">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="tag">من الآلة إلى الإنسان</span>
          <h2>شاهد التحويل بعينيك</h2>
          <p>
            نفس المعنى، روح مختلفة. يكسر «حِبر» البصمة الآلية المتوقعة ويعيد
            للنص نبضه الإنساني.
          </p>
        </Reveal>
        <Reveal className="compare">
          <div className="cmp-card before">
            <div className="cmp-top">
              <span className="cmp-badge ai">◈ نصّ آلي</span>
              <span className="cmp-score red">٩٨٪</span>
            </div>
            <p className="cmp-text">
              تُعدّ أعمال اللطف الصغيرة من أهم الأمور التي تسهم بشكل فعّال في
              تحسين حياة الأفراد، حيث تلعب دوراً حيوياً في نشر الإيجابية. علاوة
              على ذلك، تجدر الإشارة إلى أنها تخلق موجات من التأثير الإيجابي في
              عالمنا المعاصر.
            </p>
            <div className="detector-row">
              <span className="det">GPTZero</span>
              <span className="det">Originality</span>
              <span className="det">Turnitin</span>
            </div>
          </div>
          <div className="cmp-mid">
            <div className="cmp-arrow">←</div>
          </div>
          <div className="cmp-card after">
            <div className="cmp-top">
              <span className="cmp-badge hum">✦ كتابة بشرية</span>
              <span className="cmp-score green">٢٪</span>
            </div>
            <p className="cmp-text">
              اللطف، حتى في أبسط صوره، يترك أثراً يصعب وصفه. كلمةٌ طيبة هنا، يدٌ
              تُمَدّ هناك... أشياء صغيرة لكنها تُبقي القلوب دافئة. وفي زمنٍ صار
              فيه الناس أبعد عن بعضهم، تذكّرنا هذه اللفتات بأننا، في النهاية، بشر.
            </p>
            <div className="detector-row">
              <span className="det pass">✓ GPTZero</span>
              <span className="det pass">✓ Originality</span>
              <span className="det pass">✓ Turnitin</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
