"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";

const STORAGE_KEY = "resumeBuilderData";

function loadStored(): ResumeData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as unknown;
    if (!data || typeof data !== "object") return null;
    return mergeResume(initialResume, data as Record<string, unknown>);
  } catch {
    return null;
  }
}

function normalizeEducation(e: Record<string, unknown>, fallbackId: () => string): ResumeData["education"][0] {
  return {
    id: (e.id as string) || fallbackId(),
    school: String(e.school ?? ""),
    degree: String(e.degree ?? ""),
    period: String(e.period ?? ""),
    details: e.details != null ? String(e.details) : undefined,
  };
}

function normalizeExperience(e: Record<string, unknown>, fallbackId: () => string): ResumeData["experience"][0] {
  return {
    id: (e.id as string) || fallbackId(),
    role: String(e.role ?? ""),
    company: String(e.company ?? ""),
    period: String(e.period ?? ""),
    details: e.details != null ? String(e.details) : undefined,
  };
}

export type SkillsData = {
  technical: string[];
  soft: string[];
  tools: string[];
};

function normalizeProject(e: Record<string, unknown>, fallbackId: () => string): ResumeData["projects"][0] {
  const techStack = Array.isArray(e.techStack) ? (e.techStack as unknown[]).map((s) => String(s)).filter(Boolean) : [];
  return {
    id: (e.id as string) || fallbackId(),
    name: String(e.name ?? ""),
    description: e.description != null ? String(e.description) : undefined,
    techStack,
    liveUrl: e.liveUrl != null ? String(e.liveUrl) : undefined,
    githubUrl: e.githubUrl != null ? String(e.githubUrl) : (e.link != null ? String(e.link) : undefined),
  };
}

function normalizeSkills(partial: Record<string, unknown>): SkillsData {
  const def: SkillsData = { technical: [], soft: [], tools: [] };
  if (typeof partial.skills === "string" && partial.skills.trim()) {
    def.technical = partial.skills.split(",").map((s) => s.trim()).filter(Boolean);
    return def;
  }
  if (partial.skills && typeof partial.skills === "object") {
    const s = partial.skills as Record<string, unknown>;
    return {
      technical: Array.isArray(s.technical) ? (s.technical as unknown[]).map(String).filter(Boolean) : def.technical,
      soft: Array.isArray(s.soft) ? (s.soft as unknown[]).map(String).filter(Boolean) : def.soft,
      tools: Array.isArray(s.tools) ? (s.tools as unknown[]).map(String).filter(Boolean) : def.tools,
    };
  }
  return def;
}

function mergeResume(base: ResumeData, partial: Record<string, unknown>): ResumeData {
  const id = () => Math.random().toString(36).slice(2, 11);
  const edu = Array.isArray(partial.education)
    ? (partial.education as Record<string, unknown>[]).map((e) => normalizeEducation(e, id))
    : base.education;
  const exp = Array.isArray(partial.experience)
    ? (partial.experience as Record<string, unknown>[]).map((e) => normalizeExperience(e, id))
    : base.experience;
  const proj = Array.isArray(partial.projects)
    ? (partial.projects as Record<string, unknown>[]).map((e) => normalizeProject(e, id))
    : base.projects;
  const linksPartial = partial.links && typeof partial.links === "object" ? (partial.links as Record<string, unknown>) : {};
  const skills = normalizeSkills(partial);
  return {
    personal: { ...base.personal, ...(partial.personal && typeof partial.personal === "object" ? (partial.personal as Record<string, string>) : {}) },
    summary: typeof partial.summary === "string" ? partial.summary : base.summary,
    education: edu,
    experience: exp,
    projects: proj,
    skills: skills.technical.length || skills.soft.length || skills.tools.length ? skills : base.skills,
    links: { github: "", linkedin: "", ...linksPartial },
  };
}

export type EducationEntry = {
  id: string;
  school: string;
  degree: string;
  period: string;
  details?: string;
};

export type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  period: string;
  details?: string;
};

export type ProjectEntry = {
  id: string;
  name: string;
  description?: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
};

export type ResumeData = {
  personal: {
    name: string;
    email: string;
    phone: string;
    location: string;
  };
  summary: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: SkillsData;
  links: {
    github: string;
    linkedin: string;
  };
};

