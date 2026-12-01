import type { Metadata, Viewport } from "next";
import { profile } from "@/config/portfolio";
import "./globals.css";

const title = `${profile.name} — ${profile.title}`;
const description = `${profile.name}: ${profile.tagline} Step through the door into ALAE OS, an interactive AI/ML portfolio.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-neon-gamma-50.vercel.app"),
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
