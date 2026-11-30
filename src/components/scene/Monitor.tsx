import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE } from "@/config/scene";
import { palette } from "@/config/themes";
import { scrollState } from "@/stores/experienceStore";
import { range } from "@/lib/animation";
import { getMaterials } from "./materials";
import { RoundedBox } from "@react-three/drei";

const { monitor, desk } = SCENE;
const [cx, cy, cz] = monitor.center;
const BW = monitor.screenWidth + monitor.bezel * 2;
const BH = monitor.screenHeight + monitor.bezel * 2;

const OFF = new THREE.Color("#050509");
const BOOT = new THREE.Color("#0d0e1a");
const ON = new THREE.Color(palette.desktopBg);

/**
 * Widescreen monitor. The real desktop HTML is projected onto the screen area
 * (see CameraController); this mesh fills in around it and drives the glow.
 */
export function Monitor() {
  const m = getMaterials();
  const screenMat = useMemo(() => new THREE.MeshBasicMaterial({ color: OFF, toneMapped: false }), []);
  const glow = useRef<THREE.PointLight>(null);
  const led = useMemo(() => new THREE.MeshBasicMaterial({ color: "#3a3a3a" }), []);

  useFrame(() => {
    const p = scrollState.current;
    const boot = range(p, monitor.wakeStart, monitor.wakeStart + 0.05);
    const desktop = range(p, monitor.wakeEnd - 0.06, monitor.wakeEnd);
    screenMat.color.copy(OFF).lerp(BOOT, boot).lerp(ON, desktop);
    led.color.set(boot > 0 ? "#9372FF" : "#3a3a3a");
    if (glow.current) glow.current.intensity = boot * 2 + desktop * 2;
  });

  const standTop = desk.height;
  return (
    <group>
      {/* stand */}
      <RoundedBox args={[0.25, 0.012, 0.18]} radius={0.005} smoothness={2} position={[cx, standTop + 0.006, cz - 0.03]} material={m.darkMetal} castShadow receiveShadow />
      <RoundedBox args={[0.05, cy - standTop - 0.08, 0.025]} radius={0.008} smoothness={2} position={[cx, (cy + standTop) / 2 - 0.04, cz - 0.075]} material={m.darkMetal} castShadow />
      {/* housing */}
      <RoundedBox args={[0.42, 0.27, 0.045]} radius={0.015} smoothness={3} position={[cx, cy, cz - 0.045]} material={m.plastic} castShadow />
      <RoundedBox args={[BW, BH, 0.024]} radius={0.008} smoothness={3} position={[cx, cy, cz - 0.0135]} material={m.plastic} castShadow />
      {/* screen surface */}
      <mesh position={[cx, cy, cz]} material={screenMat}>
        <planeGeometry args={[monitor.screenWidth, monitor.screenHeight]} />
      </mesh>
      {/* power LED */}
      <mesh position={[cx + BW / 2 - 0.02, cy - BH / 2 + 0.008, cz + 0.0005]} material={led}>
        <circleGeometry args={[0.0025, 8]} />
      </mesh>
      <pointLight ref={glow} position={[cx, cy, cz + 0.35]} color={palette.violet} intensity={0} distance={1.8} decay={2} />
    </group>
  );
}
