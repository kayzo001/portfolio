"use client";

import { useMemo, useState } from "react";
import { FolderOpen, FolderSearch, LayoutGrid, List, Search } from "lucide-react";
import { projects } from "@/config/projects";
import { useDesktop } from "@/stores/desktopStore";
import type { Project } from "@/types/portfolio";
import { Chip, EmptyState } from "./shared";

/** File-explorer style browser over config/projects.ts. */
export function ProjectsApp() {
  const openProject = useDesktop((s) => s.openProject);
  const [category, setCategory] = useState("All");
  const [tech, setTech] = useState("");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");

  const categories = useMemo(() => ["All", ...new Set(projects.map((p) => p.category))], []);
  const techs = useMemo(() => [...new Set(projects.flatMap((p) => p.technologies))].sort(), []);

  const visible = projects.filter((p) => {
    const q = query.trim().toLowerCase();
    return (
      (category === "All" || p.category === category) &&
      (!tech || p.technologies.includes(tech)) &&
      (!q || [p.title, p.description, ...p.technologies].join(" ").toLowerCase().includes(q))
    );
  });

  if (projects.length === 0)
    return (
      <EmptyState icon={FolderOpen} title="This folder is empty — for now">
        Projects are being documented and will appear here soon. In the meantime, the <b>Skills</b> and <b>Resume</b> apps show what I work with.
      </EmptyState>
    );

  const open = (p: Project) => openProject(p.slug, p.title);

  return (
    <div className="flex h-full min-h-0">
      <aside className="hidden w-44 shrink-0 border-r border-line bg-panel-2/60 p-3 sm:block">
        <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Categories</p>
        <ul className="space-y-0.5">
          {categories.map((c) => (
            <li key={c}>
              <button
                onClick={() => setCategory(c)}
                className={`w-full rounded-md px-2 py-1.5 text-left text-sm transition ${category === c ? "bg-accent/15 text-accent" : "text-ink hover:bg-white/5"}`}
                aria-pressed={category === c}
              >
                {c}
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2 border-b border-line p-3">
          <label className="relative min-w-[160px] flex-1">
            <span className="sr-only">Search projects</span>
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects"
              className="w-full rounded-lg border border-line bg-panel-2 py-1.5 pl-8 pr-3 text-sm outline-none focus:border-accent/60"
            />
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-line bg-panel-2 px-2 py-1.5 text-sm sm:hidden"
            aria-label="Category"
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select value={tech} onChange={(e) => setTech(e.target.value)} className="rounded-lg border border-line bg-panel-2 px-2 py-1.5 text-sm" aria-label="Filter by technology">
            <option value="">All technologies</option>
            {techs.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <div className="flex rounded-lg border border-line bg-panel-2 p-0.5" role="group" aria-label="View">
            {(["grid", "list"] as const).map((v) => (
              <button key={v} onClick={() => setView(v)} aria-pressed={view === v} aria-label={`${v} view`} className={`rounded-md p-1.5 ${view === v ? "bg-accent/20 text-accent" : "text-muted"}`}>
                {v === "grid" ? <LayoutGrid size={14} /> : <List size={14} />}
              </button>
            ))}
          </div>
        </div>

        <div className="app-scroll min-h-0 flex-1 overflow-auto p-4">
          {visible.length === 0 ? (
            <EmptyState icon={FolderSearch} title="No matching projects">
              Try another search or clear the filters.
            </EmptyState>
          ) : view === "grid" ? (
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
              {visible.map((p) => (
                <li key={p.slug}>
                  <button onClick={() => open(p)} className="group w-full overflow-hidden rounded-xl border border-line bg-panel-2 text-left transition hover:border-accent/50">
                    <Thumb p={p} className="aspect-video w-full" />
                    <div className="p-3">
                      <p className="font-medium group-hover:text-accent">{p.title}</p>
                      <p className="mt-1 line-clamp-2 text-xs text-muted">{p.description}</p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {p.technologies.slice(0, 3).map((t) => (
                          <Chip key={t}>{t}</Chip>
                        ))}
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="divide-y divide-[color:var(--border)]">
              {visible.map((p) => (
                <li key={p.slug}>
                  <button onClick={() => open(p)} className="flex w-full items-center gap-3 px-2 py-2.5 text-left hover:bg-white/5">
                    <Thumb p={p} className="h-10 w-16 shrink-0 rounded-md" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{p.title}</span>
                      <span className="block truncate text-xs text-muted">{p.technologies.join(" · ")}</span>
                    </span>
                    <span className="hidden text-xs text-muted sm:block">{p.category}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function Thumb({ p, className }: { p: Project; className: string }) {
  return p.thumbnail ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={p.thumbnail} alt="" className={`${className} object-cover`} loading="lazy" />
  ) : (
    <span className={`${className} block bg-gradient-to-br from-accent/40 to-[#15172E]`} aria-hidden />
  );
}
