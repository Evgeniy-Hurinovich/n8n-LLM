"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealCardProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  onClick?: () => void;
  elevated?: boolean;
};

export function RevealCard({
  children,
  delay = 0,
  className = "",
  onClick,
  elevated,
}: RevealCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`rounded-2xl border border-ink/10 bg-surface/90 p-5 shadow-sm backdrop-blur-sm transition dark:border-white/10 dark:bg-surface-elevated/85 ${
        onClick
          ? "cursor-pointer hover:border-accent/35 hover:shadow-glow-sm focus-visible:focus-ring"
          : ""
      } ${elevated ? "shadow-[0_0_0_1px_rgb(var(--accent)/0.12)]" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
