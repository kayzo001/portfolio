import { SCENE, type Vec3, type Waypoint } from "@/config/scene";

/** Part of the monitor screen that has the viewport's aspect ratio (contain-fit). */
export function screenSubRect(aspect: number) {
  const { screenWidth: w, screenHeight: h } = SCENE.monitor;
  return aspect >= w / h ? { w, h: w / aspect } : { w: h * aspect, h };
}

export function verticalFov(aspect: number) {
  const { fov, portraitFovBoost } = SCENE.camera;
  return aspect < 1 ? fov + portraitFovBoost * Math.min(1, (1 - aspect) / 0.55) : fov;
}

/** Distance at which the sub-rect exactly fills the viewport. */
export function finalDistance(aspect: number) {
  const fovRad = (verticalFov(aspect) * Math.PI) / 180;
  return screenSubRect(aspect).h / 2 / Math.tan(fovRad / 2);
}

/** Full waypoint list: configured ones plus the two computed monitor-aligned poses. */
export function buildWaypoints(aspect: number): Waypoint[] {
  const c = SCENE.monitor.center;
  const d = finalDistance(aspect);
  return [
    ...SCENE.camera.waypoints,
    { t: SCENE.phases.alignEnd, pos: [c[0], c[1] + 0.02, c[2] + Math.max(d * 1.9, 0.78)], look: c },
    { t: 1, pos: [c[0], c[1], c[2] + d], look: c },
  ];
}

function catmull(p0: number, p1: number, p2: number, p3: number, t: number) {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}

/**
 * Smooth (C1) path through the waypoints. Within each segment the local
 * parameter is eased so the camera glides rather than moves linearly.
 */
export function samplePath(wps: Waypoint[], p: number, out: { pos: Vec3; look: Vec3 }) {
  let i = 0;
  while (i < wps.length - 2 && p > wps[i + 1].t) i++;
  const a = wps[i];
  const b = wps[i + 1];
  const raw = Math.min(1, Math.max(0, (p - a.t) / (b.t - a.t)));
  // Gentle ease, keeping some velocity at the joints.
  const u = raw + (raw * raw * (3 - 2 * raw) - raw) * 0.35;
  const w0 = wps[Math.max(0, i - 1)];
  const w3 = wps[Math.min(wps.length - 1, i + 2)];
  for (let k = 0; k < 3; k++) {
    out.pos[k] = catmull(w0.pos[k], a.pos[k], b.pos[k], w3.pos[k], u);
    out.look[k] = catmull(w0.look[k], a.look[k], b.look[k], w3.look[k], u);
  }
  return out;
}

/**
 * CSS matrix3d mapping the rect (0,0)-(w,h) onto the quad q (TL, TR, BR, BL) in pixels.
 * Standard square-to-quad projective mapping, scaled from unit square to w×h.
 */
export function rectToQuad(w: number, h: number, q: [number, number][]): string {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  let g = 0, hh = 0;
  if (Math.abs(dx3) > 1e-9 || Math.abs(dy3) > 1e-9) {
    const det = dx1 * dy2 - dx2 * dy1;
    g = (dx3 * dy2 - dx2 * dy3) / det;
    hh = (dx1 * dy3 - dx3 * dy1) / det;
  }
  const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, c = x0;
  const d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3, f = y0;
  return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${hh / h},0,0,1,0,${c},${f},0,1)`;
}
