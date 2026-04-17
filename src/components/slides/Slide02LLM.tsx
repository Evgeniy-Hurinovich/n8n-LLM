"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { RevealCard } from "@/components/ui/RevealCard";
import { SlideHeader, SlideShell } from "./slide-chrome";

type SlideProps = { slideIndex: number };

const PIPELINE = [
  { id: "in", label: "Input", sub: "prompt / контекст" },
  { id: "tr", label: "Transformer", sub: "внимание + стек слоёв" },
  { id: "tok", label: "Token prediction", sub: "распределение вероятностей" },
  { id: "out", label: "Response", sub: "текст как выборка" },
];

const STRENGTHS = [
  "Сильная генерация и перефразирование на естественном языке.",
  "Суммаризация длинных текстов при корректном контекстном окне.",
  "Извлечение структуры: таблицы, bullet points, черновики писем.",
];

const WEAK = [
  "Нет гарантированной фактологии без внешних источников.",
  "Знания ограничены датой обучения и отсутствием внутренних данных.",
  "Сложно объяснимость и воспроизводимость без трассировки источников.",
];

export function Slide02LLM({ slideIndex }: SlideProps) {
  const [tab, setTab] = useState<"pro" | "con">("pro");
  const [node, setNode] = useState<string | null>(null);

  return (
    <SlideShell slideIndex={slideIndex} variant="interactive-particles">
      <div className="relative z-20 flex min-h-0 flex-1 flex-col">
        <SlideHeader
          kicker="Базовый слой"
          title="Что такое LLM"
          subtitle="Вероятностный языковой движок: не «корпоративная база знаний», а механизм выбора следующего токена."
        />

        <div className="grid flex-1 gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <ArchitectureDiagram
              nodes={PIPELINE}
              activeId={node}
              onNodeClick={(id) => setNode((n) => (n === id ? null : id))}
              footer={
                <span className="font-mono text-[20px] text-ink-muted">
                  Клик по узлу подсвечивает этап цепочки.
                </span>
              }
            />
            <div className="mt-6 rounded-xl border border-ink/10 bg-surface/60 p-4 text-xs text-ink-muted dark:border-white/10 dark:bg-surface-elevated/55">
              {node === "in" ? (
                <p>Вход задаёт намерение: инструкции, стиль, ограничения длины.</p>
              ) : node === "tr" ? (
                <p>
                  Трансформер строит представления токенов с учётом всего контекста
                  окна внимания.
                </p>
              ) : node === "tok" ? (
                <p>
                  На каждом шаге модель выдаёт распределение по словарю; ответ —
                  последовательность сэмплированных токенов.
                </p>
              ) : node === "out" ? (
                <p>Итог — текст; его фактичность не «вшита», а зависит от входа и политик.</p>
              ) : (
                <p>Выберите узел схемы, чтобы увидеть роль этапа.</p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="inline-flex rounded-full border border-ink/10 bg-surface/70 p-1 dark:border-white/10 dark:bg-surface-elevated/70">
              {(
                [
                  ["pro", "Сильные стороны"],
                  ["con", "Ограничения"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    tab === id
                      ? "bg-surface-elevated text-ink shadow-sm dark:bg-[rgb(var(--bg))]"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3"
              >
                {(tab === "pro" ? STRENGTHS : WEAK).map((t, i) => (
                  <RevealCard key={t} delay={0.05 * i}>
                    <p className="text-sm leading-relaxed text-ink-muted">{t}</p>
                  </RevealCard>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
