import { User, FolderOpen, Cpu, Briefcase, GraduationCap, FileText, Mail, TerminalSquare, Settings } from "lucide-react";
import type { AppDefinition, AppId } from "@/types/desktop";

export const applications: AppDefinition[] = [
  { id: "about", title: "About Me", icon: User, tint: "linear-gradient(135deg,#9372FF,#5B3FD1)", defaultSize: { w: 720, h: 520 }, showOnDesktop: true },
  { id: "projects", title: "Projects", icon: FolderOpen, tint: "linear-gradient(135deg,#D3B66C,#A07A2C)", defaultSize: { w: 860, h: 560 }, showOnDesktop: true },
  { id: "skills", title: "Skills", icon: Cpu, tint: "linear-gradient(135deg,#4FD1C5,#2B7F8E)", defaultSize: { w: 780, h: 540 }, showOnDesktop: true },
  { id: "experience", title: "Experience", icon: Briefcase, tint: "linear-gradient(135deg,#6AA8FF,#3B5FC4)", defaultSize: { w: 700, h: 520 }, showOnDesktop: true },
  { id: "education", title: "Education", icon: GraduationCap, tint: "linear-gradient(135deg,#F27BA8,#A8406E)", defaultSize: { w: 680, h: 500 }, showOnDesktop: true },
  { id: "resume", title: "Resume.pdf", icon: FileText, tint: "linear-gradient(135deg,#E86A5B,#9E3328)", defaultSize: { w: 720, h: 640 }, showOnDesktop: true },
  { id: "contact", title: "Contact", icon: Mail, tint: "linear-gradient(135deg,#7BD389,#3E8A4E)", defaultSize: { w: 520, h: 480 }, showOnDesktop: true },
  { id: "terminal", title: "Terminal", icon: TerminalSquare, tint: "linear-gradient(135deg,#3A3F5C,#1B1E30)", defaultSize: { w: 680, h: 440 }, showOnDesktop: true },
  { id: "settings", title: "Settings", icon: Settings, tint: "linear-gradient(135deg,#8C88B0,#4E4A72)", defaultSize: { w: 640, h: 520 }, showOnDesktop: true },
];

export const appById = Object.fromEntries(applications.map((a) => [a.id, a])) as Record<AppId, AppDefinition>;
