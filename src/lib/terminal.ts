import { profile, resume } from "@/config/portfolio";
import { projects } from "@/config/projects";
import { skillCategories } from "@/config/skills";
import { experience } from "@/config/experience";
import { education } from "@/config/education";
import type { AppId } from "@/types/desktop";

/** Pure command interpreter for the simulated terminal. Nothing here touches a real OS. */
export type LineKind = "out" | "err" | "accent" | "muted" | "matrix";
export interface Line {
  kind: LineKind;
  text: string;
}
export interface CommandResult {
  lines: Line[];
  open?: AppId;
  url?: string;
  clear?: boolean;
  exit?: boolean;
}

const out = (text: string, kind: LineKind = "out"): Line => ({ kind, text });

const help: [string, string][] = [
  ["help", "list commands"],
  ["about", "who I am (opens About Me)"],
  ["projects", "list projects (opens Projects)"],
  ["skills", "technical skills"],
  ["experience", "work experience"],
  ["education", "education"],
  ["cv", "open my resume"],
  ["contact", "how to reach me"],
  ["github", "open GitHub profile"],
  ["linkedin", "open LinkedIn profile"],
  ["date", "current date and time"],
  ["whoami", "you, probably"],
  ["clear", "clear the screen (Ctrl+L)"],
  ["exit", "close the terminal"],
];

export const COMMANDS = [...help.map(([c]) => c), "coffee", "hello", "matrix", "secret", "sudo hire-me"];

export function runCommand(raw: string): CommandResult {
  const input = raw.trim().replace(/\s+/g, " ");
  const cmd = input.toLowerCase();
  if (!cmd) return { lines: [] };

  switch (cmd) {
    case "help":
      return { lines: [out("Available commands:", "accent"), ...help.map(([c, d]) => out(`  ${c.padEnd(12)} ${d}`)), out("Tip: Tab autocompletes, ↑/↓ browse history.", "muted")] };
    case "about":
      return { lines: [out(`${profile.name} — ${profile.title}`, "accent"), out(profile.tagline)], open: "about" };
    case "projects":
      return {
        lines: projects.length ? projects.map((p) => out(`  • ${p.title}  [${p.technologies.join(", ")}]`)) : [out("No projects published yet — they're on their way.", "muted")],
        open: "projects",
      };
    case "skills":
      return {
        lines: skillCategories.filter((c) => c.skills.length).map((c) => out(`  ${c.title.padEnd(24)} ${c.skills.map((s) => s.name).join(", ")}`)),
        open: "skills",
      };
    case "experience":
      return {
        lines: experience.length ? experience.map((e) => out(`  ${e.start}–${e.end}  ${e.position}${e.organization ? ` @ ${e.organization}` : ""}`)) : [out("Experience will be listed soon. Open to internships!", "muted")],
        open: "experience",
      };
    case "education":
      return {
        lines: education.length ? education.map((e) => out(`  ${e.start}–${e.end}  ${e.degree}, ${e.institution}`)) : [out(profile.academicBackground)],
        open: "education",
      };
    case "cv":
    case "resume":
      return { lines: [out(resume.file ? "Opening Resume.pdf…" : "CV not uploaded yet.", resume.file ? "out" : "muted")], open: "resume" };
    case "contact":
      return {
        lines: [
          profile.email ? out(`  email     ${profile.email}`) : out("  email     coming soon", "muted"),
          ...(profile.social.github ? [out(`  github    ${profile.social.github}`)] : []),
          ...(profile.social.linkedin ? [out(`  linkedin  ${profile.social.linkedin}`)] : []),
        ],
        open: "contact",
      };
    case "github":
    case "linkedin": {
      const url = profile.social[cmd];
      return url ? { lines: [out(`Opening ${url}…`)], url } : { lines: [out(`No ${cmd} link configured yet.`, "muted")] };
    }
    case "date":
      return { lines: [out(new Date().toString())] };
    case "whoami":
      return { lines: [out("visitor — curious, clearly has good taste in portfolios.")] };
    case "clear":
      return { lines: [], clear: true };
    case "exit":
      return { lines: [out("logout")], exit: true };
    case "coffee":
      return { lines: [out("      ( (", "accent"), out("       ) )", "accent"), out("    ........"), out("    |      |]"), out("    \\      /"), out("     `----'"), out("Brewing… ☕ Fuel for the next training run.", "muted")] };
    case "hello":
    case "hi":
      return { lines: [out(`Hello! 👋 I'm ${profile.name.split(" ")[0]}'s computer. Type 'help' to look around.`)] };
    case "matrix":
      return { lines: Array.from({ length: 8 }, () => out(matrixRow(), "matrix")).concat(out("Wake up, visitor… the gradients are descending.", "muted")) };
    case "secret":
      return { lines: [out("🔒 The best model is the one that ships.", "accent"), out("(also: the door was never locked)", "muted")] };
    case "sudo hire-me":
    case "sudo hire me":
      return {
        lines: [out("[sudo] password for recruiter: ********", "muted"), out("Access granted ✔", "accent"), out(`${profile.name} has been added to your shortlist. Opening contact details…`)],
        open: "contact",
      };
  }
  if (cmd.startsWith("sudo")) return { lines: [out("Nice try. Only 'sudo hire-me' works here. 😉", "err")] };
  return { lines: [out(`command not found: ${input.split(" ")[0]}. Type 'help' for a list of commands.`, "err")] };
}

function matrixRow() {
  const chars = "01アイウエオカキクケコサシスセソ";
  return Array.from({ length: 48 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

/** Longest completion shared by all commands starting with the input. */
export function autocomplete(input: string): string {
  const v = input.trimStart().toLowerCase();
  if (!v) return input;
  const matches = COMMANDS.filter((c) => c.startsWith(v));
  if (!matches.length) return input;
  let prefix = matches[0];
  for (const m of matches) while (!m.startsWith(prefix)) prefix = prefix.slice(0, -1);
  return matches.length === 1 ? prefix + " " : prefix;
}
