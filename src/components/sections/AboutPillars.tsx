import { ABOUT_PILLARS } from "../../data/portfolio";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeader } from "../ui/SectionHeader";

export function AboutPillars() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-5xl scroll-mt-20 px-4 py-14 sm:py-18"
    >
      <SectionHeader
        id="about-heading"
        title="I ship interfaces that stay fast after the data shows up."
        subtitle="Full-stack delivery from responsive component systems to the APIs and AI pipelines behind them."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {ABOUT_PILLARS.map((pillar, idx) => (
          <GlassCard key={pillar.index} delay={idx * 0.05} className="flex flex-col gap-2.5 p-5 md:p-6">
            <span className="font-mono text-[11px] font-medium tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
              {pillar.index}
            </span>
            <h3 className="text-[17px] font-semibold text-zinc-950 dark:text-zinc-100">
              {pillar.title}
            </h3>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {pillar.description}
            </p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
