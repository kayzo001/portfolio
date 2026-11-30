"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useExperience } from "@/stores/experienceStore";
import { useSettings } from "@/stores/settingsStore";
import { useDesktop } from "@/stores/desktopStore";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { profile } from "@/config/portfolio";
import { Wallpaper } from "./Wallpaper";
import { StatusBar } from "./StatusBar";
import { DesktopIcons } from "./DesktopIcon";
import { Dock } from "./Dock";
import { WindowManager } from "./WindowManager";
import { Notifications } from "./Notification";

/** ALAE OS. Rendered from the start so the monitor in the room shows the very same desktop. */
export function Desktop() {
  const theme = useSettings((s) => s.theme);
  const accent = useSettings((s) => s.accent);
  const reduced = useReducedMotion();
  const active = useExperience((s) => s.active);
  const notify = useDesktop((s) => s.notify);
  const welcomed = useRef(false);

  useEffect(() => {
    if (!active || welcomed.current) return;
    welcomed.current = true;
    const t = setTimeout(() => notify("Welcome to ALAE OS", `You're inside ${profile.name}'s computer. Open any app to explore.`), 600);
    return () => clearTimeout(t);
  }, [active, notify]);

  return (
    <div
      data-theme={theme}
      className={`absolute inset-0 select-none overflow-hidden bg-deskbg text-ink ${reduced ? "reduce-motion" : ""}`}
      style={{ "--accent": accent } as CSSProperties}
    >
      <Wallpaper />
      <DesktopIcons />
      <WindowManager />
      <StatusBar />
      <Dock />
      <Notifications />

      {/* Monitor boot sequence; both layers sit at opacity 0 once the desktop is live. */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center bg-[#0d0e1a]" style={{ opacity: "var(--boot, 0)" }} aria-hidden>
        <div className="flex flex-col items-center gap-5">
          <div className="text-[clamp(28px,5vw,64px)] font-semibold tracking-[0.3em] text-[#E1DFFF]">ALAE OS</div>
          <div className="h-1 w-[min(40vw,320px)] overflow-hidden rounded-full bg-white/10">
            <div className="h-full origin-left rounded-full bg-[#9372FF]" style={{ transform: "scaleX(var(--boot-progress, 0))" }} />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[#050509]" style={{ opacity: "var(--screen-off, 0)" }} aria-hidden />
    </div>
  );
}
