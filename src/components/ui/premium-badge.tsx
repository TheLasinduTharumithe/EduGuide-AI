import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type PremiumBadgeProps = HTMLAttributes<HTMLSpanElement>;

export function PremiumBadge({ className, ...props }: PremiumBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-cyan-300/35 bg-cyan-300/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]",
        "text-cyan-700 dark:text-cyan-200",
        className
      )}
      {...props}
    />
  );
}
