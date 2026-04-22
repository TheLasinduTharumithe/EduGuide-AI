import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/glass-card";

interface SectionCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  className?: string;
}

export function SectionCard({ title, description, icon, className }: SectionCardProps) {
  return (
    <GlassCard className={cn("group p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30", className)}>
      <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/30 to-indigo-500/30 text-cyan-700 shadow-glow-soft dark:text-cyan-100">
        {icon}
      </div>
      <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200/85">{description}</p>
    </GlassCard>
  );
}
