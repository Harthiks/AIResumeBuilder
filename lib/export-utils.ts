import type { ResumeData } from "@/app/resume-context";

export function resumeToPlainText(resume: ResumeData): string {
  const { personal, summary, education, experience, projects, skills, links } = resume;
  const lines: string[] = [];

  lines.push(personal.name?.trim() || "Your name");
  lines.push("");

  const contact: string[] = [];
  if (personal.email?.trim()) contact.push(personal.email.trim());
  if (personal.phone?.trim()) contact.push(personal.phone.trim());
  if (personal.location?.trim()) contact.push(personal.location.trim());
  if (contact.length > 0) {
    lines.push("Contact");
    contact.forEach((c) => lines.push(c));
    lines.push("");
  }

  if (summary?.trim()) {
    lines.push("Summary");
    lines.push(summary.trim());
    lines.push("");
  }

  if (education.length > 0) {
    lines.push("Education");
    education.forEach((e) => {
      if (e.school?.trim()) lines.push(e.school.trim());
      if (e.degree?.trim()) lines.push(`  ${e.degree.trim()}`);
      if (e.period?.trim()) lines.push(`  ${e.period.trim()}`);
      if (e.details?.trim()) lines.push(`  ${e.details.trim()}`);
      lines.push("");
    });
  }

  if (experience.length > 0) {
    lines.push("Experience");
    experience.forEach((e) => {
      const roleCompany = [e.role?.trim(), e.company?.trim()].filter(Boolean).join(" · ");
      if (roleCompany) lines.push(roleCompany);
      if (e.period?.trim()) lines.push(`  ${e.period.trim()}`);
      if (e.details?.trim()) lines.push(`  ${e.details.trim()}`);
      lines.push("");
    });
  }

  if (projects.length > 0) {
    lines.push("Projects");
    projects.forEach((p) => {
      if (p.name?.trim()) lines.push(p.name.trim());
      if (p.description?.trim()) lines.push(`  ${p.description.trim()}`);
      if (p.techStack?.length) lines.push(`  ${p.techStack.join(", ")}`);
      if (p.liveUrl?.trim()) lines.push(`  Live: ${p.liveUrl.trim()}`);
      if (p.githubUrl?.trim()) lines.push(`  GitHub: ${p.githubUrl.trim()}`);
      lines.push("");
    });
  }

  const skillParts: string[] = [];
  if (skills?.technical?.length) skillParts.push(...skills.technical);
  if (skills?.soft?.length) skillParts.push(...skills.soft);
  if (skills?.tools?.length) skillParts.push(...skills.tools);
  if (skillParts.length > 0) {
    lines.push("Skills");
    lines.push(skillParts.join(", "));
    lines.push("");
  }

  if (links.github?.trim() || links.linkedin?.trim()) {
    lines.push("Links");
    if (links.github?.trim()) lines.push(`GitHub: ${links.github.trim()}`);
    if (links.linkedin?.trim()) lines.push(`LinkedIn: ${links.linkedin.trim()}`);
  }

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

export function isResumeIncomplete(resume: ResumeData): boolean {
  const hasName = !!resume.personal.name?.trim();
  const hasProjectOrExperience =
    resume.projects.length > 0 || resume.experience.length > 0;
  return !hasName || !hasProjectOrExperience;
}
