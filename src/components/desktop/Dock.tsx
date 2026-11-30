"use client";

import { applications } from "@/config/applications";
import { useDesktop } from "@/stores/desktopStore";
import { AppTile } from "./DesktopIcon";

export function Dock() {
  const windows = useDesktop((s) => s.windows);
  const dockClick = useDesktop((s) => s.dockClick);

  return (
    <nav aria-label="Dock" className="absolute bottom-2 left-1/2 z-[9000] max-w-[calc(100%-16px)] -translate-x-1/2 sm:bottom-3">
      <ul className="app-scroll flex items-end gap-1.5 overflow-x-auto rounded-2xl border border-line bg-[color:var(--panel-2)]/60 px-2 pb-1.5 pt-2 shadow-2xl shadow-black/40 backdrop-blur-xl sm:gap-2 sm:px-3">
        {applications.map((app) => {
          const open = windows.some((w) => w.id === app.id && !w.closing);
          return (
            <li key={app.id} className="group relative flex shrink-0 flex-col items-center">
              <span className="pointer-events-none absolute -top-9 hidden whitespace-nowrap rounded-md border border-line bg-panel px-2 py-1 text-xs text-ink opacity-0 transition group-hover:opacity-100 sm:block">
                {app.title}
              </span>
              <button
                onClick={() => dockClick(app.id)}
                className="origin-bottom transition-transform duration-200 hover:-translate-y-1.5 hover:scale-[1.18] focus-visible:-translate-y-1"
                aria-label={`${app.title}${open ? " (open)" : ""}`}
              >
                <AppTile app={app} size={44} />
              </button>
              <span className={`mt-1 h-1 w-1 rounded-full transition ${open ? "bg-ink" : "bg-transparent"}`} aria-hidden />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
