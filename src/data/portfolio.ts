export type ProjectCategory = "fullstack" | "ai" | "frontend";
export type SkillCategory = "languages" | "frontend" | "backend" | "ai" | "cloud" | "tools";
export type PillTheme = "indigo" | "blue" | "purple" | "slate" | "emerald";

export interface ProfileData {
  name: string;
  monogram: string;
  role: string;
  availability: string;
  bio: string;
  location: string;
  ownershipNote: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  resumeDocx: string;
  resumeDocxFilename: string;
  resumeSummary: string;
}

export interface TechItem {
  label: string;
  icon: string;
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  type: string;
  period: string;
  current: boolean;
  role: string;
  company: string;
  location: string;
  bullets: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  description: string;
  resumeBullets: string[];
  categories: ProjectCategory[];
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
  privateLinks?: boolean;
  previewVariant: "resume-jd" | "financial-rbac" | "karmik-ats" | "emotion-music";
}

export interface SkillGroup {
  id: SkillCategory;
  index: string;
  caption: string;
  wide?: boolean;
  theme: PillTheme;
  items: TechItem[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  url: string;
  ariaLabel: string;
}

export const PROFILE: ProfileData = {
  name: "Adish Bhat",
  monogram: "AB",
  role: "Software Development Engineer",
  availability: "SDE · Carnation Infotech · 3+ yrs Full-Stack",
  bio: "Software Development Engineer with 3+ years of experience building responsive, full-stack web applications with React.js, Next.js, and Node.js. Comfortable owning a feature from UI to API, with a strong learning mindset and enthusiasm for modern AI-assisted workflows.",
  location: "Jammu, J&K, India",
  ownershipNote: "UI → API end-to-end ownership",
  email: "adishbhat234@gmail.com",
  phone: "+91 7889830967",
  github: "https://github.com/aadishh",
  linkedin: "https://linkedin.com/in/adish-bhat23",
  resumeDocx: "/assets/download/Resume.docx",
  resumeDocxFilename: "Adish_Bhat_Resume.docx",
  resumeSummary:
    "Software Development Engineer with 3+ years of experience building responsive, full-stack web applications with React.js, Next.js, and Node.js. Comfortable owning a feature from UI to API, with a strong learning mindset and genuine enthusiasm for trying new tools and approaches — including using AI coding assistants like Cursor to work faster and write cleaner code.",
};

export const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const MARQUEE_ROW_1: TechItem[] = [
  { label: "React.js", icon: "atom" },
  { label: "Next.js", icon: "layers" },
  { label: "TypeScript", icon: "code" },
  { label: "JavaScript", icon: "braces" },
  { label: "Node.js", icon: "server" },
  { label: "Python", icon: "terminal" },
  { label: "Django", icon: "database" },
  { label: "Flask", icon: "flask" },
  { label: "RESTful APIs", icon: "network" },
  { label: "JWT Auth", icon: "key" },
];

export const MARQUEE_ROW_2: TechItem[] = [
  { label: "Google Gemini API", icon: "sparkles" },
  { label: "TensorFlow", icon: "brain" },
  { label: "OpenCV", icon: "camera" },
  { label: "RBAC", icon: "shield" },
  { label: "AWS", icon: "cloud" },
  { label: "HTML5", icon: "layout" },
  { label: "CSS3", icon: "palette" },
  { label: "Git / GitHub", icon: "git" },
  { label: "Cursor", icon: "wand" },
  { label: "Agile / Scrum", icon: "workflow" },
];

export const ABOUT_PILLARS: PillarItem[] = [
  {
    index: "01 / Architecture",
    title: "From UI to API",
    description:
      "I build responsive web applications and stay with a feature through the API that feeds it — Next.js and React on the front, Node.js and Flask when the service needs to live beside the interface.",
  },
  {
    index: "02 / Performance",
    title: "Performance and reuse",
    description:
      "Page load, reusable components, and cross-device layouts are the parts of the job I keep coming back to. Data-heavy screens should feel immediate, not busy.",
  },
  {
    index: "03 / Workflow",
    title: "AI-assisted workflow",
    description:
      "I use modern AI-assisted coding, including Cursor and the Google Gemini API, as part of how I learn and ship — alongside Git, Agile/Scrum, and careful review.",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    type: "FULL-TIME",
    period: "NOV 2023 – PRESENT",
    current: true,
    role: "Software Development Engineer – I",
    company: "Carnation Infotech Pvt. Ltd.",
    location: "Lucknow, Uttar Pradesh",
    bullets: [
      "Developed and optimized Next.js UIs, improving page load performance and user experience.",
      "Engineered responsive, reusable component libraries ensuring cross-device compatibility.",
      "Integrated RESTful APIs for dynamic data rendering, significantly reducing latency in data-heavy views.",
      "Collaborated with backend engineers to resolve integration issues, reducing turnaround time by 15%.",
      "Implemented JWT-based role access controls and actively contributed to Agile/Scrum sprint cycles.",
    ],
    tags: ["Next.js", "React.js", "RESTful APIs", "JWT & RBAC", "Agile / Scrum"],
  },
];

export const PROJECT_FILTERS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "ai", label: "AI / ML" },
  { id: "frontend", label: "Frontend" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "resume-jd-matcher",
    index: "01 · Full-Stack · AI / ML",
    title: "Resume–JD Compatibility Analyzer",
    description:
      "Full-stack application that semantically compares resume and job description text using the Google Gemini API to generate a compatibility score, flag skill gaps, and suggest concrete improvements. Supports secure PDF, DOCX, and TXT file pipelines deployed on AWS.",
    resumeBullets: [
      "Helps job seekers instantly see how well their resume matches a job description, so they know exactly what to fix before applying.",
      "Used the Google Gemini API to semantically compare resume and job-description text, turning that comparison into a clear compatibility score.",
      "Built a recommendation engine on top of the Gemini output to flag specific skill gaps and suggest concrete improvements.",
      "Built a full-stack file pipeline supporting PDF, DOCX, and TXT uploads with secure handling and cloud deployment on AWS.",
    ],
    categories: ["fullstack", "ai"],
    tags: ["Next.js", "Python", "Flask", "Google Gemini API", "AWS"],
    liveUrl: "https://resume-jd-matcher-r5nw.onrender.com/",
    sourceUrl: "https://github.com/aadishh/Resume-JD-Matcher",
    previewVariant: "resume-jd",
  },
  {
    id: "financial-planning-rbac",
    index: "02 · Full-Stack",
    title: "Cloud-Native Financial Planning & Expense Intelligence System",
    description:
      "Enterprise spend-management platform featuring JWT-based Role-Based Access Control (RBAC) with tailored views for employees, managers, and finance admins, complete with REST API-driven dashboards for budget-vs-actuals, monthly trends, and approval workflows.",
    resumeBullets: [
      "Gives employees, managers, and finance admins the right level of visibility into company spending, from submitting an expense to approving a budget.",
      "Implemented JWT-based Role-Based Access Control (RBAC) so each of the three user types sees a tailored view and can only take actions relevant to their role.",
      "Built REST API-driven dashboards for budget-vs-actuals, monthly trends, approval workflows, and category-wise analytics.",
    ],
    categories: ["fullstack"],
    tags: ["React.js", "JWT", "RBAC", "REST APIs"],
    privateLinks: true,
    previewVariant: "financial-rbac",
  },
  {
    id: "karmik-recruitment",
    index: "03 · Frontend",
    title: "Enterprise Recruitment Management System (Karmik)",
    description:
      "End-to-end hiring platform enabling recruiters to track candidates from application through interview scheduling in a unified workspace, built with robust loading, error, and state management.",
    resumeBullets: [
      "A hiring platform that lets recruiters manage candidates from application through interview scheduling in one place, replacing manual tracking.",
      "Built the React.js frontend end-to-end, wiring it to RESTful APIs with proper loading, error, and state handling so recruiters always see accurate, up-to-date candidate status.",
    ],
    categories: ["frontend", "fullstack"],
    tags: ["React.js", "RESTful APIs", "Agile"],
    liveUrl: "https://karmik.carnationinfotech.com/",
    previewVariant: "karmik-ats",
  },
  {
    id: "facial-emotion-music",
    index: "04 · AI / ML",
    title: "Music Recommendation System Based on Facial Emotion",
    description:
      "Privacy-first real-time application that detects facial expressions via webcam using OpenCV and a TensorFlow emotion-classification model to dynamically recommend mood-matched music without storing user data.",
    resumeBullets: [
      "Reads a user's mood from their webcam and instantly recommends music to match how they're feeling, with a privacy-first design that stores no data.",
      "Used OpenCV for real-time face detection and a TensorFlow-based emotion-classification model to infer emotion from live camera frames, feeding results into a responsive React.js interface that updates recommendations in real time.",
    ],
    categories: ["ai", "frontend"],
    tags: ["Python", "TensorFlow", "OpenCV", "React.js"],
    liveUrl: "https://music-reccomandation-system-kak5.onrender.com/",
    sourceUrl: "https://github.com/aadishh/Music-reccomandation-system",
    previewVariant: "emotion-music",
  },
];

