import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { SCENE } from "@/config/scene";
import { scrollState } from "@/stores/experienceStore";
import { range } from "@/lib/animation";
import { getMaterials } from "./materials";
import { Box } from "./Box";

const { hallway, room, wallThickness: T, door, phases } = SCENE;
const hw = hallway.width / 2;
const ow = door.openingWidth / 2;
const L = hallway.length;
const H = hallway.height;

/** Dark corridor, the shared door wall (with its opening) and the door frame. */
export function Hallway({ lowQuality }: { lowQuality: boolean }) {
  const m = getMaterials();
  const glow = useRef<THREE.Mesh>(null);

  useFrame(() => {
    // Light under the door fades as the real room light floods in.
    if (glow.current) (glow.current.material as THREE.MeshBasicMaterial).opacity = 0.4 - 0.35 * range(scrollState.current, phases.doorOpenStart, phases.doorOpenEnd);
  });

  return (
    <group>
      {/* floor, runner, ceiling */}
      <Box size={[hallway.width, 0.02, L]} position={[0, -0.01, L / 2]} material={m.hallFloor} />
      <Box size={[0.86, 0.008, L - 0.9]} position={[0, 0.004, L / 2 + 0.35]} material={m.runner} />
      <Box size={[hallway.width, 0.02, L]} position={[0, H + 0.01, L / 2]} material={m.ceiling} />

      {/* side walls + end wall behind the visitor */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Box size={[T, H, L]} position={[s * (hw + T / 2), H / 2, L / 2]} material={m.hallWall} />
          {/* wainscoting, chair rail, baseboard, crown */}
          <Box size={[0.02, 0.92, L]} position={[s * (hw - 0.01), 0.46, L / 2]} material={m.wainscot} />
          <Box size={[0.04, 0.04, L]} position={[s * (hw - 0.02), 0.93, L / 2]} material={m.trim} />
          <Box size={[0.03, 0.12, L]} position={[s * (hw - 0.025), 0.06, L / 2]} material={m.trim} />
          <Box size={[0.06, 0.07, L]} position={[s * (hw - 0.03), H - 0.035, L / 2]} material={m.trim} />
        </group>
      ))}
      <Box size={[hallway.width, H, T]} position={[0, H / 2, L]} material={m.darkWall} />

      {/* framed prints on the side walls */}
      <Print position={[-hw + 0.02, 1.6, 2.4]} rotationY={Math.PI / 2} material={m.art[0]} />
      <Print position={[hw - 0.02, 1.6, 3.3]} rotationY={-Math.PI / 2} material={m.art[1]} />

      <DoorWall />

      {/* door frame: jambs + head, then a flat casing on both faces */}
      <Box size={[0.08, door.openingHeight + 0.08, 0.22]} position={[-ow - 0.04, (door.openingHeight + 0.08) / 2, 0]} material={m.doorFrame} />
      <Box size={[0.08, door.openingHeight + 0.08, 0.22]} position={[ow + 0.04, (door.openingHeight + 0.08) / 2, 0]} material={m.doorFrame} />
      <Box size={[door.openingWidth + 0.16, 0.08, 0.22]} position={[0, door.openingHeight + 0.04, 0]} material={m.doorFrame} />
      {[1, -1].map((s) => (
        <group key={s}>
          <Box size={[0.1, door.openingHeight + 0.16, 0.025]} position={[-ow - 0.13, (door.openingHeight + 0.16) / 2, s * 0.12]} material={m.doorFrame} />
          <Box size={[0.1, door.openingHeight + 0.16, 0.025]} position={[ow + 0.13, (door.openingHeight + 0.16) / 2, s * 0.12]} material={m.doorFrame} />
          <Box size={[door.openingWidth + 0.46, 0.12, 0.03]} position={[0, door.openingHeight + 0.14, s * 0.12]} material={m.doorFrame} />
        </group>
      ))}
      {/* door stop on the room side: hides the hinge and latch gaps when closed */}
      <Box size={[0.016, door.openingHeight, 0.035]} position={[-ow + 0.008, door.openingHeight / 2, -0.043]} material={m.doorFrame} />
      <Box size={[0.016, door.openingHeight, 0.035]} position={[ow - 0.008, door.openingHeight / 2, -0.043]} material={m.doorFrame} />
      <Box size={[door.openingWidth, 0.016, 0.035]} position={[0, door.openingHeight - 0.008, -0.043]} material={m.doorFrame} />
      <Box size={[door.openingWidth, 0.012, 0.2]} position={[0, 0.006, 0]} material={m.brass} />

      {/* warm light leaking under the door */}
      <mesh ref={glow} material={m.doorGlow} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0.24]}>
        <planeGeometry args={[door.openingWidth * 0.95, 0.34]} />
      </mesh>
      <mesh material={m.bulb} position={[0, 0.012, -0.045]}>
        <planeGeometry args={[door.width, 0.022]} />
      </mesh>

      {/* wall sconces either side of the door, sharing one light */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.92, 1.78, T / 2]}>
          <Box size={[0.08, 0.16, 0.015]} position={[0, 0, 0.008]} material={m.brass} shadows={false} />
          <mesh position={[0, 0.02, 0.07]} material={m.sconce}>
            <cylinderGeometry args={[0.045, 0.06, 0.14, 12, 1, true]} />
          </mesh>
          <Box size={[0.012, 0.012, 0.06]} position={[0, -0.04, 0.035]} material={m.brass} shadows={false} />
        </group>
      ))}
      {!lowQuality && <pointLight position={[0, 2.05, 0.7]} color="#ffcf91" intensity={1.1} distance={3} decay={2} />}

      {/* ceiling fixtures */}
      {[2.6, 4.8].map((z) => (
        <group key={z} position={[0, H - 0.01, z]}>
          <mesh material={m.trim}>
            <cylinderGeometry args={[0.2, 0.2, 0.02, 24]} />
          </mesh>
          <mesh position={[0, -0.015, 0]} material={m.bulb}>
            <cylinderGeometry args={[0.15, 0.15, 0.012, 24]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Print({ position, rotationY, material }: { position: [number, number, number]; rotationY: number; material: THREE.Material }) {
  const m = getMaterials();
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <Box size={[0.44, 0.54, 0.03]} position={[0, 0, 0.015]} material={m.trim} />
      <mesh position={[0, 0, 0.031]} material={m.paper}>
        <planeGeometry args={[0.38, 0.48]} />
      </mesh>
      <mesh position={[0, 0, 0.032]} material={material}>
        <planeGeometry args={[0.28, 0.36]} />
      </mesh>
    </group>
  );
}

function DoorWall() {
  const m = getMaterials();
  const W = room.width / 2;
  const sideW = W - ow;
  const topH = room.height - door.openingHeight;
  return (
    <group>
      <Box size={[sideW, room.height, T]} position={[-ow - sideW / 2, room.height / 2, 0]} material={m.hallWall} />
      <Box size={[sideW, room.height, T]} position={[ow + sideW / 2, room.height / 2, 0]} material={m.hallWall} />
      <Box size={[door.openingWidth, topH, T]} position={[0, door.openingHeight + topH / 2, 0]} material={m.hallWall} />
      {/* hallway-side baseboard on the door wall */}
      {[-1, 1].map((s) => (
        <Box key={s} size={[hw - ow - 0.18, 0.12, 0.03]} position={[s * (ow + 0.18 + (hw - ow - 0.18) / 2), 0.06, T / 2 + 0.015]} material={m.trim} />
      ))}
    </group>
  );
}
