import { create } from "zustand";
import { persist } from "zustand/middleware";
import { accentColors, type WallpaperId } from "@/config/themes";

export interface Settings {
  wallpaper: WallpaperId;
  theme: "dark" | "light";
  accent: string;
  sound: boolean;
  ambientVolume: number; // 0..1
  animatedWallpaper: boolean;
  reducedMotion: boolean;
}

export const defaultSettings: Settings = {
  wallpaper: "aurora",
  theme: "dark",
  accent: accentColors[0].value,
  sound: false, // audio is always off until the visitor turns it on
  ambientVolume: 0.4,
  animatedWallpaper: true,
  reducedMotion: false,
};

interface SettingsStore extends Settings {
  set: (patch: Partial<Settings>) => void;
  reset: () => void;
}

export const useSettings = create<SettingsStore>()(
  persist(
    (set) => ({
      ...defaultSettings,
      set: (patch) => set(patch),
      reset: () => set(defaultSettings),
    }),
    {
      name: "alae-os-settings",
      // Never restore sound=on: audio must start from an explicit click in this visit.
      partialize: ({ set: _s, reset: _r, sound: _snd, ...rest }) => rest,
    },
  ),
);
