import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { SCENE } from "@/config/scene";
import { scrollState } from "@/stores/experienceStore";
import { easeInOutCubic, range } from "@/lib/animation";
import { getMaterials } from "./materials";
import { Box } from "./Box";

const { door, phases } = SCENE;

/** Wooden door hinged on its left edge; swings into the room with scroll. */
export function Door() {
  const m = getMaterials();
  const pivot = useRef<THREE.Group>(null);

  useFrame(() => {
    const t = range(scrollState.current, phases.doorOpenStart, phases.doorOpenEnd);
    if (pivot.current) pivot.current.rotation.y = easeInOutCubic(t) * door.openAngle;
  });

  const cx = door.width / 2;
  const cy = door.height / 2 + 0.02;
  const face = door.thickness / 2;
  const pw = door.width - 0.24; // panel width

  return (
    <group ref={pivot} position={[door.hingeX, 0, 0]}>
      <Box size={[door.width, door.height, door.thickness]} position={[cx, cy, 0]} material={m.door} />
      {[1, -1].map((s) => (
        <group key={s}>
          {/* two raised panels, each framed by a thin moulding */}
          {[
            { y: 1.5, h: 0.74 },
            { y: 0.6, h: 0.86 },
          ].map(({ y, h }) => (
            <group key={y} position={[cx, y, s * face]}>
              <Box size={[pw - 0.06, h - 0.06, 0.008]} position={[0, 0, s * 0.004]} material={m.door} />
              <Box size={[pw, 0.02, 0.014]} position={[0, h / 2, s * 0.007]} material={m.doorFrame} />
              <Box size={[pw, 0.02, 0.014]} position={[0, -h / 2, s * 0.007]} material={m.doorFrame} />
              <Box size={[0.02, h, 0.014]} position={[pw / 2, 0, s * 0.007]} material={m.doorFrame} />
              <Box size={[0.02, h, 0.014]} position={[-pw / 2, 0, s * 0.007]} material={m.doorFrame} />
            </group>
          ))}
          {/* lever handle */}
          <group position={[door.width - 0.09, 1.02, s * face]}>
            <Box size={[0.045, 0.2, 0.008]} position={[0, -0.03, s * 0.004]} material={m.brass} />
            <mesh position={[0, 0, s * 0.03]} rotation={[Math.PI / 2, 0, 0]} material={m.brass} castShadow>
              <cylinderGeometry args={[0.011, 0.014, 0.05, 12]} />
            </mesh>
            <mesh position={[-0.055, 0, s * 0.056]} rotation={[0, 0, Math.PI / 2]} material={m.brass} castShadow>
              <capsuleGeometry args={[0.011, 0.1, 4, 10]} />
            </mesh>
            <mesh position={[0, -0.1, s * 0.01]} rotation={[Math.PI / 2, 0, 0]} material={m.darkMetal}>
              <cylinderGeometry args={[0.007, 0.007, 0.012, 10]} />
            </mesh>
          </group>
          {/* kick plate */}
          <Box size={[door.width - 0.1, 0.14, 0.003]} position={[cx, 0.1, s * (face + 0.0015)]} material={m.brass} />
        </group>
      ))}
      {/* hinges */}
      {[0.25, 1.06, 1.86].map((y) => (
        <mesh key={y} position={[0, y, -face]} material={m.brass}>
          <cylinderGeometry args={[0.009, 0.009, 0.1, 10]} />
        </mesh>
      ))}
      {/* peephole + personalised nameplate on the hallway side */}
      <mesh position={[cx, 1.62, face + 0.006]} rotation={[Math.PI / 2, 0, 0]} material={m.brass}>
        <cylinderGeometry args={[0.011, 0.011, 0.012, 14]} />
      </mesh>
      <mesh position={[cx, 1.96, face + 0.006]} material={m.nameplate}>
        <boxGeometry args={[0.3, 0.075, 0.006]} />
      </mesh>
    </group>
  );
}
