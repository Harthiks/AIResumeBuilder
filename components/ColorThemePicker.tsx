"use client";

import { useTemplate } from "@/app/template-context";
import { THEME_COLORS, type ThemeColorId } from "@/app/template-context";

const LABELS: Record<ThemeColorId, string> = {
  teal: "Teal",
  navy: "Navy",
  burgundy: "Burgundy",
  forest: "Forest",
  charcoal: "Charcoal",
};

export default function ColorThemePicker() {
  const { themeColor, setThemeColor } = useTemplate();

  return (
    <div className="rounded border border-muted bg-bg p-3">
      <p className="mb-2 text-xs font-medium text-muted">Color theme</p>
      <div className="flex flex-wrap items-center gap-3">
        {(["teal", "navy", "burgundy", "forest", "charcoal"] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setThemeColor(id)}
            className="flex flex-col items-center gap-1"
            title={LABELS[id]}
          >
            <span
              className="h-8 w-8 rounded-full border-2 border-ink/20 shadow-sm transition-transform hover:scale-110"
              style={{ backgroundColor: THEME_COLORS[id] }}
            />
            <span className="text-[10px] text-muted">{LABELS[id]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
