import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="space-y-3">
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-700/90 dark:text-cyan-300/90">{eyebrow}</p> : null}
      <h2 className="font-display text-3xl font-semibold leading-tight text-slate-900 dark:text-slate-100 sm:text-4xl">{title}</h2>
      {description ? <p className="max-w-3xl text-sm leading-relaxed text-slate-700/90 dark:text-slate-300/85">{description}</p> : null}
    </div>
  );
}
