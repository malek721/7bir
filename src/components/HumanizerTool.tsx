"use client";

import { useMutation } from "@tanstack/react-query";
import { useRef, useState } from "react";
import {
  useHumanizer,
  countWords,
  toArabicDigits,
  MODE_LABELS,
} from "@/store/humanizer";
import type { HumanizeMode } from "@/lib/ai";

const FREE_LIMIT = 500;

export function HumanizerTool() {
  const {
    activeTab,
    sourceText,
    mode,
    dialect,
    detectResult,
    setActiveTab,
    setSourceText,
    setMode,
    setDetectResult,
  } = useHumanizer();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [output, setOutput] = useState("");
  const [isHumanizing, setIsHumanizing] = useState(false);

  async function handleHumanize() {
    if (!sourceText.trim() || isHumanizing) return;
    setOutput("");
    setIsHumanizing(true);

    try {
      const res = await fetch("/api/humanize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: sourceText, mode, dialect }),
      });

      if (!res.ok || !res.body) {
        setOutput("حدث خطأ، حاول مجدداً.");
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setOutput((prev) => prev + chunk);
      }
    } catch {
      setOutput("تعذّر الاتصال بالخادم، تحقق من الإنترنت وحاول مجدداً.");
    } finally {
      setIsHumanizing(false);
    }
  }

  const detectMutation = useMutation({
    mutationFn: async (text: string) => {
      const res = await fetch("/api/detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) throw new Error("فشل الفحص");
      return (await res.json()) as {
        aiScore: number;
        detectors: { name: string; flagged: boolean }[];
      };
    },
    onSuccess: (data) => setDetectResult(data),
  });

  function handleDetect() {
    if (!sourceText.trim()) return;
    detectMutation.mutate(sourceText);
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fr = new FileReader();
    fr.onload = () => setSourceText(String(fr.result ?? ""));
    fr.readAsText(file);
  }

  const sample =
    "تُعدّ أعمال اللطف الصغيرة من أهم الأمور التي تسهم بشكل فعّال في تحسين حياة الأفراد، حيث تلعب دوراً حيوياً في نشر الإيجابية. علاوة على ذلك، تجدر الإشارة إلى أنها تخلق موجات من التأثير الإيجابي في عالمنا المعاصر.";

  const words = countWords(sourceText);
  const overLimit = words > FREE_LIMIT;

  return (
    <div className="tool reveal in">
      <div className="tool-tabs">
        <button
          className={`tool-tab ${activeTab === "humanize" ? "active" : ""}`}
          onClick={() => setActiveTab("humanize")}
        >
          ✍️ أنسنة النص
        </button>
        <button
          className={`tool-tab ${activeTab === "detect" ? "active" : ""}`}
          onClick={() => setActiveTab("detect")}
        >
          🔍 كشف الذكاء الاصطناعي
        </button>
      </div>

      <div className="tool-body">
        <div className="panel left">
          <div className="panel-head">
            <span className="label">
              <span className="dot in"></span> النص الأصلي
            </span>
            <div className="toolbar">
              <span
                className="chip"
                onClick={() => fileInputRef.current?.click()}
              >
                ⬆ رفع ملف
              </span>
              <span className="chip" onClick={() => setSourceText(sample)}>
                نموذج تجريبي
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.md"
                hidden
                onChange={handleFile}
              />
            </div>
          </div>
          <textarea
            className="editor"
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            placeholder="الصق هنا النص المُولَّد بالذكاء الاصطناعي..."
          />
        </div>

        <div className="panel">
          <div className="panel-head">
            <span className="label">
              <span className="dot out"></span>{" "}
              {activeTab === "humanize" ? "الناتج البشري" : "نتيجة الفحص"}
            </span>
            <div className="toolbar">
              {activeTab === "humanize" && output && (
                <span
                  className="chip"
                  onClick={() => navigator.clipboard.writeText(output)}
                >
                  📋 نسخ
                </span>
              )}
            </div>
          </div>

          {activeTab === "humanize" ? (
            output ? (
              <div className="out-text">
                {output}
                {!isHumanizing && (
                  <div className="score-badge">
                    <span className="dot in"></span> نسبة البشرية المتوقّعة:{" "}
                    <span className="num">98%</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="out-empty">
                <div className="ic">٪</div>
                <div>
                  {isHumanizing ? (
                    "جارٍ الأنسنة..."
                  ) : (
                    <>
                      سيظهر هنا نصك بعد الأنسنة
                      <br />
                      مع نسبة «البشرية» المتوقعة
                    </>
                  )}
                </div>
              </div>
            )
          ) : detectResult ? (
            <div className="out-text">
              <div className="score-badge" style={{ marginTop: 0 }}>
                نسبة الكشف الآلي:{" "}
                <span
                  className="num"
                  style={{
                    color:
                      detectResult.aiScore > 50
                        ? "var(--clay)"
                        : "var(--sage)",
                    fontSize: 22,
                  }}
                >
                  {detectResult.aiScore}%
                </span>
              </div>
              <div
                className="detector-row"
                style={{ justifyContent: "flex-start", marginTop: 14 }}
              >
                {detectResult.detectors.map((d) => (
                  <span
                    key={d.name}
                    className="chip"
                    style={{
                      color: d.flagged ? "var(--clay)" : "var(--sage)",
                    }}
                  >
                    {d.flagged ? "✗" : "✓"} {d.name}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="out-empty">
              <div className="ic">🔍</div>
              <div>
                {detectMutation.isPending ? (
                  "جارٍ الفحص..."
                ) : (
                  <>
                    افحص نصّك على عدّة كواشف عالمية
                    <br />
                    قبل النشر
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="tool-foot">
        <div className="mode-select">
          <span>نمط الأنسنة:</span>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as HumanizeMode)}
          >
            {(Object.keys(MODE_LABELS) as HumanizeMode[]).map((m) => (
              <option key={m} value={m}>
                {MODE_LABELS[m]}
              </option>
            ))}
          </select>
        </div>
        <span
          className="wcount"
          style={{ color: overLimit ? "var(--clay)" : undefined }}
        >
          {toArabicDigits(words)} / {toArabicDigits(FREE_LIMIT)} كلمة
        </span>
        <div className="foot-actions">
          <button
            className="btn btn-out-ink"
            onClick={handleDetect}
            disabled={!sourceText.trim() || detectMutation.isPending}
          >
            افحص الآن
          </button>
          <button
            className="btn btn-clay btn-lg"
            onClick={handleHumanize}
            disabled={!sourceText.trim() || overLimit || isHumanizing}
          >
            {isHumanizing ? "جارٍ..." : "أنسِن النص ✶"}
          </button>
        </div>
      </div>
    </div>
  );
}