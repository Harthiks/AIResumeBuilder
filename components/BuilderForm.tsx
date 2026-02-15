"use client";

import { useState, useCallback } from "react";
import { useResume } from "@/app/resume-context";
import type { EducationEntry, ExperienceEntry, ProjectEntry } from "@/app/resume-context";
import BulletGuidance from "@/components/BulletGuidance";
import TagInput from "@/components/TagInput";

const SUGGESTED_SKILLS = {
  technical: ["TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"],
  soft: ["Team Leadership", "Problem Solving"],
  tools: ["Git", "Docker", "AWS"],
};

export default function BuilderForm() {
  const { resume, setResume, addEducation, removeEducation, addExperience, removeExperience, addProject, removeProject } =
    useResume();
  const { personal, summary, education, experience, projects, skills, links } = resume;
  const [skillsOpen, setSkillsOpen] = useState<Record<string, boolean>>({ technical: true, soft: true, tools: true });
  const [projectOpen, setProjectOpen] = useState<Record<string, boolean>>({});
  const [suggestLoading, setSuggestLoading] = useState(false);

  const setSkillsCategory = useCallback(
    (category: keyof typeof skills, value: string[]) => {
      setResume((prev) => ({
        ...prev,
        skills: { ...prev.skills, [category]: value },
      }));
    },
    [setResume]
  );

  const suggestSkills = useCallback(() => {
    setSuggestLoading(true);
    setTimeout(() => {
      setResume((prev) => ({
        ...prev,
        skills: {
          technical: Array.from(new Set([...prev.skills.technical, ...SUGGESTED_SKILLS.technical])),
          soft: Array.from(new Set([...prev.skills.soft, ...SUGGESTED_SKILLS.soft])),
          tools: Array.from(new Set([...prev.skills.tools, ...SUGGESTED_SKILLS.tools])),
        },
      }));
      setSuggestLoading(false);
    }, 1000);
  }, [setResume]);

  const toggleProject = useCallback((id: string) => {
    setProjectOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const updatePersonal = (key: keyof typeof personal, value: string) => {
    setResume((prev) => ({
      ...prev,
      personal: { ...prev.personal, [key]: value },
    }));
  };

  const updateEducation = (id: string, updates: Partial<EducationEntry>) => {
    setResume((prev) => ({
      ...prev,
      education: prev.education.map((e) => (e.id === id ? { ...e, ...updates } : e)),
    }));
  };

  const updateExperience = (id: string, updates: Partial<ExperienceEntry>) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((e) => (e.id === id ? { ...e, ...updates } : e)),
    }));
  };

  const updateProject = (id: string, updates: Partial<ProjectEntry>) => {
    setResume((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Personal Info */}
      <section>
        <h2 className="font-heading mb-4 text-sm font-medium tracking-wide text-ink">
          Personal Info
        </h2>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Full name"
            className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
            value={personal.name}
            onChange={(e) => updatePersonal("name", e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
            value={personal.email}
            onChange={(e) => updatePersonal("email", e.target.value)}
          />
          <input
            type="tel"
            placeholder="Phone"
            className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
            value={personal.phone}
            onChange={(e) => updatePersonal("phone", e.target.value)}
          />
          <input
            type="text"
            placeholder="Location"
            className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
            value={personal.location}
            onChange={(e) => updatePersonal("location", e.target.value)}
          />
        </div>
      </section>

      {/* Summary */}
      <section>
        <h2 className="font-heading mb-4 text-sm font-medium tracking-wide text-ink">
          Summary
        </h2>
        <textarea
          placeholder="Professional summary"
          rows={4}
          className="w-full resize-y rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
          value={summary}
          onChange={(e) => setResume((prev) => ({ ...prev, summary: e.target.value }))}
        />
      </section>

      {/* Education */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-sm font-medium tracking-wide text-ink">
            Education
          </h2>
          <button
            type="button"
            onClick={addEducation}
            className="text-sm font-medium text-accent hover:opacity-80"
          >
            + Add
          </button>
        </div>
        <div className="flex flex-col gap-4">
          {education.map((e) => (
            <div key={e.id} className="flex flex-col gap-2 rounded border border-muted p-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => removeEducation(e.id)}
                  className="text-xs text-muted hover:text-ink"
                >
                  Remove
                </button>
              </div>
              <input
                type="text"
                placeholder="School"
                className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
                value={e.school}
                onChange={(ev) => updateEducation(e.id, { school: ev.target.value })}
              />
              <input
                type="text"
                placeholder="Degree"
                className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
                value={e.degree}
                onChange={(ev) => updateEducation(e.id, { degree: ev.target.value })}
              />
              <input
                type="text"
                placeholder="Period"
                className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
                value={e.period}
                onChange={(ev) => updateEducation(e.id, { period: ev.target.value })}
              />
              <textarea
                placeholder="Details"
                rows={2}
                className="w-full resize-y rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
                value={e.details ?? ""}
                onChange={(ev) => updateEducation(e.id, { details: ev.target.value })}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-sm font-medium tracking-wide text-ink">
            Experience
          </h2>
          <button
            type="button"
            onClick={addExperience}
            className="text-sm font-medium text-accent hover:opacity-80"
          >
            + Add
          </button>
        </div>
        <div className="flex flex-col gap-4">
          {experience.map((e) => (
            <div key={e.id} className="flex flex-col gap-2 rounded border border-muted p-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => removeExperience(e.id)}
                  className="text-xs text-muted hover:text-ink"
                >
                  Remove
                </button>
              </div>
              <input
                type="text"
                placeholder="Role"
                className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
                value={e.role}
                onChange={(ev) => updateExperience(e.id, { role: ev.target.value })}
              />
              <input
                type="text"
                placeholder="Company"
                className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
                value={e.company}
                onChange={(ev) => updateExperience(e.id, { company: ev.target.value })}
              />
              <input
                type="text"
                placeholder="Period"
                className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
                value={e.period}
                onChange={(ev) => updateExperience(e.id, { period: ev.target.value })}
              />
              <textarea
                placeholder="Details (one bullet per line)"
                rows={3}
                className="w-full resize-y rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
                value={e.details ?? ""}
                onChange={(ev) => updateExperience(e.id, { details: ev.target.value })}
              />
              <BulletGuidance detailsText={e.details ?? ""} />
            </div>
          ))}
        </div>
      </section>

      {/* Projects — accordion */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-sm font-medium tracking-wide text-ink">
            Projects
          </h2>
          <button
            type="button"
            onClick={addProject}
            className="text-sm font-medium text-accent hover:opacity-80"
          >
            Add Project
          </button>
        </div>
        <div className="flex flex-col gap-2">
          {projects.map((p) => {
            const isOpen = projectOpen[p.id] !== false;
            return (
              <div key={p.id} className="rounded border border-muted overflow-hidden">
                <button
                  type="button"
                  className="flex w-full items-center justify-between bg-bg px-4 py-2 text-left text-sm font-medium text-ink hover:bg-ink/5"
                  onClick={() => toggleProject(p.id)}
                >
                  <span className="truncate">{p.name || "Untitled Project"}</span>
                  <span className="text-muted">{isOpen ? "▼" : "▶"}</span>
                </button>
                {isOpen && (
                  <div className="flex flex-col gap-2 border-t border-muted p-4">
                    <input
                      type="text"
                      placeholder="Project Title"
                      className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
                      value={p.name}
                      onChange={(ev) => updateProject(p.id, { name: ev.target.value })}
                    />
                    <div>
                      <label className="mb-1 block text-xs text-muted">Description (max 200)</label>
                      <textarea
                        placeholder="Brief description"
                        rows={2}
                        maxLength={200}
                        className="w-full resize-y rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
                        value={p.description ?? ""}
                        onChange={(ev) => updateProject(p.id, { description: ev.target.value })}
                      />
                      <span className="text-xs text-muted">{(p.description ?? "").length}/200</span>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-muted">Tech Stack</label>
                      <TagInput
                        tags={p.techStack ?? []}
                        onChange={(tags) => updateProject(p.id, { techStack: tags })}
                        placeholder="e.g. React, Node"
                      />
                    </div>
                    <input
                      type="url"
                      placeholder="Live URL (optional)"
                      className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
                      value={p.liveUrl ?? ""}
                      onChange={(ev) => updateProject(p.id, { liveUrl: ev.target.value })}
                    />
                    <input
                      type="url"
                      placeholder="GitHub URL (optional)"
                      className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
                      value={p.githubUrl ?? ""}
                      onChange={(ev) => updateProject(p.id, { githubUrl: ev.target.value })}
                    />
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeProject(p.id)}
                        className="text-xs text-muted hover:text-ink"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Skills — accordion */}
      <section>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-heading text-sm font-medium tracking-wide text-ink">
            Skills
          </h2>
          <button
            type="button"
            onClick={suggestSkills}
            disabled={suggestLoading}
            className="text-sm font-medium text-accent hover:opacity-80 disabled:opacity-50"
          >
            {suggestLoading ? "Adding…" : "✨ Suggest Skills"}
          </button>
        </div>
        <div className="flex flex-col gap-2">
          {(["technical", "soft", "tools"] as const).map((cat) => {
            const label =
              cat === "technical"
                ? "Technical Skills"
                : cat === "soft"
                  ? "Soft Skills"
                  : "Tools & Technologies";
            const count = skills[cat]?.length ?? 0;
            const isOpen = skillsOpen[cat] !== false;
            return (
              <div key={cat} className="rounded border border-muted overflow-hidden">
                <button
                  type="button"
                  className="flex w-full items-center justify-between bg-bg px-4 py-2 text-left text-sm font-medium text-ink hover:bg-ink/5"
                  onClick={() => setSkillsOpen((prev) => ({ ...prev, [cat]: !prev[cat] }))}
                >
                  <span>{label} ({count})</span>
                  <span className="text-muted">{isOpen ? "▼" : "▶"}</span>
                </button>
                {isOpen && (
                  <div className="border-t border-muted p-4">
                    <TagInput
                      tags={skills[cat] ?? []}
                      onChange={(tags) => setSkillsCategory(cat, tags)}
                      placeholder="Type skill and press Enter"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Links */}
      <section>
        <h2 className="font-heading mb-4 text-sm font-medium tracking-wide text-ink">
          Links
        </h2>
        <div className="flex flex-col gap-2">
          <input
            type="url"
            placeholder="GitHub URL"
            className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
            value={links.github}
            onChange={(e) =>
              setResume((prev) => ({ ...prev, links: { ...prev.links, github: e.target.value } }))
            }
          />
          <input
            type="url"
            placeholder="LinkedIn URL"
            className="w-full rounded border border-muted bg-bg px-4 py-2 text-ink placeholder-muted"
            value={links.linkedin}
            onChange={(e) =>
              setResume((prev) => ({ ...prev, links: { ...prev.links, linkedin: e.target.value } }))
            }
          />
        </div>
      </section>
    </div>
  );
}
