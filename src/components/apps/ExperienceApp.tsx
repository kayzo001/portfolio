"use client";

import { Briefcase, MapPin } from "lucide-react";
import { experience } from "@/config/experience";
import { Chip, EmptyState, SectionTitle } from "./shared";

export function ExperienceApp() {
  if (!experience.length)
    return (
      <EmptyState icon={Briefcase} title="Experience coming soon">
        Professional experience will be listed here. I&apos;m currently open to AI / ML internship opportunities.
      </EmptyState>
    );

  return (
    <ol className="anim-fade-up relative space-y-8 p-6 pl-12 sm:p-8 sm:pl-14">
      <span className="absolute bottom-8 left-6 top-10 w-px bg-gradient-to-b from-accent/70 via-[color:var(--border)] to-transparent sm:left-8" aria-hidden />
      {experience.map((e) => (
        <li key={e.organization + e.start} className="relative">
          <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-panel" aria-hidden />
          <p className="text-xs tabular-nums text-muted">
            {e.start} — {e.end}
          </p>
          <h3 className="mt-0.5 text-lg font-semibold">{e.position}</h3>
          <p className="flex flex-wrap items-center gap-x-2 text-sm text-accent">
            {e.organization}
            {e.location && (
              <span className="inline-flex items-center gap-1 text-muted">
                <MapPin size={12} /> {e.location}
              </span>
            )}
          </p>
          {e.description && <p className="mt-2 leading-relaxed">{e.description}</p>}
          {e.responsibilities?.length ? (
            <div className="mt-3">
              <SectionTitle>Responsibilities</SectionTitle>
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {e.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {e.achievements?.length ? (
            <div className="mt-3">
              <SectionTitle>Achievements</SectionTitle>
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {e.achievements.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {e.technologies?.length ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {e.technologies.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
