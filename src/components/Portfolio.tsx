"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { SCENE } from "@/config/scene";
import { overlayRef, useExperience } from "@/stores/experienceStore";
import { useSettings } from "@/stores/settingsStore";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { detectWebGL } from "@/lib/performance";
import { disableAudio, enableAudio, startAmbient, stopAmbient } from "@/lib/audio";
import { Desktop } from "./desktop/Desktop";
import { ScrollIndicator } from "./ui/ScrollIndicator";
import { SkipIntro } from "./ui/SkipIntro";
import { LoadingScreen } from "./ui/LoadingScreen";

const Experience = dynamic(() => import("./scene/Experience"), { ssr: false });

/** Root client component: scroll track, 3D scene, and the desktop overlay that lives on the monitor. */
export function Portfolio() {
  const { active, introDisabled, webgl, ready, setActive, setIntroDisabled, setWebgl } = useExperience();
  const track = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const intro = webgl === true && !introDisabled;

  // Capability check on first load: no WebGL or a reduced-motion preference skips the 3D intro.
  useEffect(() => {
    const gl = detectWebGL();
    setWebgl(gl);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches || useSettings.getState().reducedMotion;
    if (!gl || reduced) {
      setIntroDisabled(true);
      setActive(true);
    }
  }, [setActive, setIntroDisabled, setWebgl]);

  useScrollProgress(track, intro);

  // Desktop in front: lock page scroll so app scrolling can't move the camera.
  useEffect(() => {
    document.documentElement.style.overflow = active ? "hidden" : "";
  }, [active]);

  // The overlay is positioned by CameraController while the intro runs; once active it is plain full screen.
  useLayoutEffect(() => {
    const el = overlay.current;
    overlayRef.el = el;
    if (!el) return;
    if (active) {
      el.style.transform = "none";
      el.style.visibility = "visible";
      el.style.setProperty("--screen-off", "0");
      el.style.setProperty("--boot", "0");
    } else if (!intro) {
      el.style.visibility = "hidden";
    }
  }, [active, intro]);

  useSoundSync();

  return (
    <>
      {intro && <div ref={track} style={{ height: `${SCENE.scrollLengthVh}vh` }} aria-hidden />}
      {intro && (
        <div className="fixed inset-0 z-0">
          <Experience />
        </div>
      )}
      {intro && <LoadingScreen visible={!ready} />}
      {intro && !active && (
        <>
          <ScrollIndicator />
          <SkipIntro />
        </>
      )}
      <div
        ref={overlay}
        className="fixed inset-0 z-10 overflow-hidden"
        style={{ transformOrigin: "0 0", pointerEvents: active ? "auto" : "none" }}
        inert={!active}
        aria-hidden={!active}
      >
        <Desktop />
      </div>
    </>
  );
}

/** Audio only ever starts from the visitor's own toggle. */
function useSoundSync() {
  const sound = useSettings((s) => s.sound);
  const volume = useSettings((s) => s.ambientVolume);
  useEffect(() => {
    if (!sound) return disableAudio();
    enableAudio();
    if (volume > 0) startAmbient(volume);
    else stopAmbient();
  }, [sound, volume]);
}
