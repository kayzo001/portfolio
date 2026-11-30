import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { SCENE } from "@/config/scene";
import { scrollState } from "@/stores/experienceStore";
import { getMaterials, unitBox } from "./materials";
import { Box } from "./Box";
import { TrainingDisplay } from "./TrainingDisplay";

const { room, wallThickness: T } = SCENE;
const W = room.width / 2;
const D = room.depth;
const H = room.height;

/** The workspace shell plus the furniture that is not on the desk. */
export function Room({ lowQuality }: { lowQuality: boolean }) {
  const m = getMaterials();
  const ow = SCENE.door.openingWidth / 2 + 0.18;
  return (
    <group>
      <Box size={[room.width, 0.02, D]} position={[0, -0.01, -D / 2]} material={m.floor} />
      <Box size={[room.width, 0.02, D]} position={[0, H + 0.01, -D / 2]} material={m.ceiling} />
      <Box size={[T, H, D]} position={[-W - T / 2, H / 2, -D / 2]} material={m.roomWall} />
      <Box size={[T, H, D]} position={[W + T / 2, H / 2, -D / 2]} material={m.roomWall} />
      <Box size={[room.width, H, T]} position={[0, H / 2, -D - T / 2]} material={m.roomWall} />

      {/* baseboards + crown moulding on the three solid walls, baseboard either side of the door */}
      {[
        { size: [0.03, 0.12, D] as const, pos: [-W + 0.015, 0.06, -D / 2] as const },
        { size: [0.03, 0.12, D] as const, pos: [W - 0.015, 0.06, -D / 2] as const },
        { size: [room.width, 0.12, 0.03] as const, pos: [0, 0.06, -D + 0.015] as const },
        { size: [0.06, 0.07, D] as const, pos: [-W + 0.03, H - 0.035, -D / 2] as const },
        { size: [0.06, 0.07, D] as const, pos: [W - 0.03, H - 0.035, -D / 2] as const },
        { size: [room.width, 0.07, 0.06] as const, pos: [0, H - 0.035, -D + 0.03] as const },
        { size: [W - ow, 0.12, 0.03] as const, pos: [-(ow + (W - ow) / 2), 0.06, -T / 2 - 0.015] as const },
        { size: [W - ow, 0.12, 0.03] as const, pos: [ow + (W - ow) / 2, 0.06, -T / 2 - 0.015] as const },
      ].map((b, i) => (
        <Box key={i} size={[...b.size]} position={[...b.pos]} material={m.trim} />
      ))}

      <Box size={[2.4, 0.01, 1.7]} position={[0, 0.005, -3.85]} material={m.rug} />

      {/* pendant lamp */}
      <group position={[0, H - 0.38, -2.4]}>
        <mesh material={m.darkMetal} castShadow>
          <coneGeometry args={[0.22, 0.2, 24, 1, true]} />
        </mesh>
        <mesh position={[0, -0.005, 0]} material={m.lampShade}>
          <coneGeometry args={[0.21, 0.19, 24, 1, true]} />
        </mesh>
        <mesh position={[0, -0.06, 0]} material={m.bulb}>
          <sphereGeometry args={[0.045, 12, 8]} />
        </mesh>
        <Box size={[0.008, 0.3, 0.008]} position={[0, 0.24, 0]} material={m.darkMetal} shadows={false} />
        <mesh position={[0, 0.37, 0]} material={m.darkMetal}>
          <cylinderGeometry args={[0.05, 0.05, 0.02, 16]} />
        </mesh>
      </group>

      <Bookshelf />
      <Window rain={!lowQuality} />
      <Chair />
      <TallPlant position={[-2.2, 0, -4.55]} />
      <Clock position={[-W + 0.02, 2.0, -3.7]} />

      {/* framed neural network on the right wall */}
      <group position={[W - 0.02, 1.55, -2.7]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[0.78, 0.6, 0.03]} position={[0, 0, 0]} material={m.doorFrame} />
        <mesh position={[0, 0, 0.017]} material={m.neuralNet}>
          <planeGeometry args={[0.7, 0.52]} />
        </mesh>
      </group>

      {/* poster centred above the desk */}
      <group position={[0, 1.98, -D + 0.02]}>
        <Box size={[0.46, 0.6, 0.025]} position={[0, 0, 0.012]} material={m.trim} />
        <mesh position={[0, 0, 0.026]} material={m.poster}>
          <planeGeometry args={[0.42, 0.56]} />
        </mesh>
      </group>

      {/* floating shelf between poster and window */}
      <group position={[0.82, 1.5, -D + 0.12]}>
        <Box size={[0.5, 0.025, 0.2]} position={[0, 0, 0]} material={m.desk} />
        {[0, 1, 2].map((i) => (
          <Box key={i} size={[0.03, 0.2 - i * 0.02, 0.15]} position={[-0.18 + i * 0.033, 0.11 - i * 0.01, 0]} rotation={[0, 0, i === 2 ? -0.18 : 0]} material={m.books[i + 2]} />
        ))}
        <Plant position={[0.12, 0.012, 0]} scale={0.32} />
        <mesh position={[-0.03, 0.06, 0.01]} material={m.brass} castShadow>
          <octahedronGeometry args={[0.04, 0]} />
        </mesh>
      </group>

      {/* wall-mounted display with a live training curve, back wall left */}
      <TrainingDisplay position={[-1.55, 1.62, -D + 0.03]} />

      {/* drifting dust in the lamplight */}
      {!lowQuality && <Sparkles count={45} scale={[3.2, 1.8, 3]} position={[0, 1.4, -2.9]} size={0.7} speed={0.12} opacity={0.18} color="#ffd9a0" noise={0.6} />}
    </group>
  );
}

