/**
 * Every coordinate and threshold of the intro lives here.
 * Units are metres; the door sits in the plane z = 0, the hallway is z > 0,
 * the room is z < 0. Scroll progress p runs 0 → 1.
 */
export type Vec3 = [number, number, number];

export interface Waypoint {
  t: number; // scroll progress
  pos: Vec3;
  look: Vec3;
}

export const SCENE = {
  /** Height of the invisible scroll track (viewport heights). */
  scrollLengthVh: 560,
  /** Higher = camera catches up with the scroll faster. */
  smoothing: 4.2,

  phases: {
    doorOpenStart: 0.1,
    doorOpenEnd: 0.3,
    enterEnd: 0.5,
    approachEnd: 0.75,
    alignEnd: 0.9,
  },

  hallway: { width: 2.4, height: 2.8, length: 6 },
  room: { width: 5.2, depth: 5, height: 2.8 },
  wallThickness: 0.16,

  /** Opening is 1.0 m wide; the hinge sits at x = -0.47 so the open door clears the frame. */
  door: { width: 0.952, height: 2.08, thickness: 0.04, hingeX: -0.47, openingWidth: 1.0, openingHeight: 2.12, openAngle: Math.PI * 0.5 },

  desk: { z: -4.45, width: 1.7, depth: 0.72, height: 0.76 },

  monitor: {
    /** Visible screen area; the desktop HTML is mapped onto it. */
    screenWidth: 0.72,
    screenHeight: 0.405,
    bezel: 0.018,
    /** Centre of the screen surface. */
    center: [0, 1.13, -4.62] as Vec3,
    wakeStart: 0.5,
    wakeEnd: 0.72,
  },

  /** The desktop overlay is drawn on the monitor from here on (camera is inside the room). */
  overlayVisibleFrom: 0.44,
  /** Desktop becomes interactive once the smoothed progress passes this. */
  activateAt: 0.996,

  camera: {
    fov: 50,
    /** Extra vertical FOV added on portrait screens so the door still fits. */
    portraitFovBoost: 26,
    near: 0.04,
    far: 40,
    /** Waypoints up to "approachEnd". The last two are computed from the monitor. */
    waypoints: [
      { t: 0.0, pos: [0, 1.5, 3.5], look: [0, 1.08, 0] },
      { t: 0.1, pos: [0, 1.52, 3.2], look: [0, 1.12, 0] },
      { t: 0.3, pos: [0, 1.56, 1.7], look: [0, 1.28, -2.5] },
      { t: 0.42, pos: [0, 1.6, 0.05], look: [0, 1.3, -4.5] },
      { t: 0.5, pos: [0, 1.56, -1.3], look: [0, 1.18, -4.62] },
      { t: 0.75, pos: [0, 1.3, -3.35], look: [0, 1.13, -4.62] },
    ] as Waypoint[],
  },
} as const;
