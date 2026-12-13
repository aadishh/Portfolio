"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "../../data/portfolio";

interface FooterProps {
  onOpenResume: () => void;
  onScrollHome: () => void;
}

export function Footer({ onOpenResume, onScrollHome }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-zinc-200/60 bg-zinc-50/70 py-10 backdrop-blur-sm dark:border-zinc-800/60 dark:bg-zinc-950/20 print:hidden">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-sm text-zinc-700 dark:text-zinc-300">
            Designed &amp; Developed by{" "}
            <button
              type="button"
              onClick={onScrollHome}
              className="cursor-pointer font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {PROFILE.name}
            </button>
          </p>
          <p className="mt-1 text-xs text-zinc-500">© {year}. All rights reserved.</p>
        </div>

        <div className="flex items-center gap-5" aria-label="Social links">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-zinc-500 transition-all hover:scale-110 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
          >
            <Github className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-500 transition-all hover:scale-110 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
          >
            <Linkedin className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="text-zinc-500 transition-all hover:scale-110 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
          <button
            type="button"
            onClick={onOpenResume}
            className="cursor-pointer transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            Web Resume
          </button>
          <span aria-hidden="true">·</span>
          <a
            href={PROFILE.resumeDocx}
            download={PROFILE.resumeDocxFilename}
            className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            Resume (.docx)
          </a>
        </div>
      </div>
    </footer>
  );
}
