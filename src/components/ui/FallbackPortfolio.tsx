import { profile, resume, certifications } from "@/config/portfolio";
import { projects } from "@/config/projects";
import { skillCategories } from "@/config/skills";
import { experience } from "@/config/experience";
import { education } from "@/config/education";

/**
 * The whole portfolio as plain semantic HTML. Visually hidden (the desktop
 * shows the same content), but always available to screen readers, search
 * engines and visitors without JavaScript.
 */
export function FallbackPortfolio() {
  const { social } = profile;
  return (
    <article className="sr-only" aria-label={`${profile.name} portfolio (text version)`}>
      <h1>
        {profile.name} — {profile.title}
      </h1>
      <p>{profile.tagline}</p>
      <section>
        <h2>About</h2>
        {profile.introduction.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p>{profile.academicBackground}</p>
        <p>{profile.careerObjectives}</p>
        {profile.availability && <p>{profile.availability}</p>}
        {profile.languages.length > 0 && <p>Languages: {profile.languages.join(", ")}</p>}
      </section>
      <section>
        <h2>Projects</h2>
        {projects.length === 0 ? (
          <p>Projects are being documented and will appear here soon.</p>
        ) : (
          <ul>
            {projects.map((p) => (
              <li key={p.slug}>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <p>Technologies: {p.technologies.join(", ")}</p>
                {p.links.github && <a href={p.links.github}>Source code</a>}
              </li>
            ))}
          </ul>
        )}
      </section>
      <section>
        <h2>Skills</h2>
        {skillCategories
          .filter((c) => c.skills.length)
          .map((c) => (
            <div key={c.id}>
              <h3>{c.title}</h3>
              <p>{c.skills.map((s) => s.name).join(", ")}</p>
            </div>
          ))}
      </section>
      {experience.length > 0 && (
        <section>
          <h2>Experience</h2>
          {experience.map((e) => (
            <div key={e.organization + e.start}>
              <h3>
                {e.position}
                {e.organization && `, ${e.organization}`} ({e.start} – {e.end})
              </h3>
              {e.description && <p>{e.description}</p>}
            </div>
          ))}
        </section>
      )}
      {education.length > 0 && (
        <section>
          <h2>Education</h2>
          {education.map((e) => (
            <p key={e.institution + e.start}>
              {e.degree} in {e.field}, {e.institution} ({e.start} – {e.end})
            </p>
          ))}
        </section>
      )}
      {certifications.length > 0 && (
        <section>
          <h2>Certifications</h2>
          <ul>
            {certifications.map((c) => (
              <li key={c.name}>
                {c.name} — {c.issuer}
              </li>
            ))}
          </ul>
        </section>
      )}
      <section>
        <h2>Contact</h2>
        {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
        {social.github && <a href={social.github}>GitHub</a>}
        {social.linkedin && <a href={social.linkedin}>LinkedIn</a>}
        {resume.file && <a href={resume.file}>Download CV (PDF)</a>}
      </section>
    </article>
  );
}
