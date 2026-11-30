"use client";

import { useSettings } from "@/stores/settingsStore";

/** Original abstract wallpapers: layered gradients plus a few soft geometric shapes. */
export function Wallpaper() {
  const id = useSettings((s) => s.wallpaper);
  const animated = useSettings((s) => s.animatedWallpaper);
  const theme = useSettings((s) => s.theme);
  const light = theme === "light";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className={`absolute -inset-[6%] ${animated ? "wallpaper-drift" : ""}`}>
        {id === "aurora" && (
          <div
            className="absolute inset-0"
            style={{
              background: light
                ? "radial-gradient(60% 50% at 70% 30%, #cdbfff 0%, transparent 70%), radial-gradient(50% 50% at 20% 80%, #f3e3b8 0%, transparent 70%), #e7e5f6"
                : "radial-gradient(55% 45% at 72% 28%, rgba(147,114,255,0.45) 0%, transparent 70%), radial-gradient(45% 45% at 18% 82%, rgba(211,182,108,0.16) 0%, transparent 70%), radial-gradient(70% 60% at 50% 50%, #1d1f3d 0%, #15172E 75%)",
            }}
          />
        )}
        {id === "grid" && (
          <div
            className="absolute inset-0"
            style={{
              background: light
                ? "linear-gradient(rgba(29,27,51,.06) 1px, transparent 1px) 0 0/48px 48px, linear-gradient(90deg, rgba(29,27,51,.06) 1px, transparent 1px) 0 0/48px 48px, radial-gradient(60% 60% at 50% 40%, #d9d0ff, #e7e5f6)"
                : "linear-gradient(rgba(147,114,255,.07) 1px, transparent 1px) 0 0/48px 48px, linear-gradient(90deg, rgba(147,114,255,.07) 1px, transparent 1px) 0 0/48px 48px, radial-gradient(60% 60% at 50% 40%, #262a55, #15172E)",
            }}
          />
        )}
        {id === "dusk" && (
          <div
            className="absolute inset-0"
            style={{
              background: light
                ? "linear-gradient(180deg, #dcd6ff 0%, #f4e6c6 100%)"
                : "linear-gradient(180deg, #15172E 0%, #2a2350 55%, #4a3a4a 85%, #6b5a3e 100%)",
            }}
          />
        )}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="wp-a" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#9372FF" stopOpacity={light ? 0.25 : 0.22} />
              <stop offset="1" stopColor="#9372FF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wp-b" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#D3B66C" stopOpacity={light ? 0.25 : 0.14} />
              <stop offset="1" stopColor="#D3B66C" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="980,120 1420,360 1180,760 760,520" fill="url(#wp-a)" />
          <polygon points="220,620 520,480 640,860 300,920" fill="url(#wp-b)" />
          <circle cx="1240" cy="300" r="160" fill="none" stroke="#9372FF" strokeOpacity={light ? 0.25 : 0.14} strokeWidth="1.5" />
          <circle cx="1240" cy="300" r="240" fill="none" stroke="#9372FF" strokeOpacity={light ? 0.15 : 0.07} strokeWidth="1" />
          <g stroke="#E1DFFF" strokeOpacity={light ? 0.2 : 0.08} strokeWidth="1">
            <line x1="700" y1="260" x2="900" y2="380" />
            <line x1="900" y1="380" x2="860" y2="600" />
            <line x1="900" y1="380" x2="1100" y2="460" />
          </g>
          <g fill="#E1DFFF" fillOpacity={light ? 0.4 : 0.22}>
            <circle cx="700" cy="260" r="4" />
            <circle cx="900" cy="380" r="5" />
            <circle cx="860" cy="600" r="3.5" />
            <circle cx="1100" cy="460" r="4" />
          </g>
        </svg>
      </div>
      {/* soft vignette */}
      <div className="absolute inset-0" style={{ background: light ? "none" : "radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(5,5,12,0.55) 100%)" }} />
    </div>
  );
}
