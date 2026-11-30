import * as THREE from "three";
import { palette } from "@/config/themes";

/** One shared unit box; every boxy prop is this geometry scaled. Keeps draw setup cheap. */
export const unitBox = new THREE.BoxGeometry(1, 1, 1);

import { artTexture, canvasTexture, clockTexture, plankTexture, plasterTexture, posterTexture, rugTexture, runnerTexture } from "./textures";

/** Subtle vertical grain, tinted by the material colour. */
function woodTexture() {
  return canvasTexture(256, 256, (g) => {
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 90; i++) {
      const x = Math.random() * 256;
      g.strokeStyle = `rgba(60,35,20,${0.04 + Math.random() * 0.09})`;
      g.lineWidth = 0.5 + Math.random() * 2.5;
      g.beginPath();
      g.moveTo(x, 0);
      g.bezierCurveTo(x + Math.random() * 8 - 4, 85, x + Math.random() * 8 - 4, 170, x + Math.random() * 6 - 3, 256);
      g.stroke();
    }
  });
}

function nameplateTexture() {
  return canvasTexture(512, 128, (g) => {
    const grd = g.createLinearGradient(0, 0, 512, 128);
    grd.addColorStop(0, "#d9c38a");
    grd.addColorStop(1, "#a88a4e");
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 128);
    g.strokeStyle = "rgba(60,40,10,0.5)";
    g.lineWidth = 6;
    g.strokeRect(10, 10, 492, 108);
    g.fillStyle = "#2b2116";
    g.font = "600 54px Georgia, 'Times New Roman', serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("Alae Bajoudi", 256, 68);
  });
}

/** Framed neural-network illustration. */
function neuralNetTexture() {
  return canvasTexture(512, 384, (g) => {
    g.fillStyle = "#14162a";
    g.fillRect(0, 0, 512, 384);
    const layers = [4, 6, 6, 3];
    const pts = layers.map((n, li) =>
      Array.from({ length: n }, (_, i) => [70 + li * 124, 192 + (i - (n - 1) / 2) * 52] as const),
    );
    for (let l = 0; l < pts.length - 1; l++)
      for (const a of pts[l])
        for (const b of pts[l + 1]) {
          g.strokeStyle = `rgba(147,114,255,${0.12 + Math.random() * 0.3})`;
          g.lineWidth = 1.2;
          g.beginPath();
          g.moveTo(a[0], a[1]);
          g.lineTo(b[0], b[1]);
          g.stroke();
        }
    pts.flat().forEach(([x, y], i) => {
      g.fillStyle = i % 5 === 0 ? palette.warm : "#cbbcff";
      g.beginPath();
      g.arc(x, y, 10, 0, Math.PI * 2);
      g.fill();
    });
  });
}

function nightTexture() {
  return canvasTexture(256, 256, (g) => {
    const grd = g.createLinearGradient(0, 0, 0, 256);
    grd.addColorStop(0, "#0b0f24");
    grd.addColorStop(1, "#1d2147");
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 60; i++) {
      g.fillStyle = `rgba(255,255,255,${Math.random() * 0.7})`;
      g.fillRect(Math.random() * 256, Math.random() * 170, 1.5, 1.5);
    }
    g.fillStyle = "#e9e4ff";
    g.beginPath();
    g.arc(190, 60, 16, 0, Math.PI * 2);
    g.fill();
    // distant city silhouette
    g.fillStyle = "#090b18";
    for (let x = 0; x < 256; x += 18) {
      const h = 20 + Math.random() * 50;
      g.fillRect(x, 256 - h, 16, h);
    }
  });
}

