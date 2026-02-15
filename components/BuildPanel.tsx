"use client";

import { useState, useCallback } from "react";
import { useRb } from "@/app/providers";

type BuildPanelProps = {
  step: number;
  copyContent?: string;
  onArtifactRecord?: (value: string) => void;
};

export default function BuildPanel({ step, copyContent = "", onArtifactRecord }: BuildPanelProps) {
  const { setArtifact, hasArtifact } = useRb();
  const [feedback, setFeedback] = useState<"worked" | "error" | "screenshot" | null>(null);
  const [screenshotUrl, setScreenshotUrl] = useState("");
  const [textareaVal, setTextareaVal] = useState(copyContent);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(textareaVal || copyContent);
  }, [textareaVal, copyContent]);

  const handleWorked = useCallback(() => {
    setFeedback("worked");
    const artifact = `lovable_worked_step_${step}`;
    setArtifact(step as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8, artifact);
    onArtifactRecord?.(artifact);
  }, [step, setArtifact, onArtifactRecord]);

  const handleError = useCallback(() => {
    setFeedback("error");
    const artifact = `lovable_error_step_${step}`;
    setArtifact(step as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8, artifact);
    onArtifactRecord?.(artifact);
  }, [step, setArtifact, onArtifactRecord]);

  const handleScreenshot = useCallback(() => {
    setFeedback("screenshot");
    const artifact = screenshotUrl.trim() || `screenshot_step_${step}`;
    setArtifact(step as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8, artifact);
    onArtifactRecord?.(artifact);
  }, [step, screenshotUrl, setArtifact, onArtifactRecord]);

  const hasStepArtifact = step >= 1 && step <= 8 && hasArtifact(step);

  return (
    <aside className="flex h-full flex-col border-l border-muted bg-bg p-4">
      <h3 className="font-heading mb-2 text-sm font-medium tracking-wide text-ink">Build panel</h3>
      <label className="mb-1 block text-xs text-muted">Copy this into Lovable</label>
      <textarea
        className="mb-2 min-h-[120px] w-full resize-y rounded border border-muted bg-bg p-2 text-sm text-ink placeholder-muted"
        placeholder="Paste or type prompt for Lovable..."
        value={textareaVal}
        onChange={(e) => setTextareaVal(e.target.value)}
      />
      <div className="mb-4 flex gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="rounded border border-muted bg-ink px-3 py-1.5 text-sm font-medium text-bg hover:opacity-90"
        >
          Copy
        </button>
        <a
          href="https://lovable.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded border border-muted bg-ink px-3 py-1.5 text-sm font-medium text-bg hover:opacity-90"
        >
          Build in Lovable
        </a>
      </div>
      <div className="mb-2 text-xs text-muted">Record outcome</div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleWorked}
          className={`rounded border px-3 py-1.5 text-sm font-medium ${
            feedback === "worked" ? "border-accent bg-accent text-bg" : "border-muted bg-bg text-ink hover:bg-ink/5"
          }`}
        >
          It Worked
        </button>
        <button
          type="button"
          onClick={handleError}
          className={`rounded border px-3 py-1.5 text-sm font-medium ${
            feedback === "error" ? "border-ink bg-ink text-bg" : "border-muted bg-bg text-ink hover:bg-ink/5"
          }`}
        >
          Error
        </button>
        <button
          type="button"
          onClick={handleScreenshot}
          className={`rounded border px-3 py-1.5 text-sm font-medium ${
            feedback === "screenshot" ? "border-ink bg-ink text-bg" : "border-muted bg-bg text-ink hover:bg-ink/5"
          }`}
        >
          Add Screenshot
        </button>
      </div>
      {feedback === "screenshot" && (
        <input
          type="url"
          placeholder="Screenshot URL"
          className="mt-2 w-full rounded border border-muted bg-bg p-2 text-sm text-ink"
          value={screenshotUrl}
          onChange={(e) => setScreenshotUrl(e.target.value)}
          onBlur={handleScreenshot}
        />
      )}
      {hasStepArtifact && (
        <p className="mt-2 text-xs text-accent">Artifact recorded for this step.</p>
      )}
    </aside>
  );
}
