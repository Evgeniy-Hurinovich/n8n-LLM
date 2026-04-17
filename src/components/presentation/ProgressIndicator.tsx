"use client";

import { motion } from "framer-motion";

type ProgressIndicatorProps = {
  active: number;
  total: number;
};

export function ProgressIndicator({ active, total }: ProgressIndicatorProps) {
  const pct = total > 0 ? ((active + 1) / total) * 100 : 0;
  return (
    <div className="pointer-events-none absolute left-0 right-0 top-0 z-40 h-0.5 bg-ink/5">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-accent via-accent-cyan to-accent-steel"
        initial={false}
        animate={{ scaleX: pct / 100 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "0% 50%" }}
      />
    </div>
  );
}
