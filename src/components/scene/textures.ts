import * as THREE from "three";

export function canvasTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Seeded random so procedural textures look the same on every visit. */
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

/** Floor boards: 8 planks across (≈1.44 m), 2.4 m tall tile, staggered joints, per-board tone and grain. */
export function plankTexture() {
  const r = rng(11);
  return canvasTexture(1024, 1024, (g) => {
    const cols = 8;
    const w = 1024 / cols;
    for (let c = 0; c < cols; c++) {
      let y = -r() * 600;
      while (y < 1024) {
        const len = 380 + r() * 420;
        const tone = 170 + r() * 70;
        g.fillStyle = `rgb(${tone},${tone * 0.93},${tone * 0.86})`;
        g.fillRect(c * w, y, w, len);
        for (let i = 0; i < 14; i++) {
          const x = c * w + 4 + r() * (w - 8);
          g.strokeStyle = `rgba(70,40,20,${0.05 + r() * 0.1})`;
          g.lineWidth = 0.6 + r() * 1.8;
          g.beginPath();
          g.moveTo(x, y);
          g.bezierCurveTo(x + r() * 6 - 3, y + len * 0.33, x + r() * 6 - 3, y + len * 0.66, x + r() * 4 - 2, y + len);
          g.stroke();
        }
        g.fillStyle = "rgba(25,15,8,0.75)";
        g.fillRect(c * w, y + len - 2, w, 3);
        y += len;
      }
      g.fillStyle = "rgba(25,15,8,0.8)";
      g.fillRect(c * w, 0, 3, 1024);
    }
  });
}

/** Very soft plaster mottling so walls are not perfectly flat. */
export function plasterTexture() {
  const r = rng(5);
  return canvasTexture(256, 256, (g) => {
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 260; i++) {
      const v = 215 + r() * 40;
      g.fillStyle = `rgba(${v},${v},${v},0.3)`;
      g.beginPath();
      g.arc(r() * 256, r() * 256, 6 + r() * 26, 0, Math.PI * 2);
      g.fill();
    }
  });
}

/** Rug with a geometric border in the site palette. */
export function rugTexture() {
  return canvasTexture(512, 384, (g) => {
    g.fillStyle = "#2a2544";
    g.fillRect(0, 0, 512, 384);
    g.strokeStyle = "#d3b66c";
    g.lineWidth = 6;
    g.strokeRect(22, 22, 468, 340);
    g.strokeStyle = "#9372ff";
    g.lineWidth = 3;
    g.strokeRect(40, 40, 432, 304);
    g.fillStyle = "rgba(147,114,255,0.35)";
    for (let x = 60; x < 450; x += 40)
      for (let y = 60; y < 320; y += 40) {
        if ((x + y) % 80 !== 0) continue;
        g.beginPath();
        g.moveTo(x + 20, y);
        g.lineTo(x + 40, y + 20);
        g.lineTo(x + 20, y + 40);
        g.lineTo(x, y + 20);
        g.closePath();
        g.fill();
      }
  });
}

/** Hallway runner: dark with warm and violet side stripes, running along v. */
export function runnerTexture() {
  return canvasTexture(128, 512, (g) => {
    g.fillStyle = "#24203a";
    g.fillRect(0, 0, 128, 512);
    g.fillStyle = "#b89a55";
    g.fillRect(10, 0, 4, 512);
    g.fillRect(114, 0, 4, 512);
    g.fillStyle = "rgba(147,114,255,0.5)";
    g.fillRect(20, 0, 2, 512);
    g.fillRect(106, 0, 2, 512);
  });
}

/** Poster above the desk: contour plot of a loss surface with a gradient-descent path. */
export function posterTexture() {
  return canvasTexture(384, 512, (g) => {
    g.fillStyle = "#161830";
    g.fillRect(0, 0, 384, 512);
    for (let i = 1; i < 12; i++) {
      g.strokeStyle = `rgba(147,114,255,${0.08 + i * 0.03})`;
      g.lineWidth = 2;
      g.beginPath();
      g.ellipse(210, 230, i * 15, i * 10, -0.5, 0, Math.PI * 2);
      g.stroke();
    }
    const pts = [[60, 80], [110, 150], [150, 175], [178, 205], [196, 220], [206, 228], [210, 230]];
    g.strokeStyle = "#d3b66c";
    g.lineWidth = 3;
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.stroke();
    g.fillStyle = "#d3b66c";
    for (const [x, y] of pts) {
      g.beginPath();
      g.arc(x, y, 4, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = "#e1dfff";
    g.font = "600 30px Georgia, serif";
    g.fillText("gradient descent", 40, 440);
    g.fillStyle = "#aea9ce";
    g.font = "16px monospace";
    g.fillText("θ ← θ − η ∇L(θ)", 40, 470);
  });
}

/** Small abstract prints for the hallway walls. */
export function artTexture(seed: number, a: string, b: string) {
  const r = rng(seed);
  return canvasTexture(256, 320, (g) => {
    g.fillStyle = "#e8e2d6";
    g.fillRect(0, 0, 256, 320);
    for (let i = 0; i < 5; i++) {
      g.fillStyle = i % 2 ? a : b;
      g.globalAlpha = 0.55 + r() * 0.4;
      g.beginPath();
      g.arc(40 + r() * 176, 50 + r() * 220, 20 + r() * 50, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
  });
}

export function clockTexture() {
  return canvasTexture(256, 256, (g) => {
    g.fillStyle = "#e8e2d6";
    g.beginPath();
    g.arc(128, 128, 126, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#2b2116";
    for (let i = 0; i < 12; i++) {
      g.save();
      g.translate(128, 128);
      g.rotate((i / 12) * Math.PI * 2);
      g.fillRect(-2, -112, 4, i % 3 === 0 ? 18 : 9);
      g.restore();
    }
  });
}