/** Wall clock showing the visitor's real local time. */
function Clock({ position }: { position: [number, number, number] }) {
  const m = getMaterials();
  const hour = useRef<THREE.Group>(null);
  const minute = useRef<THREE.Group>(null);
  useFrame(() => {
    const d = new Date();
    const mins = d.getMinutes() + d.getSeconds() / 60;
    if (minute.current) minute.current.rotation.z = -(mins / 60) * Math.PI * 2;
    if (hour.current) hour.current.rotation.z = -(((d.getHours() % 12) + mins / 60) / 12) * Math.PI * 2;
  });
  return (
    <group position={position} rotation={[0, Math.PI / 2, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={m.trim} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.04, 32]} />
      </mesh>
      <mesh position={[0, 0, 0.021]} material={m.clockFace}>
        <circleGeometry args={[0.18, 32]} />
      </mesh>
      <group ref={hour} position={[0, 0, 0.025]}>
        <Box size={[0.012, 0.09, 0.004]} position={[0, 0.04, 0]} material={m.trim} shadows={false} />
      </group>
      <group ref={minute} position={[0, 0, 0.028]}>
        <Box size={[0.008, 0.14, 0.004]} position={[0, 0.065, 0]} material={m.trim} shadows={false} />
      </group>
    </group>
  );
}

/** Low-poly floor plant: stems with flattened faceted leaves. */
function TallPlant({ position }: { position: [number, number, number] }) {
  const m = getMaterials();
  const leaves = [
    [0.12, 0.95, 0.05, 0.4],
    [-0.14, 1.05, 0.02, -0.5],
    [0.02, 1.25, -0.1, 0.1],
    [-0.05, 0.8, 0.14, -0.2],
    [0.16, 1.15, -0.06, 0.7],
  ];
  return (
    <group position={position}>
      <mesh position={[0, 0.22, 0]} material={m.pot} castShadow receiveShadow>
        <cylinderGeometry args={[0.18, 0.13, 0.44, 8]} />
      </mesh>
      <mesh position={[0, 0.44, 0]} material={m.trim}>
        <cylinderGeometry args={[0.165, 0.165, 0.01, 8]} />
      </mesh>
      {leaves.map(([x, y, z, rz], i) => (
        <group key={i}>
          <Box size={[0.012, y - 0.44, 0.012]} position={[x / 2, (y + 0.44) / 2, z / 2]} rotation={[0, 0, -rz * 0.3]} material={m.leaf} shadows={false} />
          <mesh position={[x, y, z]} rotation={[0.3, i, rz]} scale={[0.17, 0.05, 0.11]} material={i % 2 ? m.leafLight : m.leaf} castShadow>
            <icosahedronGeometry args={[1, 0]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Gently folded curtain panel. */
function Curtain({ position, width, height }: { position: [number, number, number]; width: number; height: number }) {
  const m = getMaterials();
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(width, height, 10, 1);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / width) * Math.PI * 5) * 0.025);
    g.computeVertexNormals();
    return g;
  }, [width, height]);
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} material={m.curtain} position={position} castShadow receiveShadow />;
}

