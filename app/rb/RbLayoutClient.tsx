"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import TopBar from "@/components/TopBar";
import ContextHeader from "@/components/ContextHeader";
import BuildPanel from "@/components/BuildPanel";
import ProofFooter from "@/components/ProofFooter";
import { useRb } from "@/app/providers";

const PATH_STEP: Record<string, number> = {
  "/rb/01-problem": 1,
  "/rb/02-market": 2,
  "/rb/03-architecture": 3,
  "/rb/04-hld": 4,
  "/rb/05-lld": 5,
  "/rb/06-build": 6,
  "/rb/07-test": 7,
  "/rb/08-ship": 8,
};

const STEP_PATHS: Record<number, string> = {
  1: "/rb/01-problem",
  2: "/rb/02-market",
  3: "/rb/03-architecture",
  4: "/rb/04-hld",
  5: "/rb/05-lld",
  6: "/rb/06-build",
  7: "/rb/07-test",
  8: "/rb/08-ship",
};

type RbLayoutClientProps = {
  children: React.ReactNode;
  copyContent?: string;
  stepTitle?: string;
};

export default function RbLayoutClient({ children, copyContent, stepTitle }: RbLayoutClientProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { hasArtifact } = useRb();
  const step = PATH_STEP[pathname ?? ""] ?? 0;
  const isProof = pathname === "/rb/proof";

  // No skipping steps: redirect to first incomplete step
  useEffect(() => {
    if (isProof || step < 2) return;
    for (let s = 1; s < step; s++) {
      if (!hasArtifact(s)) {
        router.replace(STEP_PATHS[s]);
        return;
      }
    }
  }, [step, isProof, hasArtifact, router]);

  if (isProof) {
    return (
      <div className="flex h-screen flex-col">
        <TopBar step={0} isProof />
        <div className="flex-1 overflow-auto">{children}</div>
        <ProofFooter />
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col">
      <TopBar step={step} />
      <ContextHeader step={step} title={stepTitle} />
      <div className="flex flex-1 min-h-0">
        <main className="w-[70%] flex-1 overflow-auto p-6">{children}</main>
        <div className="w-[30%] min-w-[280px] overflow-auto">
          <BuildPanel step={step} copyContent={copyContent} />
        </div>
      </div>
      <ProofFooter />
    </div>
  );
}
