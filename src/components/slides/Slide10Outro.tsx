"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { RevealCard } from "@/components/ui/RevealCard";
import { SlideShell } from "./slide-chrome";

type SlideProps = { slideIndex: number };

const TAKEAWAYS = [
  {
    id: "t1",
    title: "LLM — интерфейс, не истина",
    body: "Модель задаёт тон и структуру ответа; фактологию обеспечивают источники, политики и валидация.",
  },
  {
    id: "t2",
    title: "RAG приземляет AI на знания компании",
    body: "Векторная память и метаданные превращают общий движок в корпоративно-заземлённую систему.",
  },
  {
    id: "t3",
    title: "Агенты переводят диалог в действие",
    body: "От ответа к цепочке шагов с инструментами, журналами и контролем качества на выходе.",
  },
  {
    id: "t4",
    title: "n8n + память + инфраструктура",
    body: "Оркестрация смыслов на привычной шине интеграций — без потери управляемости и аудита.",
  },
] as const;

const LENSES: Record<
  "biz" | "bi" | "arch",
  { label: string; bullets: string[] }
> = {
  biz: {
    label: "Для бизнеса",
    bullets: [
      "Быстрее решения на базе документов и метрик — меньше хаотичных согласований.",
      "Прозрачные ссылки на источники повышают доверие к цифрам на совещаниях.",
      "Снижение рутины поиска и онбординга в сложных проектах.",
    ],
  },
  bi: {
    label: "Для BI-команды",
    bullets: [
      "Меньше ad-hoc запросов «срочно собери»: шаблоны запросов и проверяемый SQL.",
      "Единый контур lineage: от вопроса к таблицам и обратно к документам.",
      "Контроль качества данных через автоматические проверки и пороги.",
    ],
  },
  arch: {
    label: "Для архитекторов",
    bullets: [
      "Разделение: UI → orchestration → LLM → vector → sources с явными контрактами.",
      "Гибрид cloud/self-hosted без смены бизнес-логики workflow.",
      "Расширяемость новыми агентами и политиками без переписывания ядра.",
    ],
  },
};

export function Slide10Outro({ slideIndex }: SlideProps) {
  const [lens, setLens] = useState<"biz" | "bi" | "arch">("biz");

  return (
    <SlideShell slideIndex={slideIndex}>
      <div className="relative z-10 flex flex-col">
        <header className="mb-6 max-w-3xl">
          <p className="font-mono text-[14px] uppercase tracking-[0.2em] text-accent">
            Завершение
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Выводы и следующий шаг
          </h1>
        </header>

        <div className="-mt-[20px] grid gap-[19px] md:grid-cols-2">
          {TAKEAWAYS.map((t, i) => (
            <RevealCard key={t.id} delay={0.06 * i} className="py-[18px]">
              <div className="font-mono text-[15px] uppercase tracking-wider text-accent">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-0 py-0 font-display text-lg font-semibold text-ink">{t.title}</h3>
              <p className="mt-[6px] text-sm leading-relaxed text-ink-muted">{t.body}</p>
            </RevealCard>
          ))}
        </div>

        <div className="mt-[22px] rounded-2xl border border-accent/25 bg-accent/5 px-5 py-[8px] md:px-6 md:py-[8px]">
          <p className="text-sm leading-relaxed text-ink md:text-base">
            Следующий этап эволюции аналитики — не просто смотреть на данные, а взаимодействовать с
            ними и действовать через них: от вопроса к проверяемому инсайту и управляемым шагам.
          </p>
        </div>

        <div className="mt-[12px]">
          <p className="mb-[8px] font-mono text-[15px] uppercase tracking-wider text-ink-muted">
            Перспектива
          </p>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["biz", "Для бизнеса"],
                ["bi", "Для BI-команды"],
                ["arch", "Для архитекторов"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setLens(id)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                  lens === id
                    ? "border-accent/45 bg-surface-elevated text-ink shadow-sm dark:bg-[rgb(var(--bg))]"
                    : "border-ink/10 text-ink-muted hover:text-ink dark:border-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={lens}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-[12px] rounded-2xl border border-ink/10 bg-surface/70 px-5 py-[12px] dark:border-white/10 dark:bg-surface-elevated/65"
            >
              <div className="font-display text-sm font-semibold text-ink">
                {LENSES[lens].label}
              </div>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                {LENSES[lens].bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SlideShell>
  );
}
