import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import { SCENE } from "@/config/scene";
import { getMaterials, unitBox } from "./materials";
import { Box } from "./Box";
import { Monitor } from "./Monitor";

const { desk } = SCENE;
const TOP = desk.height;

/** Desk with monitor, keyboard, mouse, lamp, mug and notebook. */
export function Desk() {
  const m = getMaterials();
  const z = desk.z;
  const lx = desk.width / 2 - 0.06;
  const lz = desk.depth / 2 - 0.06;
  return (
    <group>
      <RoundedBox args={[desk.width, 0.045, desk.depth]} radius={0.012} smoothness={3} position={[0, TOP - 0.0225, z]} material={m.desk} castShadow receiveShadow />
      {/* sled-style metal frame */}
      {[-1, 1].map((sx) => (
        <group key={sx} position={[sx * lx, 0, z]}>
          {[-1, 1].map((sz) => (
            <Box key={sz} size={[0.04, TOP - 0.045, 0.04]} position={[0, (TOP - 0.045) / 2, sz * lz]} material={m.darkMetal} />
          ))}
          <Box size={[0.04, 0.03, desk.depth - 0.08]} position={[0, 0.015, 0]} material={m.darkMetal} />
          <Box size={[0.04, 0.04, desk.depth - 0.08]} position={[0, TOP - 0.065, 0]} material={m.darkMetal} />
        </group>
      ))}
      <Box size={[desk.width - 0.14, 0.06, 0.02]} position={[0, TOP - 0.075, z - lz]} material={m.darkMetal} />
      {/* hanging drawer */}
      <group position={[-0.45, TOP - 0.11, z + 0.02]}>
        <RoundedBox args={[0.5, 0.12, 0.6]} radius={0.01} smoothness={2} material={m.desk} castShadow />
        <Box size={[0.16, 0.012, 0.015]} position={[0, 0, 0.305]} material={m.brass} />
      </group>

      <Monitor />
      {/* felt desk mat under keyboard and mouse */}
      <RoundedBox args={[0.9, 0.004, 0.34]} radius={0.002} smoothness={2} position={[0.08, TOP + 0.002, -4.22]} material={m.felt} receiveShadow />
      <Keyboard position={[0, TOP + 0.004, -4.2]} />

      {/* mouse */}
      <mesh position={[0.36, TOP + 0.018, -4.21]} scale={[0.032, 0.016, 0.05]} material={m.plastic} castShadow>
        <sphereGeometry args={[1, 16, 12]} />
      </mesh>

      {/* book stack + succulent at the back right */}
      <group position={[0.5, TOP, -4.68]} rotation={[0, -0.2, 0]}>
        {[0, 1, 2].map((i) => (
          <Box key={i} size={[0.22 - i * 0.02, 0.035, 0.16 - i * 0.01]} position={[i * 0.006, 0.0175 + i * 0.035, 0]} rotation={[0, i * 0.12, 0]} material={m.books[(i * 3) % 8]} />
        ))}
      </group>
      <group position={[0.76, TOP, -4.6]}>
        <mesh position={[0, 0.035, 0]} material={m.ceramic} castShadow>
          <cylinderGeometry args={[0.04, 0.032, 0.07, 10]} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[Math.cos(i * 1.3) * 0.018, 0.085, Math.sin(i * 1.3) * 0.018]} rotation={[Math.cos(i) * 0.5, i, Math.sin(i) * 0.5]} scale={[0.018, 0.035, 0.018]} material={i % 2 ? m.leafLight : m.leaf}>
            <octahedronGeometry args={[1, 0]} />
          </mesh>
        ))}
      </group>

      {/* coffee mug */}
      <group position={[0.62, TOP, -4.36]}>
        <mesh position={[0, 0.05, 0]} material={m.ceramic} castShadow>
          <cylinderGeometry args={[0.04, 0.036, 0.1, 14]} />
        </mesh>
        <mesh position={[0, 0.092, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.035, 14]} />
          <meshStandardMaterial color="#2a1a10" roughness={0.2} />
        </mesh>
        <mesh position={[0.045, 0.05, 0]} material={m.ceramic}>
          <torusGeometry args={[0.024, 0.007, 6, 12]} />
        </mesh>
      </group>

      {/* notebook + pen */}
      <group position={[-0.42, TOP, -4.24]} rotation={[0, 0.25, 0]}>
        <Box size={[0.16, 0.012, 0.22]} position={[0, 0.006, 0]} material={m.books[0]} />
        <Box size={[0.15, 0.004, 0.21]} position={[0.004, 0.014, 0]} material={m.paper} />
        <mesh position={[0.1, 0.008, 0]} rotation={[Math.PI / 2, 0, 0.1]} material={m.metal}>
          <cylinderGeometry args={[0.005, 0.005, 0.15, 6]} />
        </mesh>
      </group>

      <DeskLamp position={[-0.66, TOP, -4.62]} />
    </group>
  );
}

function Keyboard({ position }: { position: [number, number, number] }) {
  const m = getMaterials();
  const ref = useRef<THREE.InstancedMesh>(null);
  const keys = useMemo(() => {
    const out: [number, number, number, number][] = []; // x, z, width, rowIndex
    const rows = 5;
    for (let r = 0; r < rows; r++) {
      const cols = r === 4 ? 1 : 14;
      for (let c = 0; c < cols; c++) {
        if (r === 4) out.push([0, -0.05 + r * 0.025, 0.2, r]);
        else out.push([-0.2 + c * 0.0305 + (r % 2) * 0.008, -0.05 + r * 0.025, 0.026, r]);
      }
    }
    return out;
  }, []);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const o = new THREE.Object3D();
    keys.forEach(([x, z, w], i) => {
      o.position.set(x, 0.019, z);
      o.scale.set(w, 0.008, 0.021);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [keys]);

  return (
    <group position={position}>
      <RoundedBox args={[0.44, 0.016, 0.15]} radius={0.006} smoothness={2} position={[0, 0.008, 0]} material={m.plastic} castShadow />
      <instancedMesh ref={ref} args={[unitBox, m.keycap, keys.length]} />
    </group>
  );
}

function DeskLamp({ position }: { position: [number, number, number] }) {
  const m = getMaterials();
  return (
    <group position={position}>
      <mesh position={[0, 0.012, 0]} material={m.darkMetal} castShadow>
        <cylinderGeometry args={[0.075, 0.085, 0.024, 16]} />
      </mesh>
      <Box size={[0.018, 0.34, 0.018]} position={[0.04, 0.18, 0.04]} rotation={[0.25, 0, -0.25]} material={m.darkMetal} />
      <mesh position={[0.08, 0.345, 0.08]} material={m.brass}>
        <sphereGeometry args={[0.018, 12, 10]} />
      </mesh>
      <Box size={[0.018, 0.3, 0.018]} position={[0.14, 0.4, 0.13]} rotation={[0.9, 0, -0.9]} material={m.darkMetal} />
      <group position={[0.24, 0.43, 0.22]} rotation={[0.5, 0, -0.5]}>
        <mesh material={m.darkMetal} castShadow>
          <coneGeometry args={[0.078, 0.125, 24, 1, true]} />
        </mesh>
        <mesh position={[0, -0.003, 0]} material={m.lampShade}>
          <coneGeometry args={[0.074, 0.12, 24, 1, true]} />
        </mesh>
        <mesh position={[0, -0.03, 0]} material={m.bulb}>
          <sphereGeometry args={[0.025, 10, 8]} />
        </mesh>
      </group>
      <pointLight position={[0.25, 0.36, 0.24]} color="#ffc98a" intensity={2.8} distance={3} decay={2} />
    </group>
  );
}
