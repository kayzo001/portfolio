export interface SocialLinks {
  github?: string;
  linkedin?: string;
}

export interface Profile {
  name: string;
  title: string;
  /** Short one-liner shown under the name. */
  tagline: string;
  /** Paragraphs of personal introduction. */
  introduction: string[];
  academicBackground: string;
  interests: string[];
  careerObjectives: string;
  /** e.g. "Open to AI/ML internships — 2027". Empty string hides it. */
  availability: string;
  location: string;
  email: string;
  /** Path under /public, e.g. "/assets/profile.jpg". Empty hides the photo. */
  photo: string;
  /** Spoken languages, e.g. "French — fluent". */
  languages: string[];
  social: SocialLinks;
}

export interface ProjectLinkSet {
  github?: string;
  demo?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  /** One-paragraph summary for cards. */
  description: string;
  thumbnail?: string;
  technologies: string[];
  problem?: string;
  methodology?: string;
  dataset?: string;
  architecture?: string;
  results?: string[];
  screenshots?: string[];
  links: ProjectLinkSet;
  year?: string;
}

export interface Skill {
  name: string;
  /** Optional short note, e.g. "CNNs, transfer learning". */
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name, see components/apps/SkillsApp.tsx
  skills: Skill[];
}

export interface ExperienceEntry {
  organization: string;
  position: string;
  start: string;
  end: string; // "Present" allowed
  location?: string;
  description?: string;
  responsibilities?: string[];
  technologies?: string[];
  achievements?: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  field: string;
  start: string;
  end: string;
  location?: string;
  coursework?: string[];
  achievements?: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date?: string;
  url?: string;
}

export interface ResumeConfig {
  /** Path under /public, e.g. "/resume/Alae_Bajoudi_CV.pdf". null = not available yet. */
  file: string | null;
  downloadName: string;
}