const SHELVES = [0.06, 0.46, 0.86, 1.26];

function Bookshelf() {
  const m = getMaterials();
  const ref = useRef<THREE.InstancedMesh>(null);
  const x = -W + 0.18;
  const z = -2.2;

  const books = useMemo(() => {
    const out: { pos: [number, number, number]; size: [number, number, number]; color: THREE.Color }[] = [];
    const colors = m.books.map((b) => (b as THREE.MeshStandardMaterial).color);
    let seed = 7;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    SHELVES.forEach((y, si) => {
      let zz = -0.4;
      const end = si === 3 ? 0.05 : 0.4;
      while (zz < end) {
        const t = 0.03 + rnd() * 0.03;
        const h = 0.22 + rnd() * 0.1;
        out.push({ pos: [x + 0.02, y + 0.015 + h / 2, z + zz + t / 2], size: [0.2, h, t], color: colors[Math.floor(rnd() * colors.length)] });
        zz += t + 0.004;
        if (rnd() < 0.12) zz += 0.06;
      }
    });
    return out;
  }, [m, x, z]);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const o = new THREE.Object3D();
    books.forEach((b, i) => {
      o.position.set(...b.pos);
      o.scale.set(...b.size);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      mesh.setColorAt(i, b.color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [books]);

  const bookMat = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.75 }), []);

  return (
    <group>
      {/* sides, back, shelves */}
      <Box size={[0.3, 1.62, 0.02]} position={[x, 0.81, z - 0.46]} material={m.doorFrame} />
      <Box size={[0.3, 1.62, 0.02]} position={[x, 0.81, z + 0.46]} material={m.doorFrame} />
      <Box size={[0.02, 1.62, 0.94]} position={[x - 0.14, 0.81, z]} material={m.doorFrame} />
      {[...SHELVES, 1.62].map((y) => (
        <Box key={y} size={[0.3, 0.025, 0.94]} position={[x, y, z]} material={m.desk} />
      ))}
      <instancedMesh ref={ref} args={[unitBox, bookMat, books.length]} castShadow receiveShadow />
      {/* small objects on top */}
      <Plant position={[x, 1.63, z + 0.25]} scale={0.45} />
      <mesh position={[x, 1.7, z - 0.25]} material={m.ceramic}>
        <icosahedronGeometry args={[0.06, 0]} />
      </mesh>
    </group>
  );
}

function Plant({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const m = getMaterials();
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.18, 0]} material={m.pot} castShadow>
        <cylinderGeometry args={[0.15, 0.11, 0.36, 7]} />
      </mesh>
      <mesh position={[0, 0.56, 0]} material={m.leaf} castShadow>
        <icosahedronGeometry args={[0.26, 0]} />
      </mesh>
      <mesh position={[0.1, 0.78, 0.04]} material={m.leaf} castShadow>
        <icosahedronGeometry args={[0.16, 0]} />
      </mesh>
    </group>
  );
}

function Chair() {
  const m = getMaterials();
  // Pulled out and turned aside so the path to the monitor stays clear.
  return (
    <group position={[1.05, 0, -3.55]} rotation={[0, -0.75, 0]}>
      <RoundedBox args={[0.5, 0.09, 0.48]} radius={0.035} smoothness={3} position={[0, 0.48, 0]} material={m.fabric} castShadow receiveShadow />
      <RoundedBox args={[0.46, 0.6, 0.07]} radius={0.03} smoothness={3} position={[0, 0.88, 0.25]} rotation={[-0.12, 0, 0]} material={m.fabric} castShadow />
      <Box size={[0.06, 0.2, 0.03]} position={[0, 0.58, 0.26]} material={m.darkMetal} />
      <mesh position={[0, 0.28, 0]} material={m.darkMetal} castShadow>
        <cylinderGeometry args={[0.025, 0.03, 0.38, 12]} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i * 2 * Math.PI) / 5;
        return (
          <group key={i} rotation={[0, a, 0]}>
            <Box size={[0.035, 0.03, 0.3]} position={[0, 0.07, 0.14]} material={m.darkMetal} />
            <mesh position={[0, 0.03, 0.28]} material={m.plastic}>
              <sphereGeometry args={[0.03, 10, 8]} />
            </mesh>
          </group>
        );
      })}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Box size={[0.03, 0.16, 0.03]} position={[s * 0.25, 0.6, 0.02]} material={m.darkMetal} />
          <RoundedBox args={[0.05, 0.03, 0.26]} radius={0.012} smoothness={2} position={[s * 0.25, 0.69, 0.02]} material={m.plastic} />
        </group>
      ))}
    </group>
  );
}

