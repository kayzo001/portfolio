/** Fades out as soon as scrolling starts (driven by the --intro-p CSS variable, no re-renders). */
export function ScrollIndicator() {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-10 z-20 flex flex-col items-center gap-3 text-muted"
      style={{ opacity: "clamp(0, calc(1 - var(--intro-p) * 14), 1)" }}
    >
      <div className="relative h-10 w-6 rounded-full border border-[color:var(--muted)]/50">
        <span className="absolute left-1/2 top-2 h-2 w-[3px] -translate-x-1/2 rounded-full bg-warm" style={{ animation: "scroll-cue 1.8s ease-in-out infinite" }} />
      </div>
      <p className="text-xs uppercase tracking-[0.35em]">Scroll to enter</p>
    </div>
  );
}