/** Warm light pooling under the door, fading away from it. */
function glowTexture() {
  return canvasTexture(64, 64, (g) => {
    const grd = g.createLinearGradient(0, 0, 0, 64);
    grd.addColorStop(0, "rgba(255,210,140,0.85)");
    grd.addColorStop(1, "rgba(255,210,140,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
  });
}

const BOOK_COLORS = ["#5b3fd1", "#d3b66c", "#2b7f8e", "#a8406e", "#3b5fc4", "#8c88b0", "#493a31", "#e86a5b"];

let cache: ReturnType<typeof build> | null = null;

function build() {
  const wood = woodTexture();
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping;
  const planks = plankTexture();
  planks.wrapS = planks.wrapT = THREE.RepeatWrapping;
  // Box top faces map 0..1 across the whole floor, so repeat by size: one tile = 1.44 m × 2.4 m.
  const hallPlanks = planks.clone();
  hallPlanks.repeat.set(2.4 / 1.44, 6 / 2.4);
  const roomPlanks = planks.clone();
  roomPlanks.repeat.set(5.2 / 1.44, 5 / 2.4);
  const plaster = plasterTexture();

  const std = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...extra });
  // Colours above 1 push light sources past the bloom threshold.
  const glow = (color: string, k: number) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k) });

  return {
    hallWall: std("#2b3243", { map: plaster }),
    wainscot: std("#1b202d", { roughness: 0.6 }),
    roomWall: std("#272c3d", { map: plaster }),
    darkWall: std(palette.secondaryWall),
    ceiling: std("#171a24", { map: plaster }),
    hallFloor: std("#4a372c", { map: hallPlanks, roughness: 0.5 }),
    floor: std("#4a372c", { map: roomPlanks, roughness: 0.5 }),
    door: std(palette.door, { map: wood, roughness: 0.5 }),
    doorFrame: std("#3a2e27", { map: wood, roughness: 0.55 }),
    trim: std("#2a2731", { roughness: 0.7 }),
    desk: std(palette.desk, { map: wood, roughness: 0.42 }),
    darkMetal: std("#1c1d24", { roughness: 0.35, metalness: 0.7 }),
    metal: std("#d8d2e2", { roughness: 0.25, metalness: 0.85 }),
    brass: std("#c9a45c", { roughness: 0.3, metalness: 0.9 }),
    plastic: std("#15161c", { roughness: 0.4 }),
    keycap: std("#2c2e3a", { roughness: 0.6 }),
    fabric: std("#2e2a44", { roughness: 1 }),
    felt: std("#26233a", { roughness: 1 }),
    curtain: std("#3b3358", { roughness: 1, side: THREE.DoubleSide, flatShading: true }),
    ceramic: std("#e8e2d6", { roughness: 0.25 }),
    paper: std("#d9d2c2"),
    leaf: std("#3f6b4a", { flatShading: true, roughness: 0.7 }),
    leafLight: std("#5b8a5e", { flatShading: true, roughness: 0.7 }),
    pot: std("#b06a4b", { flatShading: true }),
    rug: std("#ffffff", { map: rugTexture(), roughness: 1 }),
    runner: std("#ffffff", { map: runnerTexture(), roughness: 1 }),
    lampShade: std(palette.warm, { emissive: palette.warm, emissiveIntensity: 0.25, side: THREE.DoubleSide, roughness: 0.6 }),
    bulb: glow("#fff1c9", 4),
    sconce: glow("#ffd9a0", 1.6),
    poster: new THREE.MeshStandardMaterial({ map: posterTexture(), roughness: 0.6 }),
    art: [artTexture(3, "#9372ff", "#d3b66c"), artTexture(9, "#2b7f8e", "#a8406e")].map((map) => new THREE.MeshStandardMaterial({ map, roughness: 0.7 })),
    clockFace: new THREE.MeshStandardMaterial({ map: clockTexture(), roughness: 0.4 }),
    nameplate: std("#cfc6b2", { map: nameplateTexture(), metalness: 0.2, roughness: 0.5 }),
    neuralNet: new THREE.MeshBasicMaterial({ map: neuralNetTexture() }),
    night: new THREE.MeshBasicMaterial({ map: nightTexture() }),
    glass: new THREE.MeshStandardMaterial({ color: "#8fa4ff", transparent: true, opacity: 0.08, roughness: 0.05 }),
    rain: new THREE.LineBasicMaterial({ color: "#9fb0ff", transparent: true, opacity: 0.35 }),
    doorGlow: new THREE.MeshBasicMaterial({ map: glowTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
    books: BOOK_COLORS.map((c) => std(c, { roughness: 0.75 })),
  };
}

/** Lazily created (needs `document`), then shared by every component. */
export function getMaterials() {
  if (!cache) cache = build();
  return cache;
}
