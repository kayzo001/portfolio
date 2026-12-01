import type { Metadata, Viewport } from "next";
import { profile } from "@/config/portfolio";
import "./globals.css";

const title = `${profile.name} — ${profile.title}`;
const description = `${profile.name}: ${profile.tagline} Step through the door into ALAE OS, an interactive AI/ML portfolio.`;

export const metadata: Metadata = {
  // Vercel sets the production domain at build time, so renaming the domain needs no code change.
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, type: "website", url: "/" },
  twitter: { card: "summary_large_image", title, description },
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
