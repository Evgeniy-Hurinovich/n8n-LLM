"use client";

import { motion } from "framer-motion";

const LABELS = [
  "Hero",
  "LLM",
  "Ассистент",
  "Лимиты",
  "RAG",
  "Агенты",
  "n8n",
  "Стек",
  "A2",
  "Итог",
];

type SlideNavigationRailProps = {
  active: number;
  total: number;
  onSelect: (index: number) => void;
};

export function SlideNavigationRail({
  active,
  total,
  onSelect,
}: SlideNavigationRailProps) {
  return (
    <nav
      className="pointer-events-auto fixed bottom-0 left-0 right-0 z-50 border-t border-ink/10 bg-[rgb(var(--rail-bg))] px-3 py-0 backdrop-blur-xl dark:border-white/10"
      aria-label="Навигация по слайдам"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 overflow-x-auto pb-1 pt-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {Array.from({ length: total }).map((_, i) => {
          const isActive = i === active;
          const label = LABELS[i] ?? `${i + 1}`;
          return (
            <button
              key={i}
              type="button"
              onClick={() => onSelect(i)}
              className={`relative flex min-w-[52px] flex-col items-center gap-1 rounded-lg px-2 py-1.5 text-[22px] font-medium tracking-wide transition focus-visible:focus-ring ${
                isActive
                  ? "text-ink"
                  : "text-ink-muted hover:text-ink"
              }`}
              aria-current={isActive ? "true" : undefined}
              aria-label={`Слайд ${i + 1}: ${label}`}
            >
              <span
                className={`font-mono text-[20px] uppercase ${
                  isActive ? "text-accent" : "text-ink-muted"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="hidden sm:inline">{label}</span>
              {isActive ? (
                <motion.span
                  layoutId="rail-dot"
                  className="absolute -bottom-0.5 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
