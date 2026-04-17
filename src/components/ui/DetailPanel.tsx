"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Expand, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { DetailPayload } from "@/components/presentation/presentation-context";

type DetailPanelProps = {
  open: boolean;
  payload: DetailPayload | null;
  onClose: () => void;
};

export function DetailPanel({ open, payload, onClose }: DetailPanelProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (previewOpen) setPreviewOpen(false);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, previewOpen]);

  useEffect(() => {
    if (!open) setPreviewOpen(false);
  }, [open]);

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
              className="relative flex-1 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-ink-muted"
              style={{
                backgroundImage:
                  "linear-gradient(rgb(var(--surface-elevated) / 0.78), rgb(var(--surface-elevated) / 0.78)), url('https://cdn.gamma.app/4o7i2buq6cvjfa9/generated-images/DluKvjHW8AsCLMiEQXRDK.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              {payload.imageSrc ? (
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="absolute right-4 top-[116px] z-10 inline-flex h-8 w-8 items-center justify-center rounded-md border border-ink/20 bg-surface-elevated/85 text-ink-muted transition hover:text-ink focus-visible:focus-ring dark:border-white/20"
                  aria-label="Открыть изображение"
                  title="Открыть изображение"
                >
                  <Expand className="h-4 w-4" />
                </button>
              ) : null}
              {payload.body}
            </div>
          </motion.aside>
          <AnimatePresence>
            {previewOpen && payload.imageSrc ? (
              <motion.button
                type="button"
                aria-label="Закрыть изображение"
                className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/70 p-6 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setPreviewOpen(false)}
              >
                <motion.img
                  src={payload.imageSrc}
                  alt="Схема аналитики"
                  className="h-auto max-h-[90vh] w-auto max-w-[90vw] rounded-xl border border-white/10 object-contain shadow-glow"
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.98, opacity: 0 }}
                />
              </motion.button>
            ) : null}
          </AnimatePresence>
        </>
      ) : null}
    </AnimatePresence>
  );
}
