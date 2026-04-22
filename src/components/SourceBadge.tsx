import type { SourceTag } from "@/lib/types";
import { DatabaseZap } from "lucide-react";
import { cn } from "@/lib/utils";

interface SourceBadgeProps {
  source?: SourceTag;
  className?: string;
}

export function SourceBadge({ source, className }: SourceBadgeProps) {
  if (!source) return null;

  const badge = (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-cyan-300/30 bg-white/10 px-2.5 py-1 text-[11px] font-medium backdrop-blur-md dark:bg-white/10",
        "text-cyan-700 dark:text-cyan-100",
        className
      )}
    >
      <DatabaseZap className="h-3.5 w-3.5" />
      Source: {source.label}
    </span>
  );

  if (source.url) {
    return (
      <a href={source.url} target="_blank" rel="noreferrer" className="transition hover:opacity-80">
        {badge}
      </a>
    );
  }

  return badge;
}
