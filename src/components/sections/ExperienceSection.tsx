import { EXPERIENCE } from "../../data/portfolio";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeader } from "../ui/SectionHeader";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-5xl scroll-mt-20 px-4 py-14 sm:py-18"
    >
      <SectionHeader
        id="experience-heading"
        title="Professional Experience"
        subtitle="Next.js UI optimization, reusable component libraries, REST API integrations, and role-based access controls."
      />

      <div className="flex flex-col gap-5">
        {EXPERIENCE.map((item) => (
          <GlassCard key={`${item.company}-${item.period}`} className="flex flex-col gap-4 p-5 md:p-6">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-medium tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
              {item.current ? (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden="true" />
              ) : null}
              <span>
                {item.type} · {item.period}
              </span>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-100">
                {item.role} —{" "}
                <span className="text-indigo-600 dark:text-indigo-400">{item.company}</span>
              </h3>
              <p className="mt-0.5 text-[13px] text-zinc-500 dark:text-zinc-400">{item.location}</p>
            </div>

            <ul className="flex flex-col gap-2">
              {item.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="relative pl-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 left-0 h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400"
                  />
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/75 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
