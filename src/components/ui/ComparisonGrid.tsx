"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export type ComparisonRow = {
  id: string;
  assistant: string;
  agent: string;
  detail: ReactNode;
  example: ReactNode;
};

type ComparisonGridProps = {
  rows: ComparisonRow[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onDeepDive?: (id: string) => void;
};

export function ComparisonGrid({
  rows,
  activeId,
  onSelect,
  onDeepDive,
}: ComparisonGridProps) {
  return (
    <div className="grid gap-3">
      {rows.map((row, i) => {
        const open = activeId === row.id;
        return (
          <motion.div
            key={row.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelect(row.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(row.id);
              }
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 * i, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`w-full cursor-pointer rounded-2xl border text-left outline-none transition focus-visible:focus-ring ${
              open
                ? "border-accent/40 bg-accent/8 shadow-glow-sm"
                : "border-ink/10 bg-surface/80 hover:border-accent/25 dark:border-white/10 dark:bg-surface-elevated/70"
            }`}
          >
            <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-2 md:gap-6">
              <div>
                <div className="font-mono text-[20px] uppercase tracking-wider text-ink-muted">
                  Ассистент
                </div>
                <p className="mt-1 text-sm text-ink">{row.assistant}</p>
              </div>
              <div>
                <div className="font-mono text-[20px] uppercase tracking-wider text-ink-muted">
                  Агент
                </div>
                <p className="mt-1 text-sm text-ink">{row.agent}</p>
              </div>
            </div>
            {open ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="border-t border-ink/10 px-4 pb-4 pt-3 dark:border-white/10"
              >
                <p className="text-xs leading-relaxed text-ink-muted">{row.detail}</p>
                {onDeepDive ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeepDive(row.id);
                    }}
                    className="mt-3 text-xs font-medium text-accent hover:underline"
                  >
                    Пример сценария →
                  </button>
                ) : null}
              </motion.div>
            ) : null}
          </motion.div>
        );
      })}
    </div>
  );
}
