import { create } from "zustand";
import type { HumanizeMode, Dialect } from "@/lib/ai";

export type ToolTab = "humanize" | "detect";

interface DetectResult {
  aiScore: number; // نسبة كشف الذكاء الاصطناعي (0-100)
  detectors: { name: string; flagged: boolean }[];
}

interface HumanizerState {
  activeTab: ToolTab;
  sourceText: string;
  outputText: string;
  mode: HumanizeMode;
  dialect: Dialect;
  detectResult: DetectResult | null;
  // حالة التكيّف الذاتي: عدد محاولات إعادة الأنسنة
  retries: number;

  setActiveTab: (tab: ToolTab) => void;
  setSourceText: (text: string) => void;
  setOutputText: (text: string) => void;
  appendOutput: (chunk: string) => void;
  setMode: (mode: HumanizeMode) => void;
  setDialect: (dialect: Dialect) => void;
  setDetectResult: (result: DetectResult | null) => void;
  incrementRetries: () => void;
  reset: () => void;
}

export const MODE_LABELS: Record<HumanizeMode, string> = {
  BALANCED: "متوازن",
  LIGHT: "خفيف (أكاديمي)",
  RADICAL: "جذري (محادثة)",
};

export const DIALECT_LABELS: Record<Dialect, string> = {
  MSA: "الفصحى المعاصرة",
  EGYPTIAN: "مصرية",
  GULF: "خليجية",
  LEVANTINE: "شامية",
  MAGHREBI: "مغاربية",
  IRAQI: "عراقية",
};

export const useHumanizer = create<HumanizerState>((set) => ({
  activeTab: "humanize",
  sourceText: "",
  outputText: "",
  mode: "BALANCED",
  dialect: "MSA",
  detectResult: null,
  retries: 0,

  setActiveTab: (activeTab) => set({ activeTab }),
  setSourceText: (sourceText) => set({ sourceText }),
  setOutputText: (outputText) => set({ outputText }),
  appendOutput: (chunk) =>
    set((s) => ({ outputText: s.outputText + chunk })),
  setMode: (mode) => set({ mode }),
  setDialect: (dialect) => set({ dialect }),
  setDetectResult: (detectResult) => set({ detectResult }),
  incrementRetries: () => set((s) => ({ retries: s.retries + 1 })),
  reset: () =>
    set({ outputText: "", detectResult: null, retries: 0 }),
}));

// عدّاد الكلمات العربية
export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

// تحويل الأرقام اللاتينية إلى عربية-هندية (٠١٢٣)
export function toArabicDigits(n: number | string): string {
  return String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
