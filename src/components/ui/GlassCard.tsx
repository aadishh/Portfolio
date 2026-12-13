"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  elevated?: boolean;
  delay?: number;
}

export function GlassCard({ children, className = "", elevated = false, delay = 0 }: GlassCardProps) {
  const surfaceClass = elevated
    ? "rounded-2xl border border-zinc-200/80 bg-white/70 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/40"
    : "rounded-xl border border-zinc-100 bg-white/55 backdrop-blur-[2px] hover:border-indigo-500/30 hover:shadow-md dark:border-zinc-900 dark:bg-zinc-950/10 dark:hover:border-indigo-900/40";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`shadow-sm transition-all duration-200 ${surfaceClass} ${className}`}
    >
      {children}
    </motion.div>
  );
}
