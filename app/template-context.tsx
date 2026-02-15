"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";

const STORAGE_KEY_TEMPLATE = "resumeBuilderTemplate";
const STORAGE_KEY_THEME = "resumeBuilderThemeColor";

export type TemplateId = "Classic" | "Modern" | "Minimal";
const TEMPLATES: TemplateId[] = ["Classic", "Modern", "Minimal"];

export type ThemeColorId = "teal" | "navy" | "burgundy" | "forest" | "charcoal";
export const THEME_COLORS: Record<ThemeColorId, string> = {
  teal: "hsl(168, 60%, 40%)",
  navy: "hsl(220, 60%, 35%)",
  burgundy: "hsl(345, 60%, 35%)",
  forest: "hsl(150, 50%, 30%)",
  charcoal: "hsl(0, 0%, 25%)",
};
const THEME_IDS: ThemeColorId[] = ["teal", "navy", "burgundy", "forest", "charcoal"];

function loadTemplate(): TemplateId {
  if (typeof window === "undefined") return "Classic";
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TEMPLATE);
    if (raw && TEMPLATES.includes(raw as TemplateId)) return raw as TemplateId;
  } catch {
    // ignore
  }
  return "Classic";
}

function loadTheme(): ThemeColorId {
  if (typeof window === "undefined") return "teal";
  try {
    const raw = localStorage.getItem(STORAGE_KEY_THEME);
    if (raw && THEME_IDS.includes(raw as ThemeColorId)) return raw as ThemeColorId;
  } catch {
    // ignore
  }
  return "teal";
}

type TemplateContextValue = {
  template: TemplateId;
  setTemplate: (t: TemplateId) => void;
  themeColor: ThemeColorId;
  setThemeColor: (t: ThemeColorId) => void;
  themeHsl: string;
};

const TemplateContext = createContext<TemplateContextValue | null>(null);

export function useTemplate() {
  const ctx = useContext(TemplateContext);
  if (!ctx) throw new Error("useTemplate must be used within TemplateProvider");
  return ctx;
}

export function TemplateProvider({ children }: { children: ReactNode }) {
  const [template, setTemplateState] = useState<TemplateId>("Classic");
  const [themeColor, setThemeColorState] = useState<ThemeColorId>("teal");
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    setTemplateState(loadTemplate());
    setThemeColorState(loadTheme());
    setHasLoaded(true);
  }, []);

  useEffect(() => {
    if (!hasLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY_TEMPLATE, template);
    } catch {
      // ignore
    }
  }, [template, hasLoaded]);

  useEffect(() => {
    if (!hasLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY_THEME, themeColor);
    } catch {
      // ignore
    }
  }, [themeColor, hasLoaded]);

  const setTemplate = useCallback((t: TemplateId) => setTemplateState(t), []);
  const setThemeColor = useCallback((t: ThemeColorId) => setThemeColorState(t), []);

  const themeHsl = THEME_COLORS[themeColor];

  return (
    <TemplateContext.Provider
      value={{ template, setTemplate, themeColor, setThemeColor, themeHsl }}
    >
      {children}
    </TemplateContext.Provider>
  );
}
