/** Covers the canvas until the first 3D frame is drawn, then fades out. Same colour as the hallway, so no flash. */
export function LoadingScreen({ visible }: { visible: boolean }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[5] grid place-items-center bg-bg transition-opacity duration-700 ${visible ? "opacity-100" : "opacity-0"}`}
      role="status"
      aria-hidden={!visible}
    >
      <span className="animate-pulse text-xs uppercase tracking-[0.4em] text-muted/70">Loading</span>
    </div>
  );
}
