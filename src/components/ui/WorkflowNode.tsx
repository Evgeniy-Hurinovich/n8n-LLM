"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

type WorkflowNodeProps = {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  active?: boolean;
  onClick?: () => void;
};

export function WorkflowNode({
  icon: Icon,
  title,
  subtitle,
  active,
  onClick,
}: WorkflowNodeProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={`relative flex min-w-[108px] flex-col items-start rounded-xl border px-3 py-3 text-left transition md:min-w-[120px] md:px-4 ${
        active
          ? "border-accent/45 bg-accent/10 shadow-glow-sm"
          : "border-ink/10 bg-surface/85 hover:border-accent/28 dark:border-white/10 dark:bg-surface-elevated/75"
      }`}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.22 }}
    >
      <Icon
        className={`mb-2 h-4 w-4 ${active ? "text-accent-cyan" : "text-ink-muted"}`}
        aria-hidden
      />
      <span className="font-display text-sm font-semibold text-ink">{title}</span>
      {subtitle ? <span className="mt-1 font-mono text-[15px] text-ink-muted">{subtitle}</span> : null}
    </motion.button>
  );
}
