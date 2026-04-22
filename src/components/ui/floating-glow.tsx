import { cn } from "@/lib/utils";

interface FloatingGlowProps {
  className?: string;
}

export function FloatingGlow({ className }: FloatingGlowProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full bg-gradient-to-br from-cyan-400/35 via-blue-500/25 to-indigo-500/30 blur-3xl",
        className
      )}
    />
  );
}
