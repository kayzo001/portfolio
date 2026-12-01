import { ImageResponse } from "next/og";
import { profile } from "@/config/portfolio";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview card (LinkedIn, WhatsApp, X…): the lit door from the intro, plus name and title. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0B0C11", color: "#E1DFFF", fontFamily: "sans-serif" }}>
        {/* hallway glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: "radial-gradient(60% 80% at 78% 60%, rgba(211,182,108,0.22), transparent 70%), radial-gradient(50% 60% at 15% 10%, rgba(147,114,255,0.25), transparent 70%)",
          }}
        />
        {/* text */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 0 0 90px", width: 720 }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 8, color: "#9372FF" }}>ALAE OS</div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, marginTop: 18 }}>{profile.name}</div>
          <div style={{ display: "flex", fontSize: 36, color: "#D3B66C", marginTop: 8 }}>{profile.title}</div>
          <div style={{ display: "flex", fontSize: 24, color: "#AEA9CE", marginTop: 28, lineHeight: 1.4 }}>
            LLMs & RAG · Computer Vision · Machine Learning
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#AEA9CE", marginTop: 40 }}>Step through the door →</div>
        </div>
        {/* the door: frame, slab, warm light underneath */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", width: 400, paddingBottom: 60 }}>
          <div style={{ display: "flex", width: 250, height: 460, background: "#3a2e27", padding: 14, paddingBottom: 0 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", background: "#493A31", paddingTop: 34 }}>
              <div style={{ display: "flex", width: 110, height: 26, background: "#d3b66c", borderRadius: 3 }} />
              <div style={{ display: "flex", width: 150, height: 150, marginTop: 30, border: "3px solid #3a2e27" }} />
              <div style={{ display: "flex", width: "100%", justifyContent: "flex-end", paddingRight: 22, marginTop: 24 }}>
                <div style={{ display: "flex", width: 46, height: 10, background: "#c9a45c", borderRadius: 5 }} />
              </div>
              <div style={{ display: "flex", width: 150, height: 150, marginTop: 24, border: "3px solid #3a2e27" }} />
            </div>
          </div>
          <div style={{ display: "flex", width: 300, height: 16, background: "linear-gradient(#ffd28c, transparent)", opacity: 0.8 }} />
        </div>
      </div>
    ),
    size,
  );
}
