import { ArrowUpRight, Award } from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "../../data/portfolio";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeader } from "../ui/SectionHeader";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto max-w-5xl scroll-mt-20 px-4 py-14 sm:py-18"
    >
      <SectionHeader
        id="education-heading"
        title="Education & Certifications"
        subtitle="Academic foundation and verified credentials across Python, React, Cloud, and automation."
      />

      <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-12">
        <GlassCard className="flex flex-col justify-center gap-2 p-6 md:col-span-5">
          <span className="font-mono text-[11px] font-medium tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            Degree
          </span>
          <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-100">
            {EDUCATION.degree}
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">{EDUCATION.institution}</p>
          <span className="mt-2 self-start rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/75 dark:text-zinc-400">
            {EDUCATION.date}
          </span>
        </GlassCard>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:col-span-7">
          {CERTIFICATIONS.map((cert, index) => {
            const isLastOdd =
              index === CERTIFICATIONS.length - 1 && CERTIFICATIONS.length % 2 === 1;
            return (
              <a
                key={cert.title}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={cert.ariaLabel}
                className={`group flex flex-col gap-1.5 rounded-xl border border-zinc-100 bg-white/55 p-5 shadow-sm backdrop-blur-[2px] transition-all duration-200 hover:border-indigo-500/30 hover:shadow-md dark:border-zinc-900 dark:bg-zinc-950/10 dark:hover:border-indigo-900/40 ${
                  isLastOdd ? "sm:col-span-2" : ""
                }`}
              >
                <div className="mb-1 flex items-center justify-between">
                  <Award className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600 dark:text-zinc-500 dark:group-hover:text-indigo-400"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-[15px] font-semibold text-zinc-950 transition-colors group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-400">
                  {cert.title}
                </h3>
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{cert.issuer}</p>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
