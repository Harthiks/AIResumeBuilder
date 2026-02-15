import type { ResumeData } from "@/app/resume-context";

const ACTION_VERBS =
  /\b(built|led|designed|improved|created|developed|implemented|optimized|automated|managed|delivered|launched|established|reduced|increased|achieved|solved|coordinated|mentored|scaled)\b/i;

function skillsCount(resume: ResumeData): number {
  const s = resume.skills;
  if (!s || typeof s !== "object") return 0;
  return (s.technical?.length ?? 0) + (s.soft?.length ?? 0) + (s.tools?.length ?? 0);
}

function hasExperienceWithBullets(resume: ResumeData): boolean {
  return resume.experience.some((e) => e.details?.trim() && e.details.trim().length > 0);
}

function hasSummaryActionVerbs(summary: string): boolean {
  return summary?.trim() ? ACTION_VERBS.test(summary) : false;
}

export function computeATSScore(resume: ResumeData): number {
  let score = 0;
  if (resume.personal.name?.trim()) score += 10;
  if (resume.personal.email?.trim()) score += 10;
  if ((resume.summary?.trim() ?? "").length > 50) score += 10;
  if (hasExperienceWithBullets(resume)) score += 15;
  if (resume.education.length >= 1) score += 10;
  if (skillsCount(resume) >= 5) score += 10;
  if (resume.projects.length >= 1) score += 10;
  if (resume.personal.phone?.trim()) score += 5;
  if (resume.links.linkedin?.trim()) score += 5;
  if (resume.links.github?.trim()) score += 5;
  if (hasSummaryActionVerbs(resume.summary ?? "")) score += 10;
  return Math.min(100, score);
}

export type ImprovementSuggestion = { message: string; points: number };

export function getImprovementSuggestions(resume: ResumeData): ImprovementSuggestion[] {
  const list: ImprovementSuggestion[] = [];
  if (!resume.personal.name?.trim()) list.push({ message: "Add your name", points: 10 });
  if (!resume.personal.email?.trim()) list.push({ message: "Add your email", points: 10 });
  if ((resume.summary?.trim() ?? "").length <= 50)
    list.push({ message: "Add a professional summary (50+ characters)", points: 10 });
  if (!hasExperienceWithBullets(resume))
    list.push({ message: "Add at least one experience entry with bullets", points: 15 });
  if (resume.education.length < 1)
    list.push({ message: "Add at least one education entry", points: 10 });
  if (skillsCount(resume) < 5)
    list.push({ message: "Add at least 5 skills", points: 10 });
  if (resume.projects.length < 1)
    list.push({ message: "Add at least one project", points: 10 });
  if (!resume.personal.phone?.trim()) list.push({ message: "Add your phone number", points: 5 });
  if (!resume.links.linkedin?.trim()) list.push({ message: "Add your LinkedIn URL", points: 5 });
  if (!resume.links.github?.trim()) list.push({ message: "Add your GitHub URL", points: 5 });
  if (!hasSummaryActionVerbs(resume.summary ?? ""))
    list.push({ message: "Use action verbs in your summary (e.g. built, led, designed)", points: 10 });
  return list;
}

export function getATSScoreBand(score: number): "red" | "amber" | "green" {
  if (score <= 40) return "red";
  if (score <= 70) return "amber";
  return "green";
}

export function getATSScoreLabel(score: number): string {
  if (score <= 40) return "Needs Work";
  if (score <= 70) return "Getting There";
  return "Strong Resume";
}
