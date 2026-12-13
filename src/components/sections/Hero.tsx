"use client";

import { motion } from "framer-motion";
import { FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { MARQUEE_ROW_1, MARQUEE_ROW_2, PROFILE, type TechItem } from "../../data/portfolio";
import { TechIcon } from "../ui/TechIcon";

function MarqueeRow({ items, reverse = false }: { items: TechItem[]; reverse?: boolean }) {
  const repeated = [...items, ...items];
  return (
    <div className={`flex w-max gap-2.5 ${reverse ? "animate-marquee-right" : "animate-marquee-left"}`}>
      {repeated.map((item, idx) => (
        <span
          key={`${item.label}-${idx}`}
          aria-hidden={idx >= items.length ? true : undefined}
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/90 px-3.5 py-2 text-[13px] font-medium whitespace-nowrap text-zinc-700 opacity-65 grayscale transition-all duration-150 hover:border-indigo-500 hover:text-indigo-600 hover:opacity-100 hover:grayscale-0 dark:border-zinc-800/60 dark:bg-zinc-900/40 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
        >
          <TechIcon name={item.icon} className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
          {item.label}
        </span>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pt-28 pb-16 sm:pt-36 sm:pb-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-3.5 py-1 text-xs font-medium text-emerald-800 dark:text-emerald-400">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
          </span>
          {PROFILE.availability}
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="flex flex-col gap-3"
      >
        <h1
          id="hero-heading"
          className="bg-gradient-to-br from-zinc-950 via-zinc-800 to-zinc-950 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-6xl dark:from-zinc-100 dark:via-white dark:to-zinc-300"
        >
          {PROFILE.name}
        </h1>
        <p className="text-lg font-medium text-indigo-600 sm:text-xl dark:text-indigo-400">
          {PROFILE.role}
        </p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300"
      >
        {PROFILE.bio}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.13 }}
        className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400"
      >
        <MapPin className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
        <span>
          {PROFILE.location} · {PROFILE.ownershipNote}
        </span>
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.16 }}
        className="mt-1 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
      >
        <a
          href={PROFILE.resumeDocx}
          download={PROFILE.resumeDocxFilename}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/15 transition-all hover:-translate-y-0.5 hover:from-indigo-600 hover:to-indigo-700 hover:shadow-lg hover:shadow-indigo-500/25 sm:w-auto"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          Resume
        </a>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm transition-all hover:border-indigo-500 hover:text-indigo-600 hover:shadow-md sm:w-auto dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
        >
          <Linkedin className="h-4 w-4" aria-hidden="true" />
          LinkedIn
        </a>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm transition-all hover:border-indigo-500 hover:text-indigo-600 hover:shadow-md sm:w-auto dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          GitHub
        </a>

        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white/80 px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm transition-all hover:border-indigo-500 hover:text-indigo-600 hover:shadow-md sm:w-auto dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Email
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.22 }}
        className="mt-6 border-t border-zinc-200/60 pt-6 dark:border-zinc-800/60"
      >
        <p className="mb-4 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
          Technologies I Work With
        </p>
        <div
          className="marquee-group marquee-mask flex flex-col gap-2.5 overflow-hidden"
          aria-label="Technologies marquee"
        >
          <MarqueeRow items={MARQUEE_ROW_1} />
          <MarqueeRow items={MARQUEE_ROW_2} reverse />
        </div>
      </motion.div>
    </section>
  );
}
