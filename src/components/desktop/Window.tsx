"use client";

import { useEffect, useRef, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { Maximize2, Minimize2, Minus, X } from "lucide-react";
import { useDesktop } from "@/stores/desktopStore";
import { useIsMobile } from "@/hooks/useIsMobile";
import type { WindowState } from "@/types/desktop";

type Drag = { kind: "move" | "e" | "s" | "se"; px: number; py: number; x: number; y: number; w: number; h: number };

/** A draggable, resizable application window. Phones get a fixed full-screen sheet. */
export function Window({ win, children }: { win: WindowState; children: ReactNode }) {
  const { close, focus, toggleMinimize, toggleMaximize, move, resize } = useDesktop.getState();
  const mobile = useIsMobile();
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const isTop = useDesktop((s) => s.zTop === win.z);
  const full = mobile || win.maximized;

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);

  const start = (kind: Drag["kind"]) => (e: RPointerEvent) => {
    if (full && kind !== "move") return;
    if (full || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { kind, px: e.clientX, py: e.clientY, x: win.x, y: win.y, w: win.w, h: win.h };
  };
  const onMove = (e: RPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.px;
    const dy = e.clientY - d.py;
    if (d.kind === "move") move(win.id, d.x + dx, d.y + dy);
    else resize(win.id, d.kind === "s" ? d.w : d.w + dx, d.kind === "e" ? d.h : d.h + dy);
  };
  const end = () => (drag.current = null);
  const handlers = { onPointerMove: onMove, onPointerUp: end, onPointerCancel: end };

  const style = full
    ? { left: 0, top: 32, width: "100%", height: "calc(100% - 32px - 76px)", zIndex: win.z }
    : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z };

  const hidden = win.minimized || win.closing;

  return (
    <section
      ref={ref}
      role="dialog"
      aria-label={win.title}
      aria-hidden={win.minimized}
      tabIndex={-1}
      onPointerDown={() => focus(win.id)}
      onFocus={() => focus(win.id)}
      className={`win-enter pointer-events-auto absolute flex flex-col overflow-hidden border border-line bg-panel shadow-2xl outline-none transition-[opacity,scale,translate] duration-200 ${
        full ? (mobile ? "rounded-none" : "rounded-none border-x-0") : "rounded-xl"
      } ${isTop ? "shadow-black/50" : "shadow-black/25"} ${hidden ? "!pointer-events-none scale-95 opacity-0" : ""} ${win.minimized ? "translate-y-[40vh]" : ""}`}
      style={style}
    >
      <header
        onPointerDown={start("move")}
        {...handlers}
        onDoubleClick={() => !mobile && toggleMaximize(win.id)}
        className={`flex h-10 shrink-0 items-center gap-2 border-b border-line px-3 ${full ? "" : "cursor-grab active:cursor-grabbing"} ${
          isTop ? "bg-panel-2" : "bg-panel-2/60"
        }`}
        style={{ touchAction: "none" }}
      >
        <div className="flex items-center gap-1.5">
          <button onClick={() => close(win.id)} aria-label={`Close ${win.title}`} className="group grid h-3.5 w-3.5 place-items-center rounded-full bg-[#ff6b6b] max-sm:h-6 max-sm:w-6">
            <X size={9} className="opacity-0 group-hover:opacity-100 max-sm:opacity-100" strokeWidth={3} color="#5a1010" />
          </button>
          {!mobile && (
            <>
              <button onClick={() => toggleMinimize(win.id)} aria-label={`Minimise ${win.title}`} className="group grid h-3.5 w-3.5 place-items-center rounded-full bg-[#f5c451]">
                <Minus size={9} className="opacity-0 group-hover:opacity-100" strokeWidth={3} color="#6b4a00" />
              </button>
              <button
                onClick={() => toggleMaximize(win.id)}
                aria-label={win.maximized ? `Restore ${win.title}` : `Maximise ${win.title}`}
                className="group grid h-3.5 w-3.5 place-items-center rounded-full bg-[#5fd18a]"
              >
                {win.maximized ? (
                  <Minimize2 size={8} className="opacity-0 group-hover:opacity-100" strokeWidth={3} color="#0c4a23" />
                ) : (
                  <Maximize2 size={8} className="opacity-0 group-hover:opacity-100" strokeWidth={3} color="#0c4a23" />
                )}
              </button>
            </>
          )}
        </div>
        <h2 className="pointer-events-none flex-1 truncate text-center text-[13px] font-medium text-muted">{win.title}</h2>
        <span className="w-12" aria-hidden />
      </header>
      <div className="app-scroll relative min-h-0 flex-1 overflow-auto select-text">{children}</div>
      {!full && (
        <>
          <div onPointerDown={start("e")} {...handlers} className="absolute right-0 top-10 h-[calc(100%-40px)] w-1.5 cursor-ew-resize" style={{ touchAction: "none" }} aria-hidden />
          <div onPointerDown={start("s")} {...handlers} className="absolute bottom-0 left-0 h-1.5 w-full cursor-ns-resize" style={{ touchAction: "none" }} aria-hidden />
          <div onPointerDown={start("se")} {...handlers} className="absolute bottom-0 right-0 h-4 w-4 cursor-nwse-resize" style={{ touchAction: "none" }} aria-label="Resize" />
        </>
      )}
    </section>
  );
}
