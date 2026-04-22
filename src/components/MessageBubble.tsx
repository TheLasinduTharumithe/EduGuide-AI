"use client";

import { motion } from "framer-motion";
import { Bot, Check, Copy, UserRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { ChatMessage } from "@/lib/types";
import { SourceBadge } from "@/components/SourceBadge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isAssistant = message.role === "assistant";
  const canCopy = isAssistant;
  const [copied, setCopied] = useState(false);

  function copyText() {
    if (!canCopy) return;
    void navigator.clipboard.writeText(message.content);
    setCopied(true);
    toast.success("Answer copied");
    setTimeout(() => setCopied(false), 1200);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex w-full", isAssistant ? "justify-start" : "justify-end")}
    >
      <div className={cn("flex max-w-[92%] items-start gap-3 sm:max-w-[86%]", isAssistant ? "" : "flex-row-reverse")}>
        <div
          className={cn(
            "mt-1.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
            isAssistant
              ? "border-cyan-300/35 bg-cyan-400/15 text-cyan-700 dark:text-cyan-100"
              : "border-indigo-200/35 bg-indigo-500/20 text-indigo-700 dark:text-indigo-100"
          )}
        >
          {isAssistant ? <Bot className="h-4 w-4" /> : <UserRound className="h-4 w-4" />}
        </div>

        <div
          className={cn(
            "rounded-3xl px-4 py-3 shadow-glass",
            isAssistant
              ? "border border-white/20 bg-white/25 text-slate-900 backdrop-blur-xl dark:bg-white/10 dark:text-slate-100"
              : "bg-primary-gradient text-white"
          )}
        >
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
          {isAssistant && (
            <div className="mt-3 flex items-center gap-2">
              <SourceBadge source={message.source} />
              <Button type="button" onClick={copyText} size="icon" variant="ghost" className="h-7 w-7 rounded-full border border-white/20 bg-white/10 p-0">
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
              </Button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
