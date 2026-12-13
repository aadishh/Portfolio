"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AtmosphereBackground } from "./components/layout/AtmosphereBackground";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { ScrollProgressBar } from "./components/layout/ScrollProgressBar";
import { ScrollToTopButton } from "./components/layout/ScrollToTopButton";
import { ResumePage } from "./components/resume/ResumePage";
import { AboutPillars } from "./components/sections/AboutPillars";
import { ContactSection } from "./components/sections/ContactSection";
import { EducationSection } from "./components/sections/EducationSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { Hero } from "./components/sections/Hero";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { TechnicalExpertise } from "./components/sections/TechnicalExpertise";
import { Toast } from "./components/ui/Toast";
import { NAV_ITEMS } from "./data/portfolio";
import { useActiveSection } from "./hooks/useActiveSection";
import { useScrollProgress } from "./hooks/useScrollProgress";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

interface AppProps {
  initialView?: "home" | "resume";
}

export function App({ initialView = "home" }: AppProps) {
  const router = useRouter();
  const { progress, showScrollTop } = useScrollProgress();
  const [view, setView] = useState<"home" | "resume">(initialView);
  const { activeId, setActiveId } = useActiveSection(SECTION_IDS, view === "home");
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast({ id: Date.now(), message });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2200);
  }, []);

  useEffect(() => {
    setView(initialView);
  }, [initialView]);

  useEffect(() => {
    if (window.location.hash === "#/resume") {
      setView("resume");
    }
    const onHashChange = () => {
      if (window.location.hash === "#/resume") {
        setView("resume");
      } else if (initialView === "home") {
        setView("home");
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [initialView]);

  const navigateView = useCallback(
    (nextView: "home" | "resume", sectionId?: string) => {
      if (nextView === "resume") {
        setView("resume");
        router.push("/resume");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const targetId = sectionId || "hero";
      if (view !== "home") {
        setView("home");
        router.push(`/#${targetId}`);
        requestAnimationFrame(() => {
          setTimeout(() => {
            const el = document.getElementById(targetId);
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }, 60);
        });
      } else {
        setActiveId(targetId);
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    },
    [router, setActiveId, view]
  );

  return (
    <div className="min-h-screen bg-white text-zinc-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-50">
      <AtmosphereBackground />
      <ScrollProgressBar progress={progress} />

      <a
        href="#main"
        className="fixed top-[-4rem] left-4 z-[200] rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white focus:top-3"
      >
        Skip to content
      </a>

      <Navbar
        activeSection={activeId}
        currentView={view}
        onNavigateView={navigateView}
        onTestToast={() => showToast("Toast notification working!")}
      />

      <main id="main">
        {view === "resume" ? (
          <ResumePage onBack={() => navigateView("home", "hero")} />
        ) : (
          <>
            <Hero />
            <AboutPillars />
            <ExperienceSection />
            <ProjectsSection onShowToast={showToast} />
            <TechnicalExpertise />
            <EducationSection />
            <ContactSection onShowToast={showToast} />
          </>
        )}
      </main>

      <Footer
        onOpenResume={() => navigateView("resume")}
        onScrollHome={() => navigateView("home", "hero")}
      />

      <ScrollToTopButton visible={showScrollTop} />
      <Toast message={toast?.message ?? null} toastKey={toast?.id} />
    </div>
  );
}

export default App;
