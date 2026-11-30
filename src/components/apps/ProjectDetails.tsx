"use client";

import { ArrowLeft, ArrowRight, ExternalLink, FileX } from "lucide-react";
import { projects } from "@/config/projects";
import { useDesktop } from "@/stores/desktopStore";
import { Chip, EmptyState, GithubIcon, SectionTitle, linkButton } from "./shared";

export function ProjectDetails({ slug }: { slug: string }) {
  const { openProject, close } = useDesktop.getState();
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];
  if (!p) return <EmptyState icon={FileX} title="Project not found" />;

  // Prev/next replaces this window with the neighbouring project.
  const go = (d: number) => {
    const n = projects[(i + d + projects.length) % projects.length];
    close(`project:${slug}`);
    openProject(n.slug, n.title);
  };

  const sections: [string, string | undefined][] = [
    ["Problem", p.problem],
    ["Methodology", p.methodology],
    ["Dataset", p.dataset],
    ["Model architecture", p.architecture],
  ];

  return (
    <article className="anim-fade-up">
      {p.thumbnail && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.thumbnail} alt={`${p.title} preview`} className="aspect-[21/9] w-full object-cover" />
      )}
      <div className="space-y-6 p-6 sm:p-8">
        <header>
          <p className="text-xs uppercase tracking-[0.18em] text-accent">
            {p.category}
            {p.year && ` · ${p.year}`}
          </p>
          <h1 className="mt-1 text-2xl font-semibold">{p.title}</h1>
          <p className="mt-2 leading-relaxed text-muted">{p.description}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.technologies.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.links.github && (
              <a className={linkButton} href={p.links.github} target="_blank" rel="noreferrer">
                <GithubIcon /> Repository
              </a>
            )}
            {p.links.demo && (
              <a className={linkButton} href={p.links.demo} target="_blank" rel="noreferrer">
                <ExternalLink size={15} /> Live demo
              </a>
            )}
          </div>
        </header>

        {sections
          .filter(([, v]) => v)
          .map(([title, v]) => (
            <section key={title}>
              <SectionTitle>{title}</SectionTitle>
              <p className="leading-relaxed">{v}</p>
            </section>
          ))}

        {p.results?.length ? (
          <section>
            <SectionTitle>Results</SectionTitle>
            <ul className="list-disc space-y-1 pl-5">
              {p.results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>
        ) : null}

        {p.screenshots?.length ? (
          <section>
            <SectionTitle>Screenshots</SectionTitle>
            <div className="grid gap-3 sm:grid-cols-2">
              {p.screenshots.map((s) => (
                <a key={s} href={s} target="_blank" rel="noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s} alt={`${p.title} screenshot`} className="rounded-lg border border-line" loading="lazy" />
                </a>
              ))}
            </div>
          </section>
        ) : null}

        {projects.length > 1 && (
          <nav className="flex justify-between border-t border-line pt-4" aria-label="Project navigation">
            <button className={linkButton} onClick={() => go(-1)}>
              <ArrowLeft size={14} /> Previous
            </button>
            <button className={linkButton} onClick={() => go(1)}>
              Next <ArrowRight size={14} />
            </button>
          </nav>
        )}
      </div>
    </article>
  );
}
