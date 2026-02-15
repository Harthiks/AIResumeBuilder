"use client";

import ResumePreviewContent from "@/components/ResumePreviewContent";

export default function LivePreview() {
  return (
    <div className="rounded border border-muted bg-bg p-4">
      <h3 className="font-heading mb-4 text-xs font-medium tracking-wide text-muted">
        Live preview
      </h3>
      <ResumePreviewContent />
    </div>
  );
}
