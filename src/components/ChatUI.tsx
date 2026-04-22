"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpenText, RotateCcw } from "lucide-react";
import { ChatInput } from "@/components/ChatInput";
import { LoadingDots } from "@/components/LoadingDots";
import { MessageBubble } from "@/components/MessageBubble";
import { SuggestionChips } from "@/components/SuggestionChips";
import { DEFAULT_PROMPTS } from "@/lib/prompts";
import { createId } from "@/lib/helpers";
import type { ChatApiResponse, ChatMessage } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { PremiumBadge } from "@/components/ui/premium-badge";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function ChatUI() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const shouldStickToBottomRef = useRef(true);

  const suggestions = useMemo(() => DEFAULT_PROMPTS, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || !shouldStickToBottomRef.current) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth"
    });
  }, [messages, isLoading]);

  async function submitMessage(content: string) {
    const cleaned = content.trim();
    if (!cleaned || isLoading) return;
    shouldStickToBottomRef.current = true;

    const userMessage: ChatMessage = {
      id: createId(),
      role: "user",
      content: cleaned,
      createdAt: new Date().toISOString()
    };

    setMessages((previous) => [...previous, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: cleaned })
      });

      const data = (await response.json()) as ChatApiResponse;
      const assistantMessage: ChatMessage = {
        id: createId(),
        role: "assistant",
        content: data.reply,
        source: data.source,
        createdAt: new Date().toISOString()
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          id: createId(),
          role: "assistant",
          content: "I could not process that right now. Please try again.",
          createdAt: new Date().toISOString()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function clearConversation() {
    setMessages([]);
    shouldStickToBottomRef.current = true;
  }

  function handleChatScroll() {
    const container = scrollContainerRef.current;
    if (!container) return;
    const distanceFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
    shouldStickToBottomRef.current = distanceFromBottom < 120;
  }

  return (
    <div className="space-y-5">
      <header className="sticky top-[84px] z-30">
        <GlassCard className="rounded-3xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-2">
              <PremiumBadge>AI Counseling Workspace</PremiumBadge>
              <div>
                <h1 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-50">EduGuide AI Counselor</h1>
                <p className="text-sm text-slate-700/85 dark:text-slate-300/85">Ask anything about universities, courses, careers, and academic concepts.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link href="/">
                <Button variant="ghost" className="h-9 px-3">
                  <ArrowLeft className="h-4 w-4" />
                  Home
                </Button>
              </Link>
              <Button type="button" onClick={clearConversation} disabled={messages.length === 0} variant="glass" className="h-9 px-3">
                <RotateCcw className="h-4 w-4" />
                Clear
              </Button>
            </div>
          </div>
        </GlassCard>
      </header>

      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-slate-600/80 dark:text-slate-300/80">
          <BookOpenText className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
          Quick Prompts
        </div>
        <SuggestionChips prompts={suggestions} onSelect={submitMessage} disabled={isLoading} />
      </section>

      <GlassCard className="relative min-h-[500px] overflow-hidden rounded-3xl p-4 sm:p-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-cyan-400/10 to-transparent" />
        <div ref={scrollContainerRef} onScroll={handleChatScroll} className="h-[56vh] min-h-[400px] space-y-4 overflow-y-auto pr-2 custom-scrollbar">
          {messages.length === 0 && (
            <div className="flex h-full items-center justify-center">
              <div className="max-w-xl rounded-3xl border border-white/20 bg-white/10 px-6 py-8 text-center backdrop-blur-xl">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">Welcome to your AI education desk</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Try topics like university admissions, scholarship planning, SDLC explanations, machine learning, or career guidance.
                </p>
              </div>
            </div>
          )}

          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3 py-2 text-sm text-slate-700 backdrop-blur-xl dark:text-slate-300"
            >
              <LoadingDots />
              EduGuide AI is thinking...
            </motion.div>
          )}
        </div>
      </GlassCard>

      <ChatInput onSend={submitMessage} isLoading={isLoading} />
    </div>
  );
}
