"use client";

import StepGatedContent from "@/components/StepGatedContent";

export default function Step07TestPage() {
  return (
    <StepGatedContent step={7}>
      <p className="text-muted">Step 7 — Test. Complete this step and record an outcome in the build panel to unlock Next.</p>
    </StepGatedContent>
  );
}
