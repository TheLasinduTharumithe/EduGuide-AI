import Link from "next/link";
import { GraduationCap, MessageSquareText } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/25 px-4 py-3 shadow-glass backdrop-blur-2xl dark:bg-slate-950/45">
          <Link href="/" className="inline-flex items-center gap-2 text-slate-900 dark:text-slate-50">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary-gradient text-white">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="font-display text-base font-semibold tracking-tight">{APP_NAME}</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link href="/chat">
              <Button variant="glass" className="h-9 px-3 text-xs">
                <MessageSquareText className="h-4 w-4" />
                Chat
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
