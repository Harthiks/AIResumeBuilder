"use client";

import { useTemplate } from "@/app/template-context";
import type { TemplateId } from "@/app/template-context";

export default function TemplateTabs() {
  const { template, setTemplate } = useTemplate();
  const options: TemplateId[] = ["Classic", "Modern", "Minimal"];

  return (
    <div className="flex items-center gap-1 rounded border border-muted bg-bg p-1">
      {options.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => setTemplate(t)}
          className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
            template === t
              ? "bg-ink text-bg"
              : "text-muted hover:bg-ink/5 hover:text-ink"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
