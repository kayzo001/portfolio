import { useSyncExternalStore } from "react";
import { useSettings } from "@/stores/settingsStore";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** True if the OS asks for reduced motion or the visitor enabled it in Settings. */
export function useReducedMotion() {
  const os = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  const setting = useSettings((s) => s.reducedMotion);
  return os || setting;
}