export const SKILL_FILTERS: { id: "all" | SkillCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "languages", label: "Languages" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "ai", label: "AI / ML" },
  { id: "cloud", label: "Cloud & Security" },
  { id: "tools", label: "Tools" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    index: "01 / Frontend",
    caption: "Responsive, reusable UI systems",
    wide: true,
    theme: "indigo",
    items: [
      { label: "React.js", icon: "atom" },
      { label: "Next.js", icon: "layers" },
      { label: "HTML5", icon: "layout" },
      { label: "CSS3", icon: "palette" },
      { label: "Responsive UI", icon: "smartphone" },
      { label: "Reusable Components", icon: "boxes" },
    ],
  },
  {
    id: "languages",
    index: "02 / Languages",
    caption: "Core typed & scripting stack",
    theme: "blue",
    items: [
      { label: "Python", icon: "terminal" },
      { label: "JavaScript", icon: "braces" },
      { label: "TypeScript", icon: "code" },
    ],
  },
  {
    id: "backend",
    index: "03 / Backend",
    caption: "APIs & server runtimes",
    theme: "blue",
    items: [
      { label: "Node.js", icon: "server" },
      { label: "Django", icon: "database" },
      { label: "Flask", icon: "flask" },
      { label: "RESTful APIs", icon: "network" },
    ],
  },
  {
    id: "ai",
    index: "04 / AI & ML",
    caption: "Semantic & vision models",
    theme: "purple",
    items: [
      { label: "Google Gemini API", icon: "sparkles" },
      { label: "TensorFlow", icon: "brain" },
      { label: "OpenCV", icon: "camera" },
    ],
  },
  {
    id: "tools",
    index: "05 / Tools & Workflow",
    caption: "Version control & AI-assisted dev",
    theme: "slate",
    items: [
      { label: "Git", icon: "git" },
      { label: "GitHub", icon: "github" },
      { label: "Cursor (AI-assisted coding)", icon: "wand" },
      { label: "Agile/Scrum", icon: "workflow" },
      { label: "VS Code", icon: "terminal" },
    ],
  },
  {
    id: "cloud",
    index: "06 / Cloud & Security",
    caption: "Deployment, auth & document pipelines",
    wide: true,
    theme: "emerald",
    items: [
      { label: "AWS (basics)", icon: "cloud" },
      { label: "Cloud Deployment", icon: "upload" },
      { label: "Environment Config", icon: "sliders" },
      { label: "JWT Auth", icon: "key" },
      { label: "Role-Based Access Control (RBAC)", icon: "shield" },
      { label: "PDF/DOCX Processing", icon: "file" },
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Engineering (B.E.)",
  institution: "Model Institute of Engineering and Technology, Jammu",
  date: "Aug 2023",
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Python Certification",
    issuer: "HackerRank",
    url: "https://drive.google.com/file/d/1W2PvKlRBzex_VDO_YV6hxVFyDGB8Qcsu/view?usp=sharing",
    ariaLabel: "Python Certification on Google Drive (opens in new tab)",
  },
  {
    title: "React Certification",
    issuer: "HackerRank",
    url: "https://www.hackerrank.com/certificates/00259a9f4c8c",
    ariaLabel: "React Certification on HackerRank (opens in new tab)",
  },
  {
    title: "Django-Python Training",
    issuer: "APTRON",
    url: "https://drive.google.com/file/d/1dE4iMDU3e2bI1ncqhz3t4qRqzxUFXQaa/view?usp=sharing",
    ariaLabel: "Django-Python Training Certificate on Google Drive (opens in new tab)",
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL",
    url: "https://drive.google.com/file/d/1UHP1LNFuqEI7Ptqe7XujYix7TDicYJG-/view?usp=sharing",
    ariaLabel: "Cloud Computing Certification on Google Drive (opens in new tab)",
  },
  {
    title: "RPA Design & Development",
    issuer: "Certification",
    url: "https://drive.google.com/file/d/1CPJyJ7tso8vZ-TXYsphq7DwU17N8cLd1/view?usp=sharing",
    ariaLabel: "RPA Design and Development Certification on Google Drive (opens in new tab)",
  },
];
