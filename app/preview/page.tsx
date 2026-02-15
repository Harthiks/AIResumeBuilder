"use client";

import { useCallback, useState, useEffect } from "react";
import { useResume } from "@/app/resume-context";
import Link from "next/link";
import TemplatePicker from "@/components/TemplatePicker";
import ColorThemePicker from "@/components/ColorThemePicker";
import ResumePreviewContent from "@/components/ResumePreviewContent";
import { resumeToPlainText, isResumeIncomplete } from "@/lib/export-utils";
import {
  computeATSScore,
  getATSScoreBand,
  getATSScoreLabel,
  getImprovementSuggestions,
} from "@/lib/ats-score";

const CIRCLE_R = 45;
const CIRCLE_C = 2 * Math.PI * CIRCLE_R;

function ATSCircularScore({ resume }: { resume: ReturnType<typeof useResume>["resume"] }) {
  const score = computeATSScore(resume);
  const band = getATSScoreBand(score);
  const label = getATSScoreLabel(score);
  const suggestions = getImprovementSuggestions(resume);
  const strokeDashoffset = CIRCLE_C - (CIRCLE_C * score) / 100;
  const strokeColor =
    band === "red" ? "#dc2626" : band === "amber" ? "#d97706" : "#16a34a";

  return (
    <div className="rounded border border-muted bg-bg p-4">
      <h3 className="font-heading mb-4 text-xs font-medium tracking-wide text-muted">
        ATS Resume Score
      </h3>
      <div className="flex flex-wrap items-start gap-6">
        <div className="flex flex-col items-center gap-2">
          <div className="relative inline-flex items-center justify-center">
            <svg width="120" height="120" viewBox="0 0 100 100" className="-rotate-90">
              <circle
                cx="50"
                cy="50"
                r={CIRCLE_R}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-ink/10"
              />
              <circle
                cx="50"
                cy="50"
                r={CIRCLE_R}
                fill="none"
                stroke={strokeColor}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={CIRCLE_C}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-500 ease-out"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-xl font-semibold tabular-nums text-ink">
              {score}
            </span>
          </div>
          <span
            className="text-sm font-medium"
            style={{
              color: strokeColor,
            }}
          >
            {label}
          </span>
        </div>
        {suggestions.length > 0 && (
          <ul className="min-w-0 flex-1 space-y-1.5 text-xs text-muted">
            <span className="font-heading text-[10px] font-medium uppercase tracking-wide text-ink">
              Improve your score
            </span>
            {suggestions.map((s, i) => (
              <li key={i}>
                {s.message} (+{s.points} points)
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function PreviewPage() {
  const { resume } = useResume();
  const [incompleteWarning, setIncompleteWarning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pdfToast, setPdfToast] = useState(false);

  useEffect(() => {
    if (!pdfToast) return;
    const t = setTimeout(() => setPdfToast(false), 3000);
    return () => clearTimeout(t);
  }, [pdfToast]);

  const handleDownloadPdf = useCallback(() => {
    if (isResumeIncomplete(resume)) setIncompleteWarning(true);
    setPdfToast(true);
    window.print();
  }, [resume]);

  const handleCopyText = useCallback(async () => {
    if (isResumeIncomplete(resume)) setIncompleteWarning(true);
    const text = resumeToPlainText(resume);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }, [resume]);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-xl font-semibold tracking-wide text-ink">
          Preview
        </h1>
        <Link
          href="/builder"
          className="text-sm font-medium text-muted hover:text-ink"
        >
          ← Back to Builder
        </Link>
      </div>

      <div className="no-print mb-4">
        <div className="mb-4">
          <ATSCircularScore resume={resume} />
        </div>
        <div className="mb-4">
          <TemplatePicker />
        </div>
        <div className="mb-4">
          <ColorThemePicker />
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="rounded border border-ink bg-ink px-4 py-2 text-sm font-medium text-bg hover:opacity-90"
          >
            Download PDF
          </button>
          <button
            type="button"
            onClick={handleCopyText}
            className="rounded border border-muted bg-bg px-4 py-2 text-sm font-medium text-ink hover:bg-ink/5"
          >
            {copied ? "Copied" : "Copy Resume as Text"}
          </button>
          {incompleteWarning && (
            <span className="text-sm text-muted">
              Your resume may look incomplete.
            </span>
          )}
        </div>
      </div>

      {pdfToast && (
        <div
          className="no-print fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded border border-ink/20 bg-bg px-4 py-2 text-sm font-medium text-ink shadow-lg"
          role="status"
        >
          PDF export ready! Check your downloads.
        </div>
      )}

      <article className="resume-print-area resume-preview min-w-0 overflow-hidden rounded border border-ink/10 bg-bg p-10 shadow-sm">
        <ResumePreviewContent />
      </article>
    </main>
  );
}
