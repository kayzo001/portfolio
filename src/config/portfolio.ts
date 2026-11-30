import type { Profile, ResumeConfig, Certification } from "@/types/portfolio";

/**
 * All personal information lives here. Empty strings are hidden in the UI,
 * so fill fields in as you have them.
 */
export const profile: Profile = {
  name: "Alae Bajoudi",
  title: "AI & Machine Learning Developer",
  tagline: "Master's student in AI — data science, machine learning, LLMs / RAG and computer vision, from raw data to deployed apps.",
  introduction: [
    "I'm Alae, a Master's student in Artificial Intelligence and Connected Objects at Ibn Tofaïl University in Kénitra. My profile is hybrid: data science, machine learning, LLMs / RAG and computer vision, built on an engineering background.",
    "I like running projects end to end — from raw data to a deployed application. Recently that meant a local RAG assistant that cites its sources, a photo-to-3D reconstruction app using Structure-from-Motion and Gaussian Splatting, and a real-time e-sports match outcome predictor.",
  ],
  academicBackground:
    "Master (M2) in Artificial Intelligence and Connected Objects, after a Bachelor of Excellence in Artificial Intelligence and Data Engineering — Faculty of Sciences, Ibn Tofaïl University, Kénitra.",
  interests: ["Machine Learning", "Deep Learning", "LLMs & RAG", "Computer Vision & 3D Vision", "Data Analysis & Visualization"],
  careerObjectives:
    "Join a team for a 6-month end-of-studies internship in Data Science / AI / Machine Learning, and grow into an engineer who takes models all the way from data to production.",
  availability: "Seeking a 6-month end-of-studies internship in Data Science / AI / ML — available early 2027",
  location: "Kénitra, Morocco · open to mobility in Morocco and abroad",
  email: "alae.bajoudi@uit.ac.ma",
  photo: "",
  languages: ["Arabic — native", "French — fluent", "English — fluent"],
  social: {
    github: "https://github.com/kayzo001",
    linkedin: "",
  },
};

export const resume: ResumeConfig = {
  file: "/resume/Alae_Bajoudi_CV.pdf",
  downloadName: "Alae_Bajoudi_CV.pdf",
};

export const certifications: Certification[] = [
  {
    name: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    date: "Oct. 2026",
    url: "https://www.credly.com/badges/91847d2f-4023-41dc-9462-178e6361610d/public_url",
  },
  {
    name: "Data Science Essentials with Python",
    issuer: "Cisco Networking Academy",
    date: "Oct. 2026",
    url: "https://www.credly.com/badges/19bda09d-0cc8-4b58-a788-15bb6826d29d/public_url",
  },
  { name: "HCIA-AI V4.0 Course (certificate of completion)", issuer: "Huawei ICT Academy", date: "Oct. 2026" },
];
