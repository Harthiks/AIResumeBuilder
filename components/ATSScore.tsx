"use client";

import { useResume } from "@/app/resume-context";
import { computeATSScore, getImprovementSuggestions } from "@/lib/ats-score";

export default function ATSScore() {
  const { resume } = useResume();
  const score = computeATSScore(resume);
  const suggestions = getImprovementSuggestions(resume);

  return (
    <div className="rounded border border-muted bg-bg p-4">
      <h3 className="font-heading mb-4 text-xs font-medium tracking-wide text-muted">
        ATS Readiness Score
      </h3>
      <div className="mb-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-2xl font-semibold text-ink tabular-nums">{score}</span>
          <span className="text-xs text-muted">/ 100</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ink/10">
          <div
            className="h-full rounded-full bg-ink/30 transition-all duration-300 ease-out"
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
      {suggestions.length > 0 && (
        <ul className="flex flex-col gap-2 border-t border-muted pt-4">
          {suggestions.map((s, i) => (
            <li key={i} className="text-xs text-muted">
              · {s.message} (+{s.points} points)
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
