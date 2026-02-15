"use client";

import { useResume } from "@/app/resume-context";
import { useTemplate } from "@/app/template-context";

export default function ResumePreviewContent() {
  const { resume } = useResume();
  const { template, themeHsl } = useTemplate();
  const { personal, summary, education, experience, projects, skills, links } = resume;

  const accentStyle = { "--resume-accent": themeHsl } as React.CSSProperties;
  const sidebarStyle = { backgroundColor: themeHsl, color: "#fff" };

  const sectionHeadingClass =
    template === "Minimal"
      ? "font-sans text-xs font-semibold uppercase tracking-widest text-ink/80"
      : "font-heading text-xs font-semibold uppercase tracking-widest text-ink/70";

  const nameClass =
    template === "Minimal"
      ? "font-sans text-lg font-semibold text-ink"
      : "font-heading text-lg font-semibold tracking-wide text-ink";

  if (template === "Modern") {
    return (
      <article
        className="resume-theme flex flex-col gap-0 text-ink"
        data-template="Modern"
        style={accentStyle}
      >
        <div className="flex min-h-0 flex-1">
          <aside
            className="w-[36%] shrink-0 p-4 text-white"
            style={sidebarStyle}
          >
            <h1 className="font-heading text-base font-semibold tracking-wide">
              {personal.name || "Your name"}
            </h1>
            <div className="mt-2 space-y-1 text-xs opacity-95">
              {personal.email && <div>{personal.email}</div>}
              {personal.phone && <div>{personal.phone}</div>}
              {personal.location && <div>{personal.location}</div>}
            </div>
            {(skills.technical?.length || skills.soft?.length || skills.tools?.length) ? (
              <div className="mt-4">
                <h2 className="text-xs font-semibold uppercase tracking-wider opacity-90">
                  Skills
                </h2>
                <div className="mt-2 flex flex-wrap gap-1">
                  {skills.technical?.map((s, i) => (
                    <span key={`t-${i}`} className="rounded bg-white/20 px-1.5 py-0.5 text-xs">
                      {s}
                    </span>
                  ))}
                  {skills.soft?.map((s, i) => (
                    <span key={`s-${i}`} className="rounded bg-white/20 px-1.5 py-0.5 text-xs">
                      {s}
                    </span>
                  ))}
                  {skills.tools?.map((s, i) => (
                    <span key={`w-${i}`} className="rounded bg-white/20 px-1.5 py-0.5 text-xs">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
          <div className="flex-1 p-4">
            {summary && (
              <section className="mb-4">
                <h2 className={sectionHeadingClass}>Summary</h2>
                <p className="mt-1 text-sm leading-relaxed text-ink">{summary}</p>
              </section>
            )}
            {education.length > 0 && (
              <section className="mb-4">
                <h2 className={sectionHeadingClass}>Education</h2>
                <ul className="mt-2 flex flex-col gap-2">
                  {education.map((e) => (
                    <li key={e.id}>
                      <span className="font-medium">{e.school || "School"}</span>
                      {e.degree && <span className="text-muted"> · {e.degree}</span>}
                      {e.period && <span className="block text-xs text-muted">{e.period}</span>}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {experience.length > 0 && (
              <section className="mb-4">
                <h2 className={sectionHeadingClass}>Experience</h2>
                <ul className="mt-2 flex flex-col gap-2">
                  {experience.map((e) => (
                    <li key={e.id}>
                      <span className="font-medium">{e.role || "Role"}</span>
                      {e.company && <span className="text-muted"> · {e.company}</span>}
                      {e.period && <span className="block text-xs text-muted">{e.period}</span>}
                      {e.details?.trim() && (
                        <p className="mt-0.5 text-xs text-muted">{e.details}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {projects.length > 0 && (
              <section className="mb-4">
                <h2 className={sectionHeadingClass}>Projects</h2>
                <div className="mt-2 flex flex-col gap-2">
                  {projects.map((p) => (
                    <div key={p.id}>
                      <span className="font-medium">{p.name || "Project"}</span>
                      {p.description?.trim() && (
                        <p className="mt-0.5 text-xs text-muted">{p.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
            {(links.github?.trim() || links.linkedin?.trim()) && (
              <section>
                <h2 className={sectionHeadingClass}>Links</h2>
                <div className="mt-1 flex gap-4 text-xs text-muted">
                  {links.github?.trim() && <span>GitHub</span>}
                  {links.linkedin?.trim() && <span>LinkedIn</span>}
                </div>
              </section>
            )}
          </div>
        </div>
      </article>
    );
  }

  const hasHr = template === "Classic";
  const sectionBorderStyle = hasHr ? { borderColor: themeHsl } : undefined;
  const sectionClass = template === "Minimal" ? "pb-6" : hasHr ? "border-b pb-4" : "pb-4";

  return (
    <article
      className={`resume-theme flex flex-col text-ink ${template === "Minimal" ? "gap-6 font-sans" : "gap-4"}`}
      data-template={template}
      style={accentStyle}
    >
      <header
        className={template === "Minimal" ? "pb-6" : "border-b pb-4"}
        style={template !== "Minimal" ? { borderColor: themeHsl } : undefined}
      >
        <h1 className={nameClass}>
          {personal.name || "Your name"}
        </h1>
        <div className="mt-1 flex flex-wrap gap-2 text-xs text-muted">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
        </div>
      </header>

      {summary && (
        <section className={sectionClass} style={sectionBorderStyle}>
          <h2 className={sectionHeadingClass}>Summary</h2>
          <p className="mt-1 text-sm leading-relaxed text-ink">{summary}</p>
        </section>
      )}

      {education.length > 0 && (
        <section className={sectionClass} style={sectionBorderStyle}>
          <h2 className={sectionHeadingClass}>Education</h2>
          <ul className="mt-2 flex flex-col gap-2">
            {education.map((e) => (
              <li key={e.id}>
                <span className="font-medium">{e.school || "School"}</span>
                {e.degree && <span className="text-muted"> · {e.degree}</span>}
                {e.period && <span className="block text-xs text-muted">{e.period}</span>}
                {e.details?.trim() && (
                  <p className="mt-0.5 text-xs text-muted">{e.details}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {experience.length > 0 && (
        <section className={sectionClass} style={sectionBorderStyle}>
          <h2 className={sectionHeadingClass}>Experience</h2>
          <ul className="mt-2 flex flex-col gap-2">
            {experience.map((e) => (
              <li key={e.id}>
                <span className="font-medium">{e.role || "Role"}</span>
                {e.company && <span className="text-muted"> · {e.company}</span>}
                {e.period && <span className="block text-xs text-muted">{e.period}</span>}
                {e.details?.trim() && (
                  <p className="mt-0.5 text-xs text-muted">{e.details}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {projects.length > 0 && (
        <section className={sectionClass} style={sectionBorderStyle}>
          <h2 className={sectionHeadingClass}>Projects</h2>
          <div className="mt-2 flex flex-col gap-2">
            {projects.map((p) => (
              <div key={p.id} className="rounded border border-ink/10 p-2">
                <div className="font-medium">{p.name || "Project"}</div>
                {p.description?.trim() && (
                  <p className="mt-0.5 text-xs text-muted">{p.description}</p>
                )}
                {(p.techStack?.length ?? 0) > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {p.techStack!.map((t, i) => (
                      <span
                        key={i}
                        className="rounded bg-ink/10 px-1.5 py-0.5 text-xs text-ink"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-1 flex gap-2 text-xs text-muted">
                  {p.liveUrl?.trim() && <span>🔗 Live</span>}
                  {p.githubUrl?.trim() && <span>GitHub</span>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {(skills.technical?.length || skills.soft?.length || skills.tools?.length) ? (
        <section className={sectionClass} style={sectionBorderStyle}>
          <h2 className={sectionHeadingClass}>Skills</h2>
          <div className="mt-2 flex flex-wrap gap-1">
            {skills.technical?.map((s, i) => (
              <span key={`t-${i}`} className="rounded bg-ink/10 px-1.5 py-0.5 text-xs text-ink">
                {s}
              </span>
            ))}
            {skills.soft?.map((s, i) => (
              <span key={`s-${i}`} className="rounded bg-ink/10 px-1.5 py-0.5 text-xs text-ink">
                {s}
              </span>
            ))}
            {skills.tools?.map((s, i) => (
              <span key={`w-${i}`} className="rounded bg-ink/10 px-1.5 py-0.5 text-xs text-ink">
                {s}
              </span>
            ))}
          </div>
        </section>
      ) : null}

      {(links.github?.trim() || links.linkedin?.trim()) && (
        <section>
          <h2 className={sectionHeadingClass}>Links</h2>
          <div className="mt-1 flex gap-4 text-xs text-muted">
            {links.github?.trim() && <span>GitHub</span>}
            {links.linkedin?.trim() && <span>LinkedIn</span>}
          </div>
        </section>
      )}
    </article>
  );
}
