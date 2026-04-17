"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ImageIcon } from "lucide-react";
import { useState, type ReactNode } from "react";

export type ComparisonRow = {
  id: string;
  assistant: string;
  agent: string;
  detail: ReactNode;
  example: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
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
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [previewAlt, setPreviewAlt] = useState("Схема сравнения");

  return (
    <>
      <div className="grid gap-3">
        {rows.map((row, i) => {
          const open = activeId === row.id;
          return (
            <div key={row.id} className="space-y-2">
              <motion.div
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
              {row.imageSrc ? (
                <div className="px-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewSrc(row.imageSrc ?? null);
                      setPreviewAlt(row.imageAlt ?? "Схема сравнения");
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-accent/35 bg-surface-elevated/85 text-ink-muted transition hover:text-ink focus-visible:focus-ring dark:border-white/20"
                    aria-label="Открыть схему"
                    title="Открыть схему"
                  >
                    <ImageIcon className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      <AnimatePresence>
        {previewSrc ? (
          <motion.button
            type="button"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/70 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewSrc(null)}
            aria-label="Закрыть схему"
          >
            <motion.img
              src={previewSrc}
              alt={previewAlt}
              className="h-auto max-h-[90vh] w-auto max-w-[90vw] rounded-xl border border-white/10 object-contain shadow-glow"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
            />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </>
  );
}
