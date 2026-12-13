"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  SKILL_FILTERS,
  SKILL_GROUPS,
  type PillTheme,
  type SkillCategory,
} from "../../data/portfolio";
import { FilterBar } from "../ui/FilterBar";
import { SectionHeader } from "../ui/SectionHeader";
import { TechIcon } from "../ui/TechIcon";

const PILL_THEME_CLASS: Record<PillTheme, string> = {
  indigo:
    "border-indigo-200 bg-gradient-to-br from-indigo-50 to-violet-50 text-indigo-700 dark:border-indigo-900/35 dark:from-indigo-950/45 dark:to-violet-950/45 dark:text-indigo-300",
  blue:
    "border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 text-blue-700 dark:border-blue-900/35 dark:from-blue-950/45 dark:to-cyan-950/45 dark:text-blue-300",
  purple:
    "border-purple-200 bg-gradient-to-br from-purple-50 to-fuchsia-50 text-purple-700 dark:border-purple-900/35 dark:from-purple-950/45 dark:to-fuchsia-950/45 dark:text-purple-300",
  slate:
    "border-zinc-200 bg-gradient-to-br from-zinc-100 to-zinc-50 text-zinc-700 dark:border-zinc-700/45 dark:from-zinc-900/75 dark:to-zinc-800/50 dark:text-zinc-300",
  emerald:
    "border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-700 dark:border-emerald-900/35 dark:from-emerald-950/45 dark:to-teal-950/45 dark:text-emerald-300",
};

export function TechnicalExpertise() {
  const [filter, setFilter] = useState<"all" | SkillCategory>("all");

  const visibleGroups = SKILL_GROUPS.filter(
    (group) => filter === "all" || group.id === filter
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-5xl scroll-mt-20 px-4 py-14 sm:py-18"
    >
      <SectionHeader
        id="skills-heading"
        title="Technical Expertise"
        subtitle="Filter by area, or leave everything visible across frontend, backend, AI/ML, cloud, and tooling."
      />

      <FilterBar
        label="Filter skills"
        options={SKILL_FILTERS}
        active={filter}
        onChange={setFilter}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleGroups.map((group) => (
            <motion.article
              key={group.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className={`flex flex-col gap-4 rounded-xl border border-zinc-100 bg-white/55 p-6 shadow-sm backdrop-blur-[2px] transition-all duration-200 hover:border-indigo-500/30 hover:shadow-md dark:border-zinc-900 dark:bg-zinc-950/10 dark:hover:border-indigo-900/40 ${
                group.wide || filter !== "all" ? "sm:col-span-2" : ""
              }`}
            >
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <span className="font-mono text-xs font-medium tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
                  {group.index}
                </span>
                <span className="text-[13px] text-zinc-500 dark:text-zinc-400">
                  {group.caption}
                </span>
              </div>

              <ul className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <li
                    key={item.label}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-transform duration-150 hover:-translate-y-0.5 ${PILL_THEME_CLASS[group.theme]}`}
                  >
                    <TechIcon name={item.icon} className="h-3.5 w-3.5 shrink-0" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
