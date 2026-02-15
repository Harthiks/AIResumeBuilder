"use client";

import { useResume } from "@/app/resume-context";
import { getImprovementSuggestions } from "@/lib/ats-score";

export default function ImprovementPanel() {
  const { resume } = useResume();
  const suggestions = getImprovementSuggestions(resume).slice(0, 3);

  if (suggestions.length === 0) return null;

  return (
    <div className="rounded border border-muted bg-bg p-4">
      <h3 className="font-heading mb-4 text-xs font-medium tracking-wide text-muted">
        Top 3 Improvements
      </h3>
      <ul className="flex flex-col gap-2">
        {suggestions.map((s, i) => (
          <li key={i} className="text-xs text-muted">
            · {s.message} (+{s.points} points)
          </li>
        ))}
      </ul>
    </div>
  );
}
