"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export type ArchNode = {
  id: string;
  label: string;
  sub?: string;
};

type ArchitectureDiagramProps = {
  nodes: ArchNode[];
  onNodeClick?: (id: string) => void;
  activeId?: string | null;
  footer?: ReactNode;
};

export function ArchitectureDiagram({
  nodes,
  onNodeClick,
  activeId,
  footer,
}: ArchitectureDiagramProps) {
  return (
    <div className="w-full">
      <div className="flex flex-wrap items-stretch justify-center gap-2 md:gap-3 lg:flex-nowrap">
        {nodes.map((n, i) => {
          const active = activeId === n.id;
          return (
            <div key={n.id} className="flex items-center gap-2 md:gap-3">
              <motion.button
                type="button"
                onClick={() => onNodeClick?.(n.id)}
                className={`min-w-[100px] max-w-[140px] rounded-xl border px-3 py-3 text-left transition md:min-w-[120px] md:max-w-none md:px-4 ${
                  active
                    ? "border-accent/50 bg-accent/10 shadow-glow-sm"
                    : "border-ink/10 bg-surface/80 hover:border-accent/30 dark:border-white/10 dark:bg-surface-elevated/70"
                }`}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <div className="font-mono text-[20px] uppercase tracking-wider text-accent">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-ink">
                  {n.label}
                </div>
                {n.sub ? <div className="mt-1 text-[22px] text-ink-muted">{n.sub}</div> : null}
              </motion.button>
              {i < nodes.length - 1 ? (
                <ChevronRight
                  className="hidden h-5 w-5 shrink-0 text-ink-muted/50 lg:block"
                  aria-hidden
                />
              ) : null}
            </div>
          );
        })}
      </div>
      {footer ? (
        <div className="mt-4 text-center text-xs text-ink-muted">{footer}</div>
      ) : null}
    </div>
  );
}
