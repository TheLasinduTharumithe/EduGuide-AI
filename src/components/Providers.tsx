"use client";

import type { ReactNode } from "react";
import { Toaster } from "sonner";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <>
      {children}
      <Toaster
        richColors
        position="top-right"
        toastOptions={{
          classNames: {
            toast: "rounded-2xl border border-white/20 bg-slate-950/80 text-slate-100",
            title: "text-sm",
            description: "text-xs text-slate-300"
          }
        }}
      />
    </>
  );
}
