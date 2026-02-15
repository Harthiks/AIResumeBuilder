"use client";

import Link from "next/link";

const STEP_LABELS: Record<number, string> = {
  1: "Problem",
  2: "Market",
  3: "Architecture",
  4: "HLD",
  5: "LLD",
  6: "Build",
  7: "Test",
  8: "Ship",
};

type TopBarProps = {
  step: number;
  status?: "idle" | "building" | "done" | "error";
  isProof?: boolean;
};

export default function TopBar({ step, status = "idle", isProof }: TopBarProps) {
  const statusLabel = status === "idle" ? "In progress" : status === "building" ? "Building" : status === "done" ? "Done" : "Error";
  const isDone = status === "done";
  const isError = status === "error";

  return (
    <header className="sticky top-0 z-50 flex h-12 items-center justify-between border-b border-muted bg-bg px-4">
      <div className="flex items-center gap-4">
        <Link href="/rb/01-problem" className="font-semibold text-accent hover:opacity-80">
          AI Resume Builder
        </Link>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 text-sm text-ink">
        {isProof ? "Project 3 — Proof" : `Project 3 — Step ${step} of 8${step >= 1 && step <= 8 ? ` · ${STEP_LABELS[step]}` : ""}`}
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`rounded px-2 py-0.5 text-xs font-medium ${
            isDone ? "bg-accent text-bg" : isError ? "bg-ink text-bg" : "bg-ink/10 text-ink"
          }`}
        >
          {statusLabel}
        </span>
      </div>
    </header>
  );
}
