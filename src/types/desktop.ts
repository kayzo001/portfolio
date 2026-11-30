import type { LucideIcon } from "lucide-react";

export type AppId =
  | "about"
  | "projects"
  | "skills"
  | "experience"
  | "education"
  | "resume"
  | "contact"
  | "terminal"
  | "settings";

export interface AppDefinition {
  id: AppId;
  title: string;
  icon: LucideIcon;
  /** Tailwind-free CSS gradient used for the icon tile. */
  tint: string;
  defaultSize: { w: number; h: number };
  showOnDesktop: boolean;
}

export interface WindowState {
  /** AppId, or "project:<slug>" for project detail windows. */
  id: string;
  app: AppId | "project";
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
  closing: boolean;
  payload?: string;
}

export interface DesktopNotification {
  id: number;
  title: string;
  body: string;
}
