"use client";

import type { ReactNode } from "react";
import { DoorOpen, RotateCcw } from "lucide-react";
import { accentColors, wallpapers } from "@/config/themes";
import { useSettings } from "@/stores/settingsStore";
import { useDesktop } from "@/stores/desktopStore";
import { restartIntro, useExperience } from "@/stores/experienceStore";
import { linkButton } from "./shared";

function Row({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-3.5 last:border-0">
      <div>
        <p className="text-sm font-medium">{label}</p>
        {hint && <p className="text-xs text-muted">{hint}</p>}
      </div>
      {children}
    </div>
  );
}

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={`relative h-6 w-11 rounded-full transition ${on ? "bg-accent" : "bg-[color:var(--muted)]/30"}`}
    >
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
    </button>
  );
}

export function SettingsApp() {
  const s = useSettings();
  const webgl = useExperience((x) => x.webgl);
  const notify = useDesktop((x) => x.notify);

  return (
    <div className="anim-fade-up p-5 sm:p-6">
      <h3 className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Appearance</h3>
      <div className="mb-6 rounded-xl border border-line bg-panel-2 px-4">
        <Row label="Wallpaper">
          <div className="flex gap-2" role="radiogroup" aria-label="Wallpaper">
            {wallpapers.map((w) => (
              <button
                key={w.id}
                role="radio"
                aria-checked={s.wallpaper === w.id}
                onClick={() => s.set({ wallpaper: w.id })}
                className={`rounded-lg border px-3 py-1.5 text-xs transition ${s.wallpaper === w.id ? "border-accent bg-accent/15 text-accent" : "border-line text-muted hover:text-ink"}`}
              >
                {w.label}
              </button>
            ))}
          </div>
        </Row>
        <Row label="Theme">
          <div className="flex gap-2" role="radiogroup" aria-label="Theme">
            {(["dark", "light"] as const).map((t) => (
              <button
                key={t}
                role="radio"
                aria-checked={s.theme === t}
                onClick={() => s.set({ theme: t })}
                className={`rounded-lg border px-3 py-1.5 text-xs capitalize transition ${s.theme === t ? "border-accent bg-accent/15 text-accent" : "border-line text-muted hover:text-ink"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </Row>
        <Row label="Accent colour">
          <div className="flex gap-2" role="radiogroup" aria-label="Accent colour">
            {accentColors.map((c) => (
              <button
                key={c.id}
                role="radio"
                aria-checked={s.accent === c.value}
                aria-label={c.label}
                onClick={() => s.set({ accent: c.value })}
                className={`h-7 w-7 rounded-full ring-offset-2 ring-offset-[color:var(--panel-2)] transition ${s.accent === c.value ? "ring-2 ring-ink" : ""}`}
                style={{ background: c.value }}
              />
            ))}
          </div>
        </Row>
      </div>

      <h3 className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Sound & motion</h3>
      <div className="mb-6 rounded-xl border border-line bg-panel-2 px-4">
        <Row label="Sound" hint="Ambient rain, door and keyboard sounds. Off by default.">
          <Toggle label="Sound" on={s.sound} onChange={(v) => s.set({ sound: v })} />
        </Row>
        <Row label="Ambient volume">
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={s.ambientVolume}
            onChange={(e) => s.set({ ambientVolume: Number(e.target.value) })}
            disabled={!s.sound}
            aria-label="Ambient volume"
            className="w-40 accent-[color:var(--accent)] disabled:opacity-40"
          />
        </Row>
        <Row label="Animated wallpaper">
          <Toggle label="Animated wallpaper" on={s.animatedWallpaper} onChange={(v) => s.set({ animatedWallpaper: v })} />
        </Row>
        <Row label="Reduce motion" hint="Minimises animations; the 3D intro is skipped on your next visit.">
          <Toggle label="Reduce motion" on={s.reducedMotion} onChange={(v) => s.set({ reducedMotion: v })} />
        </Row>
      </div>

      <div className="flex flex-wrap gap-2">
        {webgl && (
          <button className={linkButton} onClick={restartIntro}>
            <DoorOpen size={14} /> Restart introduction
          </button>
        )}
        <button
          className={linkButton}
          onClick={() => {
            s.reset();
            notify("Preferences reset", "Desktop settings are back to their defaults.");
          }}
        >
          <RotateCcw size={14} /> Reset preferences
        </button>
      </div>
    </div>
  );
}
