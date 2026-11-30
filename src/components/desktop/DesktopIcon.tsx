"use client";

import { applications } from "@/config/applications";
import { useDesktop } from "@/stores/desktopStore";
import type { AppDefinition } from "@/types/desktop";

export function AppTile({ app, size = 52 }: { app: AppDefinition; size?: number }) {
  const Icon = app.icon;
  return (
    <span
      className="grid place-items-center rounded-[22%] text-white shadow-lg shadow-black/30 ring-1 ring-white/15"
      style={{ background: app.tint, width: size, height: size }}
      aria-hidden
    >
      <Icon size={size * 0.46} strokeWidth={1.75} />
    </span>
  );
}

/** Desktop shortcuts: a column on large screens, a grid on phones. Single click/tap opens. */
export function DesktopIcons() {
  const openApp = useDesktop((s) => s.openApp);
  return (
    <nav
      aria-label="Desktop applications"
      className="absolute inset-x-3 top-12 grid grid-cols-4 content-start justify-items-center gap-y-5 sm:inset-x-auto sm:bottom-24 sm:left-4 sm:grid-flow-col sm:grid-cols-none sm:grid-rows-[repeat(auto-fill,96px)] sm:gap-x-2 sm:gap-y-1"
    >
      {applications
        .filter((a) => a.showOnDesktop)
        .map((app) => (
          <button
            key={app.id}
            onClick={() => openApp(app.id)}
            className="group flex w-20 flex-col items-center gap-1.5 rounded-lg p-1.5 transition hover:bg-white/5 focus-visible:bg-white/10"
          >
            <span className="transition group-hover:-translate-y-0.5">
              <AppTile app={app} />
            </span>
            <span className="max-w-full truncate rounded px-1 text-[12px] text-ink [text-shadow:0_1px_3px_rgba(0,0,0,.6)]">{app.title}</span>
          </button>
        ))}
    </nav>
  );
}
