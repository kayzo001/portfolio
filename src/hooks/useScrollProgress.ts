import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollState } from "@/stores/experienceStore";

/** Normalised 0..1 progress of the scroll track, written into scrollState.target. */
export function useScrollProgress(track: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    if (!enabled || !track.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        scrollState.target = self.progress;
      },
    });
    // Restored scroll position on reload: start there without a fly-through.
    scrollState.target = st.progress;
    scrollState.current = st.progress;
    scrollState.jump = true;
    return () => st.kill();
  }, [track, enabled]);
}
