"use client";

const STEP_HEADERS: Record<number, string> = {
  1: "01 — Problem",
  2: "02 — Market",
  3: "03 — Architecture",
  4: "04 — HLD",
  5: "05 — LLD",
  6: "06 — Build",
  7: "07 — Test",
  8: "08 — Ship",
};

type ContextHeaderProps = {
  step: number;
  title?: string;
};

export default function ContextHeader({ step, title }: ContextHeaderProps) {
  const header = title ?? (step >= 1 && step <= 8 ? STEP_HEADERS[step] : "Build Track");
  return (
    <div className="border-b border-muted bg-bg px-4 py-2">
      <h1 className="font-heading text-lg font-semibold tracking-wide text-ink">{header}</h1>
    </div>
  );
}
