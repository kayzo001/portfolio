"use client";

import { Bell, X } from "lucide-react";
import { useDesktop } from "@/stores/desktopStore";

export function Notifications() {
  const items = useDesktop((s) => s.notifications);
  const dismiss = useDesktop((s) => s.dismiss);
  return (
    <div className="absolute right-3 top-11 z-[9500] flex w-[min(340px,calc(100%-24px))] flex-col gap-2" role="status" aria-live="polite">
      {items.map((n) => (
        <div key={n.id} className="anim-notif flex gap-3 rounded-xl border border-line bg-panel/90 p-3 shadow-xl shadow-black/30 backdrop-blur-xl">
          <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-accent/20 text-accent">
            <Bell size={14} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{n.title}</p>
            <p className="text-xs text-muted">{n.body}</p>
          </div>
          <button onClick={() => dismiss(n.id)} className="self-start rounded p-0.5 text-muted hover:text-ink" aria-label="Dismiss notification">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
