import type { Metadata, Viewport } from "next";
import { profile } from "@/config/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.title}`,
  description: `${profile.name}: ${profile.tagline} Step through the door into ALAE OS, an interactive AI/ML portfolio.`,
};

export const viewport: Viewport = {
  themeColor: "#0B0C11",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
