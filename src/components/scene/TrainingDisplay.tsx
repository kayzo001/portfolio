import { useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState } from "@/stores/experienceStore";
import { getMaterials } from "./materials";
import { Box } from "./Box";

const CW = 512;
const CH = 300;

/** Wall screen slowly plotting loss/accuracy curves of an imaginary training run. */
export function TrainingDisplay({ position }: { position: [number, number, number] }) {
  const m = getMaterials();
  const { canvas, tex } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = CW;
    canvas.height = CH;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return { canvas, tex };
  }, []);
  const anim = useMemo(() => ({ t: 120, acc: 0 }), []);

  useEffect(() => {
    draw(canvas.getContext("2d")!, anim.t);
    tex.needsUpdate = true;
    return () => tex.dispose();
  }, [canvas, tex, anim]);

  useFrame((_, dt) => {
    if (scrollState.current < 0.25 || scrollState.current > 0.85) return;
    anim.acc += dt;
    if (anim.acc < 0.12) return; // ~8 fps redraw is plenty
    anim.acc = 0;
    anim.t = (anim.t + 1) % 260;
    draw(canvas.getContext("2d")!, anim.t);
    tex.needsUpdate = true;
  });

  return (
    <group position={position}>
      <Box size={[0.86, 0.52, 0.03]} position={[0, 0, 0]} material={m.plastic} />
      <mesh position={[0, 0, 0.017]}>
        <planeGeometry args={[0.8, 0.47]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

function draw(g: CanvasRenderingContext2D, t: number) {
  g.fillStyle = "#101226";
  g.fillRect(0, 0, CW, CH);
  g.strokeStyle = "rgba(174,169,206,0.12)";
  g.lineWidth = 1;
  for (let i = 1; i < 6; i++) {
    g.beginPath();
    g.moveTo(40, (i * CH) / 6);
    g.lineTo(CW - 20, (i * CH) / 6);
    g.stroke();
  }
  g.fillStyle = "#AEA9CE";
  g.font = "16px monospace";
  g.fillText(`epoch ${Math.floor(t / 13) + 1}/20`, 44, 26);
  const n = Math.max(2, t);
  const plot = (fn: (x: number) => number, color: string) => {
    g.strokeStyle = color;
    g.lineWidth = 3;
    g.beginPath();
    for (let i = 0; i < n; i++) {
      const x = 40 + (i / 260) * (CW - 60);
      const y = 40 + fn(i / 260) * (CH - 70);
      if (i) g.lineTo(x, y);
      else g.moveTo(x, y);
    }
    g.stroke();
  };
  plot((x) => 0.05 + 0.9 * Math.exp(-x * 4) + Math.sin(x * 90) * 0.015, "#9372FF");
  plot((x) => 0.95 - 0.8 * (1 - Math.exp(-x * 3.5)) + Math.sin(x * 70) * 0.01, "#D3B66C");
  g.fillStyle = "#9372FF";
  g.fillText("loss", CW - 120, 26);
  g.fillStyle = "#D3B66C";
  g.fillText("acc", CW - 60, 26);
}
