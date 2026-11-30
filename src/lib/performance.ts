export type QualityTier = "low" | "high";

export function detectWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function detectTier(): QualityTier {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  // Phones and tablets report a coarse pointer; weak laptops have few cores.
  return coarse || cores <= 4 ? "low" : "high";
}
