import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "../../data/portfolio";
import type { Theme } from "../../hooks/useTheme";

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  activeSection: string;
  currentView: "home" | "resume";
  onNavigateView: (view: "home" | "resume", sectionId?: string) => void;
}

export function Navbar({
  theme,
  onToggleTheme,
  activeSection,
  currentView,
  onNavigateView,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMenuOpen(false);
    onNavigateView("home", sectionId);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-zinc-200/60 bg-white/80 shadow-sm backdrop-blur-md transition-colors dark:border-zinc-800/60 dark:bg-zinc-950/80 print:hidden">
      <div className="mx-auto flex h-[61px] max-w-5xl items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => handleNavClick("hero")}
            aria-label={`${PROFILE.name}, back to top`}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-indigo-500/35 bg-zinc-950 text-[13px] font-bold tracking-tight text-white transition-transform hover:scale-105 hover:border-indigo-500 dark:bg-indigo-950"
          >
            {PROFILE.monogram}
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive = currentView === "home" && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-indigo-500/25 bg-indigo-500/10"
                    />
                  ) : null}
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title="Toggle theme"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-transparent text-zinc-600 transition-colors hover:border-zinc-200 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-800 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onNavigateView(currentView === "resume" ? "home" : "resume");
            }}
            className="hidden cursor-pointer rounded-xl border border-zinc-200 bg-white/80 px-4 py-1.5 text-sm font-medium text-zinc-700 shadow-sm transition-colors hover:border-indigo-500 hover:text-indigo-600 md:inline-flex dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
          >
            {currentView === "resume" ? "Portfolio" : "Resume"}
          </button>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white/80 text-zinc-700 shadow-sm md:hidden dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-zinc-200/60 bg-white/95 backdrop-blur-md md:hidden dark:border-zinc-800/60 dark:bg-zinc-950/95"
          >
            <div className="mx-auto max-w-5xl px-4 py-3">
              <nav className="flex flex-col gap-0.5" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item) => {
                  const isActive = currentView === "home" && activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                          : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
              <div className="mt-3 border-t border-zinc-200/60 pt-3 dark:border-zinc-800/60">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigateView(currentView === "resume" ? "home" : "resume");
                  }}
                  className="flex w-full cursor-pointer items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 shadow-sm transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
                >
                  {currentView === "resume" ? "Back to Portfolio" : "View Resume"}
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
