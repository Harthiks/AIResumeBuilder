"use client";

import { getBulletSuggestionsForDisplay } from "@/lib/bullet-guidance";

type BulletGuidanceProps = {
  detailsText: string;
};

export default function BulletGuidance({ detailsText }: BulletGuidanceProps) {
  const suggestions = getBulletSuggestionsForDisplay(detailsText);
  if (suggestions.length === 0) return null;

  return (
    <div className="mt-2 rounded border border-ink/10 bg-ink/[0.02] px-2 py-2">
      <p className="mb-1 text-xs font-medium text-muted">Bullet guidance</p>
      {suggestions.map((s, i) => (
        <div key={i} className="mt-1 text-xs text-muted">
          <span className="text-ink/80">
            Line {s.lineIndex}: {s.line.slice(0, 36)}{s.line.length > 36 ? "…" : ""}
          </span>
          <span className="block mt-0.5">
            {s.needsActionVerb && "Start with a strong action verb. "}
            {s.needsNumber && "Add measurable impact (numbers)."}
          </span>
        </div>
      ))}
    </div>
  );
}
