"use client";

import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-2xl text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        gradient: "bg-primary-gradient px-5 py-2.5 text-white shadow-glow hover:scale-[1.01] hover:shadow-glow-soft active:scale-[0.99]",
        ghost:
          "border border-border/70 bg-white/5 px-4 py-2 text-foreground hover:border-cyan-300/50 hover:bg-white/10 dark:bg-slate-900/20 dark:hover:bg-slate-900/40",
        glass:
          "border border-white/20 bg-white/15 px-4 py-2 text-foreground backdrop-blur-xl hover:bg-white/20 dark:border-white/10 dark:bg-white/10 dark:hover:bg-white/15"
      },
      size: {
        default: "",
        icon: "h-10 w-10 rounded-xl px-0 py-0"
      }
    },
    defaultVariants: {
      variant: "gradient",
      size: "default"
    }
  }
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
