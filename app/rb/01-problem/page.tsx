"use client";

import StepGatedContent from "@/components/StepGatedContent";

export default function Step01ProblemPage() {
  return (
    <StepGatedContent step={1}>
      <p className="text-muted">Step 1 — Problem. Complete this step and record an outcome in the build panel to unlock Next.</p>
    </StepGatedContent>
  );
}
