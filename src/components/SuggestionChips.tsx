"use client";

import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface SuggestionChipsProps {
  prompts: string[];
  onSelect: (prompt: string) => void;
  disabled?: boolean;
}

export function SuggestionChips({ prompts, onSelect, disabled }: SuggestionChipsProps) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {prompts.map((prompt, index) => (
        <motion.button
          key={prompt}
          type="button"
          onClick={() => onSelect(prompt)}
          disabled={disabled}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.04 }}
          className="group inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs text-slate-700 backdrop-blur-lg transition hover:border-cyan-300/45 hover:bg-cyan-300/10 hover:text-cyan-800 disabled:cursor-not-allowed disabled:opacity-60 dark:text-slate-100 dark:hover:text-cyan-100"
        >
          <Sparkles className="h-3.5 w-3.5 text-cyan-500/70 transition group-hover:text-cyan-700 dark:text-cyan-300/70 dark:group-hover:text-cyan-200" />
          {prompt}
        </motion.button>
      ))}
    </div>
  );
}
