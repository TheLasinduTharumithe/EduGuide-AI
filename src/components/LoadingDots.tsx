"use client";

import { motion } from "framer-motion";

export function LoadingDots() {
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          className="h-2 w-2 rounded-full bg-cyan-300"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.7, repeat: Number.POSITIVE_INFINITY, delay: index * 0.12 }}
        />
      ))}
    </div>
  );
}