const initialSkills: SkillsData = { technical: [], soft: [], tools: [] };

const initialResume: ResumeData = {
  personal: { name: "", email: "", phone: "", location: "" },
  summary: "",
  education: [],
  experience: [],
  projects: [],
  skills: initialSkills,
  links: { github: "", linkedin: "" },
};

const sampleResume: ResumeData = {
  personal: {
    name: "Jordan Chen",
    email: "jordan.chen@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
  },
  summary:
    "Product-minded engineer with 6+ years building scalable web applications. Focus on clean architecture, performance, and inclusive design.",
  education: [
    {
      id: "ed-1",
      school: "Stanford University",
      degree: "B.S. Computer Science",
      period: "2014 – 2018",
      details: "Relevant coursework: Algorithms, Distributed Systems.",
    },
  ],
  experience: [
    {
      id: "exp-1",
      role: "Senior Software Engineer",
      company: "Tech Co.",
      period: "2020 – Present",
      details: "Lead frontend architecture. Shipped design system used by 20+ teams.",
    },
    {
      id: "exp-2",
      role: "Software Engineer",
      company: "Startup Inc.",
      period: "2018 – 2020",
      details: "Full-stack development. Built real-time collaboration features.",
    },
  ],
  projects: [
    {
      id: "proj-1",
      name: "Open Source CLI",
      description: "Developer tool with 10k+ weekly downloads.",
      techStack: ["TypeScript", "Node.js"],
      liveUrl: "",
      githubUrl: "https://github.com/example/cli",
    },
  ],
  skills: {
    technical: ["TypeScript", "React", "Node.js", "PostgreSQL", "System Design"],
    soft: [],
    tools: ["AWS"],
  },
  links: {
    github: "https://github.com/jordanchen",
    linkedin: "https://linkedin.com/in/jordanchen",
  },
};

type ResumeContextValue = {
  resume: ResumeData;
  setResume: (data: ResumeData | ((prev: ResumeData) => ResumeData)) => void;
  loadSample: () => void;
  addEducation: () => void;
  removeEducation: (id: string) => void;
  addExperience: () => void;
  removeExperience: (id: string) => void;
  addProject: () => void;
  removeProject: (id: string) => void;
};

const ResumeContext = createContext<ResumeContextValue | null>(null);

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error("useResume must be used within ResumeProvider");
  return ctx;
}

function generateId() {
  return Math.random().toString(36).slice(2, 11);
}

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resume, setResumeState] = useState<ResumeData>(initialResume);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    const stored = loadStored();
    if (stored) setResumeState(stored);
    setHasLoaded(true);
  }, []);

  useEffect(() => {
    if (!hasLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
    } catch {
      // ignore quota / private mode
    }
  }, [resume, hasLoaded]);

  const setResume = useCallback((arg: ResumeData | ((prev: ResumeData) => ResumeData)) => {
    setResumeState(typeof arg === "function" ? arg : () => arg);
  }, []);

  const loadSample = useCallback(() => {
    setResumeState(JSON.parse(JSON.stringify(sampleResume)));
  }, []);

  const addEducation = useCallback(() => {
    setResumeState((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        { id: generateId(), school: "", degree: "", period: "", details: "" },
      ],
    }));
  }, []);

  const removeEducation = useCallback((id: string) => {
    setResumeState((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  }, []);

  const addExperience = useCallback(() => {
    setResumeState((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        { id: generateId(), role: "", company: "", period: "", details: "" },
      ],
    }));
  }, []);

  const removeExperience = useCallback((id: string) => {
    setResumeState((prev) => ({
      ...prev,
      experience: prev.experience.filter((e) => e.id !== id),
    }));
  }, []);

  const addProject = useCallback(() => {
    setResumeState((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        { id: generateId(), name: "", description: "", techStack: [], liveUrl: "", githubUrl: "" },
      ],
    }));
  }, []);

  const removeProject = useCallback((id: string) => {
    setResumeState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  }, []);

  const value: ResumeContextValue = {
    resume,
    setResume,
    loadSample,
    addEducation,
    removeEducation,
    addExperience,
    removeExperience,
    addProject,
    removeProject,
  };

  return (
    <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
  );
}
