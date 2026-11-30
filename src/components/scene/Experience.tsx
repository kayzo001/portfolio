"use client";

import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { SCENE } from "@/config/scene";
import { palette } from "@/config/themes";
import { useExperience } from "@/stores/experienceStore";
import { detectTier } from "@/lib/performance";
import { CameraController } from "./CameraController";
import { Hallway } from "./Hallway";
import { Door } from "./Door";
import { Room } from "./Room";
import { Desk } from "./Desk";
import { Lighting } from "./Lighting";
import { Effects, SceneEnvironment } from "./Effects";

/** The persistent full-viewport WebGL scene behind the scroll track. */
export default function Experience() {
  const active = useExperience((s) => s.active);
  const tier = useMemo(() => detectTier(), []);
  const high = tier === "high";

  return (
    <Canvas
      // Rendering stops entirely once the desktop is in front.
      frameloop={active ? "never" : "always"}
      dpr={high ? [1, 1.5] : [1, 1.25]}
      shadows={high ? "soft" : false}
      // High tier antialiases inside the effect composer (MSAA), so the default buffer skips it.
      gl={{ antialias: !high, powerPreference: "high-performance" }}
      camera={{ fov: SCENE.camera.fov, near: SCENE.camera.near, far: SCENE.camera.far, position: [0, 1.5, 2.8] }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <color attach="background" args={[palette.background]} />
      <fog attach="fog" args={[palette.background, 7, 18]} />
      <CameraController />
      <Lighting shadows={high} />
      <SceneEnvironment />
      <Hallway lowQuality={!high} />
      <Door />
      <Room lowQuality={!high} />
      <Desk />
      {high && <Effects />}
    </Canvas>
  );
}
