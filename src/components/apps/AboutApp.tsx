"use client";

import { FileText, Mail, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/config/portfolio";
import { useDesktop } from "@/stores/desktopStore";
import { Chip, GithubIcon, LinkedinIcon, SectionTitle, linkButton } from "./shared";

export function AboutApp() {
  const openApp = useDesktop((s) => s.openApp);
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <div className="anim-fade-up">
      <div className="relative overflow-hidden border-b border-line px-6 pb-6 pt-8 sm:px-8">
        <div className="absolute inset-0 opacity-60" style={{ background: "radial-gradient(60% 120% at 85% 0%, color-mix(in srgb, var(--accent) 35%, transparent), transparent 70%)" }} aria-hidden />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          {profile.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.photo} alt={profile.name} className="h-24 w-24 rounded-2xl object-cover ring-2 ring-accent/40" />
          ) : (
            <div className="grid h-24 w-24 place-items-center rounded-2xl bg-gradient-to-br from-accent to-[#3b2a8a] text-3xl font-semibold text-white ring-2 ring-accent/40" aria-hidden>
              {initials}
            </div>
          )}
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{profile.name}</h1>
            <p className="mt-0.5 font-medium text-accent">{profile.title}</p>
            <p className="mt-2 text-sm text-muted">{profile.tagline}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              {profile.availability && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {profile.availability}
                </span>
              )}
              {profile.location && (
                <span className="inline-flex items-center gap-1 text-muted">
                  <MapPin size={12} /> {profile.location}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-[1.4fr_1fr]">
        <section>
          <SectionTitle>Introduction</SectionTitle>
          <div className="space-y-3 text-[15px] leading-relaxed">
            {profile.introduction.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-5">
            <SectionTitle>Career objectives</SectionTitle>
            <p className="text-[15px] leading-relaxed">{profile.careerObjectives}</p>
          </div>
        </section>
        <aside className="space-y-5">
          <div className="rounded-xl border border-line bg-panel-2 p-4">
            <SectionTitle>Academic background</SectionTitle>
            <p className="text-sm">{profile.academicBackground}</p>
          </div>
          <div className="rounded-xl border border-line bg-panel-2 p-4">
            <SectionTitle>Interests</SectionTitle>
            <div className="flex flex-wrap gap-1.5">
              {profile.interests.map((i) => (
                <Chip key={i}>
                  <Sparkles size={10} className="mr-1 inline text-warm" />
                  {i}
                </Chip>
              ))}
            </div>
          </div>
          {profile.languages.length > 0 && (
            <div className="rounded-xl border border-line bg-panel-2 p-4">
              <SectionTitle>Languages</SectionTitle>
              <ul className="space-y-1 text-sm">
                {profile.languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {profile.social.github && (
              <a className={linkButton} href={profile.social.github} target="_blank" rel="noreferrer">
                <GithubIcon /> GitHub
              </a>
            )}
            {profile.social.linkedin && (
              <a className={linkButton} href={profile.social.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon /> LinkedIn
              </a>
            )}
            <button className={linkButton} onClick={() => openApp("resume")}>
              <FileText size={15} /> Resume
            </button>
            <button className={linkButton} onClick={() => openApp("contact")}>
              <Mail size={15} /> Contact
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
