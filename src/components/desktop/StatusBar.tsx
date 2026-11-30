"use client";

import { useEffect, useState } from "react";
import { DoorOpen, Volume2, VolumeX } from "lucide-react";
import { returnToRoom, useExperience } from "@/stores/experienceStore";
import { useDesktop } from "@/stores/desktopStore";
import { useSettings } from "@/stores/settingsStore";

export function StatusBar() {
  const [now, setNow] = useState<Date | null>(null);
  const introDisabled = useExperience((s) => s.introDisabled);
  const sound = useSettings((s) => s.sound);
  const set = useSettings((s) => s.set);
  const focused = useDesktop((s) => {
    const open = s.windows.filter((w) => !w.minimized && !w.closing);
    return open.length ? open.reduce((a, b) => (a.z > b.z ? a : b)).title : "Desktop";
  });

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="absolute inset-x-0 top-0 z-[9000] flex h-8 items-center justify-between border-b border-line bg-[color:var(--panel-2)]/70 px-3 text-[13px] backdrop-blur-xl">
      <div className="flex min-w-0 items-center gap-4">
        <span className="font-semibold tracking-[0.2em] text-accent">ALAE OS</span>
        <span className="truncate text-muted">{focused}</span>
      </div>
      <div className="flex items-center gap-1 sm:gap-3">
        {!introDisabled && (
          <button onClick={() => returnToRoom()} className="flex items-center gap-1.5 rounded px-2 py-1 text-muted transition hover:bg-white/5 hover:text-ink" aria-label="Return to the room">
            <DoorOpen size={14} />
            <span className="hidden sm:inline">Back to room</span>
          </button>
        )}
        <button
          onClick={() => set({ sound: !sound })}
          className="rounded p-1.5 text-muted transition hover:bg-white/5 hover:text-ink"
          aria-label={sound ? "Turn sound off" : "Turn sound on"}
          aria-pressed={sound}
        >
          {sound ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </button>
        {now && (
          <time dateTime={now.toISOString()} className="flex gap-2 tabular-nums">
            <span className="hidden text-muted sm:inline">{now.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}</span>
            <span>{now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}</span>
          </time>
        )}
      </div>
    </header>
  );
}
