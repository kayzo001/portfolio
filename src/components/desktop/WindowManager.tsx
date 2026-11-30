"use client";

import type { ComponentType } from "react";
import { useDesktop } from "@/stores/desktopStore";
import type { AppId } from "@/types/desktop";
import { Window } from "./Window";
import { AboutApp } from "../apps/AboutApp";
import { ProjectsApp } from "../apps/ProjectsApp";
import { ProjectDetails } from "../apps/ProjectDetails";
import { SkillsApp } from "../apps/SkillsApp";
import { ExperienceApp } from "../apps/ExperienceApp";
import { EducationApp } from "../apps/EducationApp";
import { ResumeApp } from "../apps/ResumeApp";
import { ContactApp } from "../apps/ContactApp";
import { TerminalApp } from "../apps/TerminalApp";
import { SettingsApp } from "../apps/SettingsApp";

const apps: Record<AppId, ComponentType> = {
  about: AboutApp,
  projects: ProjectsApp,
  skills: SkillsApp,
  experience: ExperienceApp,
  education: EducationApp,
  resume: ResumeApp,
  contact: ContactApp,
  terminal: TerminalApp,
  settings: SettingsApp,
};

export function WindowManager() {
  const windows = useDesktop((s) => s.windows);
  return (
    <div className="pointer-events-none absolute inset-0">
      {windows.map((w) => {
        const App = w.app === "project" ? null : apps[w.app];
        return (
          <Window key={w.id} win={w}>
            {App ? <App /> : <ProjectDetails slug={w.payload!} />}
          </Window>
        );
      })}
    </div>
  );
}
