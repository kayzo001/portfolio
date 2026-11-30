"use client";

import { Volume2, VolumeX } from "lucide-react";
import { skipIntro } from "@/stores/experienceStore";
import { useDesktop } from "@/stores/desktopStore";
import { useSettings } from "@/stores/settingsStore";
import type { AppId } from "@/types/desktop";

const quickLinks: { app: AppId; label: string }[] = [
  { app: "about", label: "About" },
  { app: "projects", label: "Projects" },
  { app: "resume", label: "CV" },
  { app: "contact", label: "Contact" },
];

/** Always-available exit from the intro, with direct links for recruiters. */
export function SkipIntro() {
  const openApp = useDesktop((s) => s.openApp);
  const sound = useSettings((s) => s.sound);
  const set = useSettings((s) => s.set);

  const go = (app?: AppId) => {
    skipIntro();
    if (app) openApp(app);
  };

  return (
    <nav aria-label="Skip the introduction" className="fixed right-3 top-3 z-30 flex flex-wrap items-center justify-end gap-2 text-sm sm:right-5 sm:top-5">
      <button
        onClick={() => set({ sound: !sound })}
        className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-black/40 text-muted backdrop-blur transition hover:text-ink"
        aria-label={sound ? "Turn sound off" : "Turn sound on"}
        aria-pressed={sound}
      >
        {sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
      </button>
      <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/40 px-2 py-1 backdrop-blur md:flex">
        {quickLinks.map((l) => (
          <button key={l.app} onClick={() => go(l.app)} className="rounded-full px-2.5 py-1 text-muted transition hover:bg-white/5 hover:text-ink">
            {l.label}
          </button>
        ))}
      </div>
      <button
        onClick={() => go()}
        className="rounded-full border border-[color:var(--warm)]/40 bg-black/50 px-4 py-2 font-medium text-warm backdrop-blur transition hover:bg-[color:var(--warm)]/15"
      >
        Skip to portfolio →
      </button>
    </nav>
  );
}