const DROPS = 40;
const WIN = { cx: 1.75, cy: 1.55, z: -D + 0.01, w: 0.9, h: 0.8 };

function Window({ rain }: { rain: boolean }) {
  const m = getMaterials();
  const { cx, cy, z, w, h } = WIN;
  const lines = useRef<THREE.LineSegments>(null);

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const arr = new Float32Array(DROPS * 6);
    for (let i = 0; i < DROPS; i++) {
      const x = WIN.cx + (Math.random() - 0.5) * WIN.w * 0.95;
      const y = WIN.cy + (Math.random() - 0.5) * WIN.h;
      arr.set([x, y, WIN.z + 0.02, x - 0.01, y - 0.07, WIN.z + 0.02], i * 6);
    }
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  useFrame((_, dt) => {
    // Rain only matters once the room is in view.
    if (!rain || !lines.current || scrollState.current < 0.25) return;
    const a = geo.attributes.position as THREE.BufferAttribute;
    const arr = a.array as Float32Array;
    for (let i = 0; i < DROPS; i++) {
      const o = i * 6;
      let y = arr[o + 1] - Math.min(dt, 0.05) * (1.4 + (i % 5) * 0.15);
      if (y < cy - h / 2 + 0.07) y += h - 0.07;
      arr[o + 1] = y;
      arr[o + 4] = y - 0.07;
    }
    a.needsUpdate = true;
  });

  return (
    <group>
      <mesh position={[cx, cy, z]} material={m.night}>
        <planeGeometry args={[w, h]} />
      </mesh>
      {rain && <lineSegments ref={lines} geometry={geo} material={m.rain} />}
      <mesh position={[cx, cy, z + 0.035]} material={m.glass}>
        <planeGeometry args={[w, h]} />
      </mesh>
      {/* frame + mullions + sill */}
      <Box size={[w + 0.08, 0.05, 0.08]} position={[cx, cy + h / 2 + 0.025, z + 0.03]} material={m.doorFrame} />
      <Box size={[w + 0.16, 0.04, 0.14]} position={[cx, cy - h / 2 - 0.02, z + 0.06]} material={m.doorFrame} />
      <Box size={[0.05, h, 0.08]} position={[cx - w / 2 - 0.015, cy, z + 0.03]} material={m.doorFrame} />
      <Box size={[0.05, h, 0.08]} position={[cx + w / 2 + 0.015, cy, z + 0.03]} material={m.doorFrame} />
      <Box size={[0.025, h, 0.04]} position={[cx, cy, z + 0.04]} material={m.doorFrame} />
      <Box size={[w, 0.025, 0.04]} position={[cx, cy, z + 0.04]} material={m.doorFrame} />
      {/* curtain rod + panels */}
      <mesh position={[cx, cy + h / 2 + 0.2, z + 0.12]} rotation={[0, 0, Math.PI / 2]} material={m.brass}>
        <cylinderGeometry args={[0.01, 0.01, w + 0.75, 8]} />
      </mesh>
      <Curtain position={[cx - w / 2 - 0.16, cy - 0.2, z + 0.12]} width={0.34} height={1.6} />
      <Curtain position={[cx + w / 2 + 0.16, cy - 0.2, z + 0.12]} width={0.34} height={1.6} />
      <Plant position={[cx + 0.28, cy - h / 2, z + 0.08]} scale={0.25} />
    </group>
  );
}
