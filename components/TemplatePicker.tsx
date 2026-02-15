"use client";

import { useTemplate } from "@/app/template-context";
import type { TemplateId } from "@/app/template-context";

const TEMPLATE_LABELS: Record<TemplateId, string> = {
  Classic: "Classic",
  Modern: "Modern",
  Minimal: "Minimal",
};

function ClassicThumb() {
  return (
    <div className="flex h-full w-full flex-col gap-0.5 p-1.5 text-[8px]">
      <div className="h-2 w-3/4 rounded-sm bg-ink/30" />
      <div className="h-px w-full bg-ink/20" />
      <div className="h-1.5 w-full rounded-sm bg-ink/10" />
      <div className="h-px w-full bg-ink/20" />
      <div className="h-1.5 w-4/5 rounded-sm bg-ink/10" />
      <div className="h-px w-full bg-ink/20" />
      <div className="h-1.5 w-2/3 rounded-sm bg-ink/10" />
    </div>
  );
}

function ModernThumb() {
  return (
    <div className="flex h-full w-full">
      <div className="w-1/3 bg-ink/25" />
      <div className="flex flex-1 flex-col gap-0.5 p-1">
        <div className="h-1.5 w-full rounded-sm bg-ink/20" />
        <div className="h-1 w-full rounded-sm bg-ink/10" />
        <div className="h-1 w-4/5 rounded-sm bg-ink/10" />
      </div>
    </div>
  );
}

function MinimalThumb() {
  return (
    <div className="flex h-full w-full flex-col gap-2 p-2">
      <div className="h-2 w-2/3 rounded-sm bg-ink/20" />
      <div className="h-1 w-full rounded-sm bg-ink/10" />
      <div className="h-1 w-5/6 rounded-sm bg-ink/10" />
      <div className="h-1 w-4/5 rounded-sm bg-ink/10" />
    </div>
  );
}

const THUMB_COMPONENTS: Record<TemplateId, () => JSX.Element> = {
  Classic: ClassicThumb,
  Modern: ModernThumb,
  Minimal: MinimalThumb,
};

export default function TemplatePicker() {
  const { template, setTemplate } = useTemplate();

  return (
    <div className="rounded border border-muted bg-bg p-3">
      <p className="mb-2 text-xs font-medium text-muted">Template</p>
      <div className="flex gap-2">
        {(["Classic", "Modern", "Minimal"] as const).map((id) => {
          const Thumb = THUMB_COMPONENTS[id];
          const isActive = template === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTemplate(id)}
              className={`flex flex-col items-center rounded border-2 transition-colors ${
                isActive ? "border-blue-600 bg-blue-50/50" : "border-muted hover:border-ink/30"
              }`}
            >
              <div className="relative h-[72px] w-[120px] overflow-hidden rounded-t-sm bg-bg">
                <Thumb />
                {isActive && (
                  <span className="absolute right-1 top-1 rounded-full bg-blue-600 px-1 text-[10px] text-white">
                    ✓
                  </span>
                )}
              </div>
              <span className="w-full py-1 text-center text-xs font-medium text-ink">
                {TEMPLATE_LABELS[id]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
