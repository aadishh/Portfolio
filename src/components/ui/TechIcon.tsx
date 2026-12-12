import {
  Atom,
  Boxes,
  Braces,
  Brain,
  Camera,
  Cloud,
  CloudUpload,
  Code2,
  Database,
  FileText,
  FlaskConical,
  GitBranch,
  Github,
  KeyRound,
  Layers,
  LayoutTemplate,
  Network,
  Palette,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Terminal,
  WandSparkles,
  Workflow,
} from "lucide-react";

interface TechIconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = "h-3.5 w-3.5 shrink-0" }: TechIconProps) {
  switch (name) {
    case "atom":
      return <Atom className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "braces":
      return <Braces className={className} aria-hidden="true" />;
    case "server":
      return <Server className={className} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={className} aria-hidden="true" />;
    case "database":
      return <Database className={className} aria-hidden="true" />;
    case "flask":
      return <FlaskConical className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "key":
      return <KeyRound className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "brain":
      return <Brain className={className} aria-hidden="true" />;
    case "camera":
      return <Camera className={className} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "cloud":
      return <Cloud className={className} aria-hidden="true" />;
    case "upload":
      return <CloudUpload className={className} aria-hidden="true" />;
    case "layout":
      return <LayoutTemplate className={className} aria-hidden="true" />;
    case "palette":
      return <Palette className={className} aria-hidden="true" />;
    case "git":
      return <GitBranch className={className} aria-hidden="true" />;
    case "github":
      return <Github className={className} aria-hidden="true" />;
    case "wand":
      return <WandSparkles className={className} aria-hidden="true" />;
    case "workflow":
      return <Workflow className={className} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "boxes":
      return <Boxes className={className} aria-hidden="true" />;
    case "sliders":
      return <SlidersHorizontal className={className} aria-hidden="true" />;
    case "file":
      return <FileText className={className} aria-hidden="true" />;
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}
