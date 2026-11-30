import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SCENE, type Vec3 } from "@/config/scene";
import { overlayRef, scrollState, useExperience } from "@/stores/experienceStore";
import { useSettings } from "@/stores/settingsStore";
import { buildWaypoints, rectToQuad, samplePath, screenSubRect, verticalFov } from "@/lib/camera";
import { damp, range } from "@/lib/animation";
import { playDoor } from "@/lib/audio";

const { monitor } = SCENE;

/**
 * Drives everything per frame from the smoothed scroll progress:
 * camera pose, and the projection of the real desktop DOM onto the monitor.
 * No React state is touched except the one-off "active" switch.
 */
export function CameraController() {
  const { camera, size } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  const pose = useMemo(() => ({ pos: [0, 0, 0] as Vec3, look: [0, 0, 0] as Vec3 }), []);
  const corners = useMemo(() => [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], []);
  const cache = useRef({ aspect: 0, wps: buildWaypoints(1.6), prevP: 0, frames: 0 });

  useFrame((_, delta) => {
    const s = scrollState;
    const dt = Math.min(delta, 0.1);
    const reduced = useSettings.getState().reducedMotion;
    if (s.jump || reduced) {
      s.current = s.target;
      s.jump = false;
    } else {
      s.current = damp(s.current, s.target, SCENE.smoothing, dt);
      if (Math.abs(s.current - s.target) < 1e-4) s.current = s.target;
    }
    const p = s.current;

    // Rebuild the path when the viewport aspect changes: the final pose depends on it.
    const aspect = size.width / size.height;
    const c = cache.current;
    if (Math.abs(aspect - c.aspect) > 1e-4) {
      c.aspect = aspect;
      c.wps = buildWaypoints(aspect);
      cam.fov = verticalFov(aspect);
      cam.near = SCENE.camera.near;
      cam.far = SCENE.camera.far;
      cam.updateProjectionMatrix();
    }

    samplePath(c.wps, p, pose);
    cam.position.set(...pose.pos);
    cam.lookAt(...pose.look);
    cam.updateMatrixWorld();

    document.documentElement.style.setProperty("--intro-p", p.toFixed(4));

    if (c.prevP < 0.12 && p >= 0.12) playDoor();
    c.prevP = p;

    projectOverlay(p, cam, size.width, size.height, corners);

    // useFrame runs before render, so the second call means one frame is on screen.
    if (++c.frames === 2) useExperience.getState().setReady();

    const { active, setActive } = useExperience.getState();
    if (s.target < 0.97) s.armed = true;
    if (!active && s.armed && p >= SCENE.activateAt && s.target >= SCENE.activateAt) setActive(true);
  });

  return null;
}

/** Map the full-viewport desktop element onto the monitor's screen with a CSS homography. */
function projectOverlay(p: number, cam: THREE.PerspectiveCamera, W: number, H: number, v: THREE.Vector3[]) {
  const el = overlayRef.el;
  if (!el) return;
  if (p < SCENE.overlayVisibleFrom) {
    el.style.visibility = "hidden";
    return;
  }
  const sub = screenSubRect(W / H);
  const [cx, cy, cz] = monitor.center;
  v[0].set(cx - sub.w / 2, cy + sub.h / 2, cz);
  v[1].set(cx + sub.w / 2, cy + sub.h / 2, cz);
  v[2].set(cx + sub.w / 2, cy - sub.h / 2, cz);
  v[3].set(cx - sub.w / 2, cy - sub.h / 2, cz);
  const quad: [number, number][] = [];
  for (const c of v) {
    c.project(cam);
    if (c.z > 1) {
      el.style.visibility = "hidden";
      return;
    }
    quad.push([((c.x + 1) / 2) * W, ((1 - c.y) / 2) * H]);
  }
  el.style.transform = rectToQuad(W, H, quad);
  el.style.visibility = "visible";
  // Boot sequence: black → boot screen → desktop.
  el.style.setProperty("--screen-off", String(1 - range(p, monitor.wakeStart, monitor.wakeStart + 0.05)));
  el.style.setProperty("--boot-progress", String(range(p, monitor.wakeStart + 0.03, monitor.wakeEnd - 0.05)));
  el.style.setProperty("--boot", String(1 - range(p, monitor.wakeEnd - 0.06, monitor.wakeEnd)));
}
