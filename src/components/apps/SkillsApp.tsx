"use client";

import { useState } from "react";
import { Boxes, Brain, ChartLine, Code2, Cpu, Database, Network, Rocket, Sigma, Users, Wrench, type LucideIcon } from "lucide-react";
import { skillCategories } from "@/config/skills";

/** Icon names usable in config/skills.ts. */
const icons: Record<string, LucideIcon> = { Code2, Brain, Sigma, Network, ChartLine, Database, Wrench, Boxes, Rocket, Users };

export function SkillsApp() {
  const cats = skillCategories.filter((c) => c.skills.length);
  const [selected, setSelected] = useState<string>("all");
  const shown = selected === "all" ? cats : cats.filter((c) => c.id === selected);

  return (
    <div className="anim-fade-up p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap gap-1.5" role="group" aria-label="Filter skill categories">
        {[{ id: "all", title: "All" }, ...cats].map((c) => (
          <button
            key={c.id}
            onClick={() => setSelected(c.id)}
            aria-pressed={selected === c.id}
            className={`rounded-full border px-3 py-1 text-xs transition ${selected === c.id ? "border-accent/60 bg-accent/15 text-accent" : "border-line text-muted hover:text-ink"}`}
          >
            {c.title}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {shown.map((c) => {
          const Icon = icons[c.icon] ?? Cpu;
          return (
            <section key={c.id} className="rounded-xl border border-line bg-panel-2 p-4">
              <header className="mb-3 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/15 text-accent">
                  <Icon size={18} />
                </span>
                <div>
                  <h3 className="font-medium">{c.title}</h3>
                  <p className="text-xs text-muted">{c.description}</p>
                </div>
              </header>
              <ul className="flex flex-wrap gap-2">
                {c.skills.map((s) => (
                  <li key={s.name} className="flex items-center gap-2 rounded-lg border border-line bg-panel px-2.5 py-1.5 text-sm" title={s.note}>
                    <span className="grid h-5 w-5 place-items-center rounded bg-gradient-to-br from-accent/70 to-[#3b2a8a] text-[10px] font-semibold text-white" aria-hidden>
                      {s.name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}
                    </span>
                    {s.name}
                    {s.note && <span className="text-xs text-muted">· {s.note}</span>}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
