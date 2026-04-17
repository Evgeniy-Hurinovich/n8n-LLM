"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { ReactNode } from "react";

export type TimelineStep = {
  id: string;
  title: string;
  caption: string;
  detail: ReactNode;
  effect: ReactNode;
};

type TimelineFlowProps = {
  steps: TimelineStep[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onBusinessEffect?: (id: string) => void;
};

export function TimelineFlow({
  steps,
  activeId,
  onSelect,
  onBusinessEffect,
}: TimelineFlowProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-stretch md:gap-0">
      {steps.map((s, i) => {
        const active = activeId === s.id;
        return (
          <div key={s.id} className="flex flex-1 md:flex-col">
            <div
              role="button"
              tabIndex={0}
              onClick={() => onSelect(s.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(s.id);
                }
              }}
              className={`flex flex-1 cursor-pointer flex-col rounded-2xl border p-4 text-left outline-none transition focus-visible:focus-ring md:rounded-none md:border-y md:border-l md:p-4 ${
                i === steps.length - 1 ? "md:border-r md:rounded-r-2xl" : ""
              } ${i === 0 ? "md:rounded-l-2xl" : ""} ${
                active
                  ? "border-accent/40 bg-accent/8 shadow-glow-sm md:z-10"
                  : "border-ink/10 bg-surface/75 hover:border-accent/25 dark:border-white/10 dark:bg-surface-elevated/65"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-elevated font-mono text-[22px] text-accent ring-1 ring-ink/10 dark:ring-white/10">
                  {active ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <div>
                  <div className="font-display text-sm font-semibold text-ink">
                    {s.title}
                  </div>
                  <div className="text-[20px] text-ink-muted">{s.caption}</div>
                </div>
              </div>
              {active ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 text-xs leading-relaxed text-ink-muted"
                >
                  {s.detail}
                  {onBusinessEffect ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onBusinessEffect(s.id);
                      }}
                      className="mt-2 block text-xs font-medium text-accent hover:underline"
                    >
                      Эффект для бизнеса →
                    </button>
                  ) : null}
                </motion.div>
              ) : null}
            </div>
            {i < steps.length - 1 ? (
              <div
                className="hidden w-px bg-gradient-to-b from-transparent via-ink/20 to-transparent md:block md:h-auto md:w-full md:bg-gradient-to-r"
                aria-hidden
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
