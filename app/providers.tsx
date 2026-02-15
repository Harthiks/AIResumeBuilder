"use client";

import { createContext, useContext, useCallback, useState, useEffect, ReactNode } from "react";

const ARTIFACT_KEYS = [
  "rb_step_1_artifact",
  "rb_step_2_artifact",
  "rb_step_3_artifact",
  "rb_step_4_artifact",
  "rb_step_5_artifact",
  "rb_step_6_artifact",
  "rb_step_7_artifact",
  "rb_step_8_artifact",
] as const;

export type StepArtifacts = Record<(typeof ARTIFACT_KEYS)[number], string>;

function loadArtifacts(): StepArtifacts {
  if (typeof window === "undefined") {
    return ARTIFACT_KEYS.reduce((acc, k) => ({ ...acc, [k]: "" }), {} as StepArtifacts);
  }
  return ARTIFACT_KEYS.reduce((acc, k) => ({
    ...acc,
    [k]: localStorage.getItem(k) ?? "",
  }), {} as StepArtifacts);
}

function saveArtifact(key: (typeof ARTIFACT_KEYS)[number], value: string) {
  if (typeof window !== "undefined") localStorage.setItem(key, value);
}

type RbContextValue = {
  step: number;
  artifacts: StepArtifacts;
  setArtifact: (stepNum: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8, value: string) => void;
  hasArtifact: (stepNum: number) => boolean;
  canProceed: (stepNum: number) => boolean;
};

const RbContext = createContext<RbContextValue | null>(null);

export function useRb() {
  const ctx = useContext(RbContext);
  if (!ctx) throw new Error("useRb must be used within RbProvider");
  return ctx;
}

export function RbProvider({ children }: { children: ReactNode }) {
  const [artifacts, setArtifactsState] = useState<StepArtifacts>(loadArtifacts);

  useEffect(() => {
    setArtifactsState(loadArtifacts());
  }, []);

  const setArtifact = useCallback((stepNum: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8, value: string) => {
    const key = ARTIFACT_KEYS[stepNum - 1];
    saveArtifact(key, value);
    setArtifactsState((prev) => ({ ...prev, [key]: value }));
  }, []);

  const hasArtifact = useCallback((stepNum: number) => {
    if (stepNum < 1 || stepNum > 8) return false;
    const key = ARTIFACT_KEYS[stepNum - 1];
    return !!artifacts[key]?.trim();
  }, [artifacts]);

  const canProceed = useCallback((stepNum: number) => {
    return hasArtifact(stepNum);
  }, [hasArtifact]);

  const value: RbContextValue = {
    step: 0,
    artifacts,
    setArtifact,
    hasArtifact,
    canProceed,
  };

  return <RbContext.Provider value={value}>{children}</RbContext.Provider>;
}

export { ARTIFACT_KEYS };
