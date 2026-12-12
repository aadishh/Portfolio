import { useCallback, useEffect, useRef, useState } from "react";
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
import { useTheme } from "./hooks/useTheme";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

function readInitialView(): "home" | "resume" {
  const hash = window.location.hash;
  const path = window.location.pathname;
  if (hash === "#/resume" || path.endsWith("/resume") || path.endsWith("/resume.html")) {
    return "resume";
  }
  return "home";
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { progress, showScrollTop } = useScrollProgress();
  const [view, setView] = useState<"home" | "resume">(readInitialView);
  const { activeId, setActiveId } = useActiveSection(SECTION_IDS, view === "home");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  useEffect(() => {
    const onHashOrPop = () => {
      setView(readInitialView());
    };
    window.addEventListener("hashchange", onHashOrPop);
    window.addEventListener("popstate", onHashOrPop);
    return () => {
      window.removeEventListener("hashchange", onHashOrPop);
      window.removeEventListener("popstate", onHashOrPop);
    };
  }, []);

  const navigateView = useCallback(
    (nextView: "home" | "resume", sectionId?: string) => {
      if (nextView === "resume") {
        setView("resume");
        window.location.hash = "#/resume";
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const targetId = sectionId || "hero";
      if (view !== "home") {
        setView("home");
        window.location.hash = `#${targetId}`;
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
    [setActiveId, view]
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
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeId}
        currentView={view}
        onNavigateView={navigateView}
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
      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
