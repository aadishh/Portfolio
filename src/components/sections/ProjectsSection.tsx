"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
} from "../../data/portfolio";
import { FilterBar } from "../ui/FilterBar";
import { SectionHeader } from "../ui/SectionHeader";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectsSectionProps {
  onShowToast: (message: string) => void;
}

export function ProjectsSection({ onShowToast }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");

  const visibleProjects = PROJECTS.filter(
    (project) => filter === "all" || project.categories.includes(filter)
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-5xl scroll-mt-20 px-4 py-14 sm:py-18"
    >
      <SectionHeader
        id="projects-heading"
        title="Projects"
        subtitle="Four builds across full-stack product work, AI, and interface-heavy systems."
      />

      <FilterBar
        label="Filter projects"
        options={PROJECT_FILTERS}
        active={filter}
        onChange={setFilter}
      />

      <div className="flex flex-col gap-8">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="group grid grid-cols-1 items-center gap-8 rounded-xl border border-zinc-100 bg-white/55 p-6 shadow-sm backdrop-blur-[2px] transition-all duration-200 hover:border-indigo-500/30 hover:shadow-md md:p-8 lg:grid-cols-2 dark:border-zinc-900 dark:bg-zinc-950/10 dark:hover:border-indigo-900/40"
              >
                <div className={`flex flex-col gap-4 ${isReversed ? "lg:order-2" : ""}`}>
                  <span className="font-mono text-[11px] font-medium tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
                    {project.index}
                  </span>

                  <h3 className="text-xl font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-indigo-600 md:text-2xl dark:text-zinc-100 dark:group-hover:text-indigo-400">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.description}
                  </p>

                  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-lg border border-indigo-200 bg-gradient-to-br from-indigo-50 to-violet-50 px-3 py-1.5 text-xs font-medium text-indigo-700 transition-transform duration-150 hover:-translate-y-0.5 hover:scale-105 dark:border-indigo-900/35 dark:from-indigo-950/45 dark:to-violet-950/45 dark:text-indigo-300"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-1 flex flex-wrap gap-3">
                    {project.sourceUrl ? (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition-all hover:border-indigo-500 hover:text-indigo-600 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        Source Code
                      </a>
                    ) : null}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition-all hover:border-indigo-500 hover:text-indigo-600 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        Live Demo
                      </a>
                    ) : null}

                    {project.privateLinks ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onShowToast("Source code is private (enterprise repository)")}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition-all hover:border-indigo-500 hover:text-indigo-600 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          Source Code
                        </button>
                        <button
                          type="button"
                          onClick={() => onShowToast("Live demo is private (enterprise deployment)")}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition-all hover:border-indigo-500 hover:text-indigo-600 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          Live Demo
                        </button>
                      </>
                    ) : null}
                  </div>
                </div>

                <div className={isReversed ? "lg:order-1" : ""}>
                  <ProjectPreview variant={project.previewVariant} />
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {visibleProjects.length === 0 ? (
        <p className="rounded-xl border border-dashed border-zinc-200 p-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          No projects in this category yet.
        </p>
      ) : null}
    </section>
  );
}
