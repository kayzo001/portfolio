"use client";

import { useState } from "react";
import { Check, Copy, Mail, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/config/portfolio";
import { GithubIcon, LinkedinIcon, SectionTitle } from "./shared";

export function ContactApp() {
  const [copied, setCopied] = useState(false);
  const { email, location, availability, social } = profile;

  const copy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const rows = [
    social.github && { icon: <GithubIcon size={16} />, label: "GitHub", value: social.github.replace(/^https?:\/\/(www\.)?/, ""), href: social.github },
    social.linkedin && { icon: <LinkedinIcon size={16} />, label: "LinkedIn", value: social.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: social.linkedin },
  ].filter(Boolean) as { icon: React.ReactNode; label: string; value: string; href: string }[];

  return (
    <div className="anim-fade-up space-y-5 p-6">
      <div>
        <h2 className="text-xl font-semibold">Let&apos;s talk</h2>
        <p className="text-sm text-muted">Internships, collaborations or a question about my work — I&apos;d love to hear from you.</p>
      </div>

      {availability && (
        <p className="flex items-center gap-2 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3 py-2 text-sm text-emerald-400">
          <Sparkles size={14} /> {availability}
        </p>
      )}

      {email ? (
        <section>
          <SectionTitle>Email</SectionTitle>
          <div className="flex items-center gap-2 rounded-xl border border-line bg-panel-2 p-2 pl-3">
            <Mail size={16} className="text-accent" />
            <a href={`mailto:${email}`} className="min-w-0 flex-1 truncate text-sm hover:text-accent">
              {email}
            </a>
            <button onClick={copy} className="flex items-center gap-1.5 rounded-lg bg-accent/15 px-2.5 py-1.5 text-xs text-accent hover:bg-accent/25" aria-label="Copy email address">
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </section>
      ) : (
        <p className="rounded-xl border border-dashed border-line p-3 text-sm text-muted">Contact details will be added shortly.</p>
      )}

      {rows.length > 0 && (
        <section>
          <SectionTitle>Profiles</SectionTitle>
          <ul className="space-y-2">
            {rows.map((r) => (
              <li key={r.label}>
                <a href={r.href} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-line bg-panel-2 px-3 py-2.5 text-sm transition hover:border-accent/50">
                  {r.icon}
                  <span className="font-medium">{r.label}</span>
                  <span className="ml-auto truncate text-muted">{r.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {location && (
        <p className="flex items-center gap-2 text-sm text-muted">
          <MapPin size={14} /> {location}
        </p>
      )}
    </div>
  );
}
