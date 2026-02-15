"use client";

import Link from "next/link";
import { useRb } from "@/app/providers";

const STEP_PATHS = [
  "/rb/01-problem",
  "/rb/02-market",
  "/rb/03-architecture",
  "/rb/04-hld",
  "/rb/05-lld",
  "/rb/06-build",
  "/rb/07-test",
  "/rb/08-ship",
] as const;

type StepGatedContentProps = {
  step: number;
  children: React.ReactNode;
  nextLabel?: string;
};

export default function StepGatedContent({ step, children, nextLabel = "Next" }: StepGatedContentProps) {
  const { canProceed } = useRb();
  const canGoNext = canProceed(step);
  const nextPath = step < 8 ? STEP_PATHS[step] : "/rb/proof";

  return (
    <div className="flex flex-col gap-4">
      {children}
      <div className="mt-6 flex items-center gap-4 border-t border-muted pt-6">
        {step > 1 && (
          <Link
            href={STEP_PATHS[step - 2]}
            className="rounded border border-muted bg-bg px-4 py-2 text-sm font-medium text-ink hover:bg-ink/5"
          >
            Previous
          </Link>
        )}
        {canGoNext ? (
          <Link
            href={nextPath}
            className="rounded bg-accent px-4 py-2 text-sm font-medium text-bg hover:opacity-90"
          >
            {step < 8 ? nextLabel : "Go to Proof"}
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded border border-muted bg-bg px-4 py-2 text-sm font-medium text-muted"
          >
            {step < 8 ? nextLabel : "Go to Proof"}
          </button>
        )}
        {!canGoNext && (
          <span className="text-xs text-muted">
            Record an outcome in the build panel (It Worked / Error / Add Screenshot) to continue.
          </span>
        )}
      </div>
    </div>
  );
}

export { STEP_PATHS };
