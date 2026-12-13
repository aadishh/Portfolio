"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";

interface ToastProps {
  message: string | null;
  toastKey?: number;
}

export function Toast({ message, toastKey }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed top-20 right-4 z-[70] flex justify-end"
    >
      <AnimatePresence mode="wait">
        {message ? (
          <motion.div
            key={toastKey ?? message}
            initial={{ opacity: 0, x: 96, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 96, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-500/60 bg-white/95 px-4 py-2 text-xs font-medium text-zinc-900 shadow-lg backdrop-blur-md dark:bg-zinc-900/95 dark:text-zinc-100"
          >
            <Check className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" aria-hidden="true" />
            <span>{message}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
