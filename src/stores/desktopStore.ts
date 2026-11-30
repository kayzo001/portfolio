import { create } from "zustand";
import { appById } from "@/config/applications";
import type { AppId, DesktopNotification, WindowState } from "@/types/desktop";

const TOP_BAR = 32;
const DOCK_SPACE = 84;
const MIN_W = 320;
const MIN_H = 220;

interface DesktopStore {
  windows: WindowState[];
  zTop: number;
  notifications: DesktopNotification[];
  openApp: (app: AppId) => void;
  openProject: (slug: string, title: string) => void;
  close: (id: string) => void;
  focus: (id: string) => void;
  toggleMinimize: (id: string) => void;
  toggleMaximize: (id: string) => void;
  move: (id: string, x: number, y: number) => void;
  resize: (id: string, w: number, h: number) => void;
  /** Dock click: open, restore, focus or minimise depending on state. */
  dockClick: (app: AppId) => void;
  notify: (title: string, body: string) => void;
  dismiss: (id: number) => void;
  closeAll: () => void;
}

/** Keep a window's title bar reachable inside the viewport. */
export function clampRect(x: number, y: number, w: number, h: number) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  w = Math.max(MIN_W, Math.min(w, vw - 16));
  h = Math.max(MIN_H, Math.min(h, vh - TOP_BAR - 16));
  x = Math.min(Math.max(x, 80 - w), vw - 80);
  y = Math.min(Math.max(y, TOP_BAR), vh - 48);
  return { x, y, w, h };
}

function cascade(count: number, w: number, h: number) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const x = Math.max(8, (vw - w) / 2 + (count % 6) * 28 - 60);
  const y = Math.max(TOP_BAR + 8, (vh - DOCK_SPACE - h) / 2 + (count % 6) * 24 - 30);
  return clampRect(x, y, w, h);
}

let notifId = 0;

export const useDesktop = create<DesktopStore>((set, get) => {
  const spawn = (win: Omit<WindowState, "x" | "y" | "w" | "h" | "z" | "minimized" | "maximized" | "closing">, size: { w: number; h: number }) => {
    const { windows, zTop } = get();
    const existing = windows.find((w) => w.id === win.id);
    if (existing) {
      set({
        windows: windows.map((w) => (w.id === win.id ? { ...w, minimized: false, closing: false, z: zTop + 1 } : w)),
        zTop: zTop + 1,
      });
      return;
    }
    const rect = cascade(windows.length, size.w, size.h);
    set({
      windows: [...windows, { ...win, ...rect, z: zTop + 1, minimized: false, maximized: false, closing: false }],
      zTop: zTop + 1,
    });
  };

  const patch = (id: string, p: Partial<WindowState>) =>
    set({ windows: get().windows.map((w) => (w.id === id ? { ...w, ...p } : w)) });

  return {
    windows: [],
    zTop: 10,
    notifications: [],

    openApp: (app) => spawn({ id: app, app, title: appById[app].title }, appById[app].defaultSize),
    openProject: (slug, title) => spawn({ id: `project:${slug}`, app: "project", title, payload: slug }, { w: 780, h: 600 }),

    close: (id) => {
      patch(id, { closing: true });
      // Let the close animation play before unmounting.
      setTimeout(() => set({ windows: get().windows.filter((w) => w.id !== id) }), 160);
    },
    focus: (id) => {
      const { zTop, windows } = get();
      if (windows.find((w) => w.id === id)?.z === zTop) return;
      set({ zTop: zTop + 1 });
      patch(id, { z: zTop + 1 });
    },
    toggleMinimize: (id) => {
      const w = get().windows.find((x) => x.id === id);
      if (!w) return;
      if (w.minimized) {
        set({ zTop: get().zTop + 1 });
        patch(id, { minimized: false, z: get().zTop });
      } else patch(id, { minimized: true });
    },
    toggleMaximize: (id) => {
      const w = get().windows.find((x) => x.id === id);
      if (w) patch(id, { maximized: !w.maximized });
    },
    move: (id, x, y) => {
      const w = get().windows.find((v) => v.id === id);
      if (w) patch(id, clampRect(x, y, w.w, w.h));
    },
    resize: (id, w, h) => {
      const win = get().windows.find((v) => v.id === id);
      if (win) patch(id, clampRect(win.x, win.y, w, h));
    },
    dockClick: (app) => {
      const { windows, zTop } = get();
      const w = windows.find((x) => x.id === app);
      if (!w) return get().openApp(app);
      if (w.minimized) return get().toggleMinimize(app);
      if (w.z === zTop) return patch(app, { minimized: true });
      get().focus(app);
    },
    notify: (title, body) => {
      const id = ++notifId;
      set({ notifications: [...get().notifications, { id, title, body }] });
      setTimeout(() => get().dismiss(id), 6000);
    },
    dismiss: (id) => set({ notifications: get().notifications.filter((n) => n.id !== id) }),
    closeAll: () => set({ windows: [] }),
  };
});
