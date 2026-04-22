export function AnimatedGrid() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 bg-hero-grid bg-[length:24px_24px] opacity-30 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]"
    />
  );
}
