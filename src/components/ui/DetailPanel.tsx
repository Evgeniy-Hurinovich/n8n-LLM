"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import type { DetailPayload } from "@/components/presentation/presentation-context";

type DetailPanelProps = {
  open: boolean;
  payload: DetailPayload | null;
  onClose: () => void;
};

export function DetailPanel({ open, payload, onClose }: DetailPanelProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && payload ? (
        <>
          <motion.button
            type="button"
            aria-label="Закрыть панель"
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
            className="fixed bottom-0 right-0 top-0 z-[70] flex w-full max-w-md flex-col border-l border-ink/10 bg-surface-elevated/95 shadow-glow backdrop-blur-xl dark:border-white/10"
            initial={{ x: 48, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 36, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 px-6 py-5 dark:border-white/10">
              <h2
                id="detail-title"
                className="font-display text-lg font-semibold tracking-tight text-ink"
              >
                {payload.title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-2 text-ink-muted transition hover:bg-surface hover:text-ink focus-visible:focus-ring"
                aria-label="Закрыть"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div
              className="flex-1 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-ink-muted"
              style={{
                backgroundImage:
                  "linear-gradient(rgb(var(--surface-elevated) / 0.78), rgb(var(--surface-elevated) / 0.78)), url('https://cdn.gamma.app/4o7i2buq6cvjfa9/generated-images/DluKvjHW8AsCLMiEQXRDK.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              {payload.body}
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
