import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = HTMLAttributes<HTMLDivElement>;

export function GlassCard({ className, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/25 bg-white/30 shadow-glass backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/30",
        className
      )}
      {...props}
    />
  );
}
