import type { ExperienceEntry } from "@/types/portfolio";

/** Most recent first. Empty = intentional empty state. */
export const experience: ExperienceEntry[] = [
  {
    organization: "", // not named on the CV — fill in if you want it shown
    position: "Video Editor & Content Manager",
    start: "Sept. 2024",
    end: "Sept. 2026",
    responsibilities: ["Edited videos and planned and published content across platforms."],
  },
  {
    organization: "Nexteer Automotive",
    position: "End-of-studies internship (DUT)",
    start: "Apr. 2024",
    end: "Jul. 2024",
    responsibilities: ["Automated a production clamp, including 3D modelling of the product and its components."],
  },
  {
    organization: "Indusagri Service",
    position: "Internship",
    start: "Jan. 2024",
    end: "Jun. 2024",
    responsibilities: ["Machining and milling of parts, and 3D modelling of mechanical parts for manufacturing."],
  },
];
