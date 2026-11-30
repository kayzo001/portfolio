import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE } from "@/config/scene";
import { palette } from "@/config/themes";
import { scrollState } from "@/stores/experienceStore";
import { range, smoothstep } from "@/lib/animation";

const { phases, room } = SCENE;

/**
 * Lighting budget: ambient + hemisphere, one cool hallway light, one warm room
 * spot (the only shadow caster, high tier only), moonlight. The desk lamp and
 * monitor glow live with their objects.
 */
export function Lighting({ shadows }: { shadows: boolean }) {
  const roomLight = useRef<THREE.SpotLight>(null);
  const fill = useRef<THREE.PointLight>(null);
  const hall = useRef<THREE.PointLight>(null);

  useEffect(() => {
    // Aim the spot straight down at the room centre.
    const s = roomLight.current;
    if (s) {
      s.target.position.set(0, 0, -3);
      s.target.updateMatrixWorld();
    }
  }, []);

  useFrame(() => {
    const p = scrollState.current;
    const open = smoothstep(range(p, phases.doorOpenStart, phases.doorOpenEnd));
    // The room "wakes" as the door opens; light through point lights also spills
    // into the hallway, which reads as warm light flooding out of the doorway.
    if (roomLight.current) roomLight.current.intensity = 8 + open * 40;
    if (fill.current) fill.current.intensity = 1 + open * 4.5;
    if (hall.current) hall.current.intensity = 9 - open * 3;
  });

  return (
    <>
      <ambientLight color="#9d99ad" intensity={0.7} />
      <hemisphereLight args={[palette.violet, "#2a1c12", 0.22]} />
      <pointLight ref={hall} position={[0, 2.55, 2.4]} color="#e6dccb" intensity={8} distance={8} decay={1.5} />
      <spotLight
        ref={roomLight}
        position={[0, room.height - 0.42, -2.4]}
        angle={1.05}
        penumbra={0.9}
        color="#ffd9a0"
        intensity={8}
        distance={10}
        decay={1.6}
        castShadow={shadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
      />
      {/* warm fill near the doorway so the opening glows */}
      <pointLight ref={fill} position={[0, 1.6, -1.2]} color={palette.warm} intensity={1} distance={5} decay={1.6} />
      {/* moonlight through the window */}
      <directionalLight position={[3, 3.5, -7]} color="#8ea2ff" intensity={0.8} />
    </>
  );
}
