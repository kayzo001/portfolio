import { create } from "zustand";

/**
 * Per-frame values live in this plain mutable object (read inside useFrame)
 * so scrolling never triggers React re-renders.
 */
export const scrollState = {
  target: 0, // raw scroll progress from ScrollTrigger
  current: 0, // smoothed progress that drives the scene
  jump: false, // when true the next frame snaps current to target
  armed: true, // false right after leaving the desktop, until the visitor scrolls away from the end
};

/** DOM node of the desktop overlay; the camera maps it onto the monitor each frame. */
export const overlayRef: { el: HTMLDivElement | null } = { el: null };

interface ExperienceStore {
  /** Desktop is interactive and full-screen. */
  active: boolean;
  /** No 3D intro at all (no WebGL or reduced motion on load). */
  introDisabled: boolean;
  webgl: boolean | null;
  /** First 3D frame has been drawn (shaders compiled). */
  ready: boolean;
  setReady: () => void;
  setActive: (v: boolean) => void;
  setIntroDisabled: (v: boolean) => void;
  setWebgl: (v: boolean) => void;
}

export const useExperience = create<ExperienceStore>((set) => ({
  active: false,
  introDisabled: false,
  webgl: null,
  ready: false,
  setReady: () => set({ ready: true }),
  setActive: (active) => set({ active }),
  setIntroDisabled: (introDisabled) => set({ introDisabled }),
  setWebgl: (webgl) => set({ webgl }),
}));

function maxScroll() {
  return document.documentElement.scrollHeight - window.innerHeight;
}

/** Jump straight into the desktop. */
export function skipIntro() {
  window.scrollTo({ top: maxScroll(), behavior: "instant" });
  scrollState.target = 1;
  scrollState.current = 1;
  scrollState.jump = true;
  useExperience.getState().setActive(true);
}

/** Leave the desktop and scroll back to a point of the intro (0 = door). */
export function returnToRoom(progress = 0.6) {
  const { introDisabled, setActive } = useExperience.getState();
  if (introDisabled) return;
  scrollState.armed = false;
  setActive(false);
  document.documentElement.style.overflow = "";
  requestAnimationFrame(() => window.scrollTo({ top: maxScroll() * progress, behavior: "smooth" }));
}

/** Back to the closed door. Also re-enables the intro if it was skipped for reduced motion. */
export function restartIntro() {
  const { webgl, setIntroDisabled, setActive } = useExperience.getState();
  if (!webgl) return;
  setIntroDisabled(false);
  setActive(false);
  scrollState.armed = false;
  document.documentElement.style.overflow = "";
  requestAnimationFrame(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    scrollState.target = 0;
    scrollState.current = 0;
    scrollState.jump = true;
  });
}
