"use client";

export function Navbar() {
  return (
    <header>
      <div className="wrap">
        <nav>
          <a href="#" className="logo">
            <span className="mark">ح</span>حِبر
          </a>
          <div className="nav-links">
            <a href="#tool">أنسنة النص</a>
            <a href="#detect">كاشف الذكاء</a>
            <a href="#langs">اللهجات</a>
            <a href="#pricing">الأسعار</a>
            <a href="#faq">الأسئلة</a>
          </div>
          <div className="nav-cta">
            <button className="btn btn-ghost">دخول</button>
            <button className="btn btn-clay">ابدأ مجاناً</button>
            <button
              className="menu-toggle"
              aria-label="القائمة"
              onClick={() => {
                const links = document.querySelector(".nav-links");
                if (links instanceof HTMLElement) {
                  links.style.display =
                    links.style.display === "flex" ? "" : "flex";
                }
              }}
            >
              ☰
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
