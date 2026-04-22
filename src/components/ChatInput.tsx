"use client";

import { FormEvent, KeyboardEvent, useState } from "react";
import { CornerDownLeft, SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSend: (message: string) => Promise<void> | void;
  isLoading: boolean;
}

export function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const [input, setInput] = useState("");

  async function submitMessage(event: FormEvent) {
    event.preventDefault();
    const value = input.trim();
    if (!value || isLoading) return;
    setInput("");
    await onSend(value);
  }

  async function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      const value = input.trim();
      if (!value || isLoading) return;
      setInput("");
      await onSend(value);
    }
  }

  return (
    <form onSubmit={submitMessage} className="rounded-3xl border border-white/20 bg-white/10 p-3 shadow-glass backdrop-blur-2xl">
      <div className="flex items-end gap-3">
        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Ask about courses, universities, careers, or academic concepts..."
          rows={2}
          className={cn(
            "h-16 w-full resize-none rounded-2xl border border-white/20 bg-slate-900/30 px-4 py-3 text-sm text-slate-50 outline-none transition placeholder:text-slate-400/80 focus:border-cyan-300/50 focus:ring-4 focus:ring-cyan-400/20",
            "bg-white/40 text-slate-900 placeholder:text-slate-600/80 dark:bg-slate-900/30 dark:text-slate-50 dark:placeholder:text-slate-400/80",
            "scrollbar-thin scrollbar-track-transparent scrollbar-thumb-cyan-400/40"
          )}
          maxLength={400}
          disabled={isLoading}
        />
        <Button
          type="submit"
          disabled={isLoading || !input.trim()}
          size="icon"
          variant="gradient"
          className="h-12 w-12 rounded-2xl"
          aria-label="Send message"
        >
          <SendHorizontal className="h-5 w-5" />
        </Button>
      </div>

      <div className="mt-2 flex items-center justify-end gap-1 text-[11px] text-slate-600/85 dark:text-slate-300/85">
        <CornerDownLeft className="h-3.5 w-3.5" />
        Press Enter to send
      </div>
    </form>
  );
}
