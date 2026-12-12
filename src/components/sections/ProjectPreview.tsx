import type { ProjectItem } from "../../data/portfolio";

interface ProjectPreviewProps {
  variant: ProjectItem["previewVariant"];
}

const PREVIEW_META: Record<
  ProjectItem["previewVariant"],
  {
    url: string;
    leftHeading: string;
    leftStat: string;
    leftBars: { width: string; tone: "indigo" | "emerald" | "muted" }[];
    leftBadges: { label: string; green?: boolean }[];
    rightHeading: string;
    rightRows: { label: string; value: string }[];
    rightBadges: string[];
  }
> = {
  "resume-jd": {
    url: "resume-jd-matcher.onrender.com",
    leftHeading: "Gemini Semantic Match",
    leftStat: "92% Fit",
    leftBars: [
      { width: "92%", tone: "indigo" },
      { width: "74%", tone: "muted" },
    ],
    leftBadges: [
      { label: "PDF / DOCX", green: true },
      { label: "Skill Gaps" },
    ],
    rightHeading: "Analysis Pipeline",
    rightRows: [
      { label: "Parse Upload", value: "OK" },
      { label: "Gemini Diff", value: "1.4s" },
      { label: "Suggestions", value: "5" },
    ],
    rightBadges: ["Flask API", "AWS"],
  },
  "financial-rbac": {
    url: "spend-intel · rbac-portal",
    leftHeading: "Budget vs Actuals",
    leftStat: "3 RBAC Tiers",
    leftBars: [
      { width: "80%", tone: "indigo" },
      { width: "64%", tone: "emerald" },
    ],
    leftBadges: [
      { label: "Employee" },
      { label: "Manager" },
      { label: "Admin", green: true },
    ],
    rightHeading: "Approval Queue",
    rightRows: [
      { label: "Q4 Cloud", value: "Approved" },
      { label: "Travel Claim", value: "Pending" },
      { label: "Variance", value: "-4.2%" },
    ],
    rightBadges: ["JWT Auth", "REST APIs"],
  },
  "karmik-ats": {
    url: "karmik.carnationinfotech.com",
    leftHeading: "Candidate Pipeline",
    leftStat: "ATS Workspace",
    leftBars: [
      { width: "88%", tone: "indigo" },
      { width: "70%", tone: "muted" },
    ],
    leftBadges: [
      { label: "Applied" },
      { label: "Scheduled", green: true },
    ],
    rightHeading: "Interview Sync",
    rightRows: [
      { label: "Screening", value: "24" },
      { label: "Tech Round", value: "11" },
      { label: "Offers", value: "4" },
    ],
    rightBadges: ["React.js", "REST Sync"],
  },
  "emotion-music": {
    url: "emotion-music-rec.onrender.com",
    leftHeading: "Vision Inference",
    leftStat: "Real-Time",
    leftBars: [
      { width: "86%", tone: "emerald" },
      { width: "62%", tone: "muted" },
    ],
    leftBadges: [
      { label: "Zero Storage", green: true },
      { label: "OpenCV" },
    ],
    rightHeading: "Mood Playlist",
    rightRows: [
      { label: "Detected", value: "Calm / Happy" },
      { label: "Confidence", value: "94%" },
      { label: "Queue", value: "Matched" },
    ],
    rightBadges: ["TensorFlow", "React.js"],
  },
};

export function ProjectPreview({ variant }: ProjectPreviewProps) {
  const data = PREVIEW_META[variant];

  return (
    <div
      aria-hidden="true"
      className="aspect-video overflow-hidden rounded-xl border border-zinc-200 bg-gradient-to-br from-slate-50 to-indigo-50/70 shadow-sm dark:border-zinc-800 dark:from-zinc-900/95 dark:to-zinc-950"
    >
      <div className="flex h-full w-full flex-col gap-2.5 p-3.5 transition-transform duration-500 group-hover:scale-[1.04]">
        <div className="flex items-center justify-between border-b border-zinc-200/70 pb-2 dark:border-zinc-800/70">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-500/75" />
            <span className="h-2 w-2 rounded-full bg-amber-500/75" />
            <span className="h-2 w-2 rounded-full bg-emerald-500/75" />
          </div>
          <span className="rounded border border-zinc-200/80 bg-white/80 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
            {data.url}
          </span>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="flex flex-col justify-between gap-2 rounded-lg border border-zinc-200/80 bg-white/85 p-3 dark:border-zinc-800/70 dark:bg-zinc-900/60">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                {data.leftHeading}
              </span>
              <div className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                {data.leftStat}
              </div>
              {data.leftBars.map((bar, idx) => (
                <div
                  key={idx}
                  className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800"
                >
                  <div
                    className={`h-full rounded-full ${
                      bar.tone === "indigo"
                        ? "bg-gradient-to-r from-indigo-500 to-indigo-400"
                        : bar.tone === "emerald"
                        ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
                        : "bg-zinc-400/70 dark:bg-zinc-600"
                    }`}
                    style={{ width: bar.width }}
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {data.leftBadges.map((badge) => (
                <span
                  key={badge.label}
                  className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-medium ${
                    badge.green
                      ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : "border border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
                  }`}
                >
                  {badge.label}
                </span>
              ))}
            </div>
          </div>

          <div className="hidden flex-col justify-between gap-2 rounded-lg border border-zinc-200/80 bg-white/85 p-3 sm:flex dark:border-zinc-800/70 dark:bg-zinc-900/60">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                {data.rightHeading}
              </span>
              <div className="mt-1 flex flex-col gap-1.5">
                {data.rightRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between rounded bg-zinc-100/80 px-2 py-1 font-mono text-[10px] dark:bg-zinc-950/60"
                  >
                    <span className="text-zinc-500 dark:text-zinc-400">{row.label}</span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-200">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {data.rightBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded border border-indigo-500/25 bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[9px] font-medium text-indigo-700 dark:text-indigo-300"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
