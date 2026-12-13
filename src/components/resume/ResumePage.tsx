"use client";

import { ArrowLeft, Download, Printer } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "../../data/portfolio";

interface ResumePageProps {
  onBack: () => void;
}

export function ResumePage({ onBack }: ResumePageProps) {
  const orderedSkills = [
    { label: "Languages", groupId: "languages" },
    { label: "Frontend", groupId: "frontend" },
    { label: "Backend", groupId: "backend" },
    { label: "Tools", groupId: "tools" },
    { label: "Cloud & Security", groupId: "cloud" },
    { label: "AI / ML", groupId: "ai" },
  ] as const;

  return (
    <div className="mx-auto max-w-[852px] px-4 pt-24 pb-16 print:max-w-none print:p-0">
      <div className="mb-5 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center print:hidden">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/85 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Portfolio
        </button>

        <div className="flex items-center justify-end gap-2.5">
          <a
            href={PROFILE.resumeDocx}
            download={PROFILE.resumeDocxFilename}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/85 dark:text-zinc-200 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download .docx
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:-translate-y-0.5 hover:from-indigo-600 hover:to-indigo-700"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Save as PDF
          </button>
        </div>
      </div>

      <article className="rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-950 shadow-xl sm:p-10 dark:border-zinc-800 print:rounded-none print:border-0 print:p-0 print:shadow-none">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
            {PROFILE.name}
          </h1>
          <p className="mt-1 font-semibold text-indigo-600">{PROFILE.role}</p>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-700">
            <span>{PROFILE.location}</span>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-indigo-600 hover:underline">
              {PROFILE.email}
            </a>
            <a href="tel:+917889830967" className="hover:text-indigo-600 hover:underline">
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 hover:underline"
            >
              github.com/aadishh
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 hover:underline"
            >
              linkedin.com/in/adish-bhat23
            </a>
          </div>
        </header>

        <section>
          <h2 className="mt-6 border-t border-zinc-200 pt-3.5 font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase">
            Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">{PROFILE.resumeSummary}</p>
        </section>

        <section>
          <h2 className="mt-6 border-t border-zinc-200 pt-3.5 font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1 text-sm text-zinc-600">
            {orderedSkills.map(({ label, groupId }) => {
              const group = SKILL_GROUPS.find((g) => g.id === groupId);
              if (!group) return null;
              return (
                <p key={groupId}>
                  <strong className="text-zinc-900">{label}:</strong>{" "}
                  {group.items.map((item) => item.label).join(", ")}
                </p>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="mt-6 border-t border-zinc-200 pt-3.5 font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase">
            Professional Experience
          </h2>
          {EXPERIENCE.map((job) => (
            <div key={job.company} className="mt-2.5">
              <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                <div>
                  <strong className="text-zinc-950">{job.role}</strong>
                  <p className="text-sm text-zinc-600">
                    {job.company} — {job.location}
                  </p>
                </div>
                <p className="text-sm text-zinc-600">{job.period}</p>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-zinc-800">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h2 className="mt-6 border-t border-zinc-200 pt-3.5 font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase">
            Projects
          </h2>
          <div className="mt-2.5 space-y-4">
            {PROJECTS.map((project) => (
              <div key={project.id}>
                <strong className="text-zinc-950">
                  {project.title}
                  {project.liveUrl ? (
                    <>
                      {" "}
                      (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-indigo-600 hover:underline print:text-inherit"
                      >
                        Live
                      </a>
                      )
                    </>
                  ) : null}
                </strong>
                <p className="mt-0.5 font-mono text-xs font-medium text-indigo-600">
                  {project.tags.join(" · ")}
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-zinc-800">
                  {project.resumeBullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mt-6 border-t border-zinc-200 pt-3.5 font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase">
            Education
          </h2>
          <div className="mt-2 flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
            <div>
              <strong className="text-zinc-950">{EDUCATION.degree}</strong>
              <p className="text-sm text-zinc-600">{EDUCATION.institution}</p>
            </div>
            <p className="text-sm text-zinc-600">{EDUCATION.date}</p>
          </div>
        </section>

        <section>
          <h2 className="mt-6 border-t border-zinc-200 pt-3.5 font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase">
            Certifications &amp; Training
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            {CERTIFICATIONS.map((cert, idx) => (
              <span key={cert.title}>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:underline print:text-inherit"
                >
                  {cert.title} ({cert.issuer})
                </a>
                {idx < CERTIFICATIONS.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </section>
      </article>
    </div>
  );
}
