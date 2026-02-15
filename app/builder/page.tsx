"use client";

import { useResume } from "@/app/resume-context";
import BuilderForm from "@/components/BuilderForm";
import LivePreview from "@/components/LivePreview";
import ATSScore from "@/components/ATSScore";
import ImprovementPanel from "@/components/ImprovementPanel";
import TemplatePicker from "@/components/TemplatePicker";
import ColorThemePicker from "@/components/ColorThemePicker";

export default function BuilderPage() {
  const { loadSample } = useResume();

  return (
    <main className="mx-auto max-w-7xl px-6 py-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-xl font-semibold tracking-wide text-ink">
          Builder
        </h1>
        <button
          type="button"
          onClick={loadSample}
          className="rounded border border-muted bg-bg px-4 py-2 text-sm font-medium text-ink hover:bg-ink/5"
        >
          Load Sample Data
        </button>
      </div>
      <div className="grid min-h-[calc(100vh-12rem)] grid-cols-1 gap-6 lg:grid-cols-[1fr_400px]">
        <div className="overflow-auto rounded border border-muted bg-bg p-6">
          <BuilderForm />
        </div>
        <div className="flex flex-col gap-4 overflow-auto">
          <TemplatePicker />
          <ColorThemePicker />
          <ATSScore />
          <ImprovementPanel />
          <div className="rounded border border-muted bg-bg p-6">
            <LivePreview />
          </div>
        </div>
      </div>
    </main>
  );
}
