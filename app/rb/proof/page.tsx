"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { useRb } from "@/app/providers";
import { ARTIFACT_KEYS } from "@/app/providers";

const STEP_NAMES: Record<number, string> = {
  1: "01 — Problem",
  2: "02 — Market",
  3: "03 — Architecture",
  4: "04 — HLD",
  5: "05 — LLD",
  6: "06 — Build",
  7: "07 — Test",
  8: "08 — Ship",
};

export default function ProofPage() {
  const { artifacts, hasArtifact } = useRb();
  const [lovableLink, setLovableLink] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [deployLink, setDeployLink] = useState("");

  const buildSubmission = useCallback(() => {
    const lines: string[] = [
      "AI Resume Builder — Build Track — Final Submission",
      "Project 3 — KodNest Premium Build System",
      "",
      "--- Step status ---",
    ];
    for (let s = 1; s <= 8; s++) {
      const done = hasArtifact(s);
      lines.push(`Step ${s} ${STEP_NAMES[s]}: ${done ? "Done" : "Pending"}`);
      if (done) {
        const key = ARTIFACT_KEYS[s - 1];
        lines.push(`  Artifact: ${artifacts[key]}`);
      }
    }
    lines.push("");
    lines.push("--- Links ---");
    lines.push(`Lovable: ${lovableLink || "(not set)"}`);
    lines.push(`GitHub: ${githubLink || "(not set)"}`);
    lines.push(`Deploy: ${deployLink || "(not set)"}`);
    return lines.join("\n");
  }, [artifacts, hasArtifact, lovableLink, githubLink, deployLink]);

  const handleCopyFinal = useCallback(() => {
    navigator.clipboard.writeText(buildSubmission());
  }, [buildSubmission]);

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="font-heading mb-6 text-xl font-semibold tracking-wide text-ink">Proof &amp; submission</h1>

      <section className="mb-6">
        <h2 className="font-heading mb-4 text-sm font-medium tracking-wide text-ink">8-step status</h2>
        <ul className="flex flex-col gap-2 rounded border border-muted bg-bg p-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
            <li key={s} className="flex items-center justify-between text-sm">
              <span className="text-ink">
                Step {s} — {STEP_NAMES[s]}
              </span>
              <span className={hasArtifact(s) ? "text-accent" : "text-muted"}>
                {hasArtifact(s) ? "Done" : "Pending"}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="font-heading mb-4 text-sm font-medium tracking-wide text-ink">Links</h2>
        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-2 block text-xs text-muted">Lovable link</label>
            <input
              type="url"
              placeholder="https://..."
              className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
              value={lovableLink}
              onChange={(e) => setLovableLink(e.target.value)}
            />
          </div>
          <div>
            <label className="mb-2 block text-xs text-muted">GitHub link</label>
            <input
              type="url"
              placeholder="https://github.com/..."
              className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
              value={githubLink}
              onChange={(e) => setGithubLink(e.target.value)}
            />
          </div>
          <div>
            <label className="mb-2 block text-xs text-muted">Deploy link</label>
            <input
              type="url"
              placeholder="https://..."
              className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
              value={deployLink}
              onChange={(e) => setDeployLink(e.target.value)}
            />
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={handleCopyFinal}
          className="rounded bg-accent px-4 py-2 text-sm font-medium text-bg hover:opacity-90"
        >
          Copy Final Submission
        </button>
        <Link
          href="/rb/08-ship"
          className="rounded border border-muted bg-bg px-4 py-2 text-sm font-medium text-ink hover:bg-ink/5"
        >
          ← Back to Step 8
        </Link>
      </div>
    </div>
  );
}
