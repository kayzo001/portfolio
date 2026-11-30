"use client";

import { Award, GraduationCap } from "lucide-react";
import { education } from "@/config/education";
import { certifications, profile } from "@/config/portfolio";
import { Chip, EmptyState, SectionTitle } from "./shared";

export function EducationApp() {
  if (!education.length && !certifications.length)
    return (
      <EmptyState icon={GraduationCap} title="Education details coming soon">
        {profile.academicBackground}
      </EmptyState>
    );

  return (
    <div className="anim-fade-up space-y-6 p-6 sm:p-8">
      {education.map((e) => (
        <article key={e.institution + e.start} className="rounded-xl border border-line bg-panel-2 p-5">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
              <GraduationCap size={20} />
            </span>
            <div className="min-w-0">
              <p className="text-xs tabular-nums text-muted">
                {e.start} — {e.end}
                {e.location && ` · ${e.location}`}
              </p>
              <h3 className="text-lg font-semibold">{e.degree}</h3>
              <p className="text-sm text-accent">
                {e.field} · {e.institution}
              </p>
            </div>
          </div>
          {e.coursework?.length ? (
            <div className="mt-4">
              <SectionTitle>Relevant coursework</SectionTitle>
              <div className="flex flex-wrap gap-1.5">
                {e.coursework.map((c) => (
                  <Chip key={c}>{c}</Chip>
                ))}
              </div>
            </div>
          ) : null}
          {e.achievements?.length ? (
            <div className="mt-4">
              <SectionTitle>Achievements</SectionTitle>
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {e.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </article>
      ))}

      {certifications.length > 0 && (
        <section>
          <SectionTitle>Certifications</SectionTitle>
          <ul className="space-y-2">
            {certifications.map((c) => (
              <li key={c.name} className="flex items-center gap-3 rounded-lg border border-line bg-panel-2 px-3 py-2 text-sm">
                <Award size={16} className="text-warm" />
                <span className="flex-1">
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noreferrer" className="hover:text-accent">
                      {c.name}
                    </a>
                  ) : (
                    c.name
                  )}
                  <span className="text-muted"> — {c.issuer}</span>
                </span>
                {c.date && <span className="text-xs text-muted">{c.date}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
