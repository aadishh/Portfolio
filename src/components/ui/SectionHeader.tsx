"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  id: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ id, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8"
    >
      <h2
        id={id}
        className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-100"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
