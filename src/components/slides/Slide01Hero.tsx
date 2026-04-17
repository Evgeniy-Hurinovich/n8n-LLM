"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { usePresentation } from "@/components/presentation/presentation-context";
import { RevealCard } from "@/components/ui/RevealCard";
import { SlideShell } from "./slide-chrome";

const KEYWORDS = [
  {
    id: "llm",
    label: "LLM",
    short: "Вероятностный языковой движок: хорош в формулировках, слаб без контекста компании.",
    moreTitle: "LLM в корпоративной логике",
    moreBody:
      "Большая языковая модель предсказывает следующий токен по статистике обучения. Для executive-коммуникаций и черновых формулировок — мощный слой. Для фактов по внутренним регламентам — требует RAG и политик доступа.",
  },
  {
    id: "rag",
    label: "RAG",
    short: "Подмешивает релевантные фрагменты знаний к запросу до ответа модели.",
    moreTitle: "Retrieval-Augmented Generation",
    moreBody:
      "Запрос превращается в вектор, из корпоративного индекса извлекаются ближайшие по смыслу документы, затем модель отвечает с опорой на предоставленный контекст — снижая галлюцинации по внутренним темам.",
  },
  {
    id: "agents",
    label: "Agents",
    short: "Цель → план → инструменты → проверка. Не только ответ, а управляемая цепочка действий.",
    moreTitle: "Агентная логика",
    moreBody:
      "Агент получает бизнес-цель, декомпозирует шаги, вызывает API/SQL/поиск, валидирует промежуточные результаты и останавливается по политикам. Это сдвиг от «спросил-ответил» к «поручил-исполнил».",
  },
  {
    id: "n8n",
    label: "n8n",
    short: "Оркестрация потоков данных и вызовов моделей с контролем и наблюдаемостью.",
    moreTitle: "n8n как шина процессов",
    moreBody:
      "Визуальные workflow объединяют триггеры, извлечение, LLM, валидацию, запись в хранилища и уведомления. Повторяемость, версионирование и интеграции без «скриптового болота».",
  },
] as const;

type SlideProps = { slideIndex: number };

export function Slide01Hero({ slideIndex }: SlideProps) {
  const [active, setActive] = useState<string | null>(null);
  const { openDetail } = usePresentation();
  const current = KEYWORDS.find((k) => k.id === active);

  return (
    <SlideShell slideIndex={slideIndex} variant="hero-mesh">
      <div className="relative z-10 flex flex-1 flex-col justify-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-[22px] uppercase tracking-[0.28em] text-accent"
        >
          Executive briefing
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-[18ch] font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-ink"
        >
          От чат-ботов к AI-агентам
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-xl font-display text-lg text-ink-muted md:text-xl"
        >
          Новая эра автоматизации с n8n
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-sm leading-relaxed text-ink-muted md:text-[30px]"
        >
          From reactive assistants to proactive AI systems for BI and consulting:
          управляемые цепочки, корпоративная память и исполнение действий — без хаоса
          самописных скриптов.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap gap-3"
        >
          {KEYWORDS.map((k, i) => {
            const on = active === k.id;
            return (
              <button
                key={k.id}
                type="button"
                onClick={() => setActive(on ? null : k.id)}
                className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider transition ${
                  on
                    ? "border-accent/50 bg-accent/12 text-ink shadow-glow-sm"
                    : "border-ink/15 bg-surface/70 text-ink-muted hover:border-accent/35 hover:text-ink hover:shadow-glow-sm dark:border-white/10 dark:bg-surface-elevated/70"
                }`}
              >
                {k.label}
              </button>
            );
          })}
        </motion.div>
      </div>

      <div className="relative z-10 mt-8 max-w-xl">
        <div className="min-h-[140px]">
          <AnimatePresence mode="wait">
            {current ? (
              <RevealCard key={current.id} delay={0} elevated>
                <div className="font-mono text-[20px] uppercase tracking-wider text-accent">
                  {current.label}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {current.short}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    openDetail({
                      title: current.moreTitle,
                      body: current.moreBody,
                    })
                  }
                  className="mt-4 text-xs font-medium text-accent hover:underline"
                >
                  Развернуть пояснение
                </button>
              </RevealCard>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-2xl border border-dashed border-ink/15 px-4 py-6 text-center text-xs text-ink-muted dark:border-white/15"
              >
                Наведите на тезисы выше — клик откроет краткую карточку. Второй уровень —
                структурированное пояснение.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SlideShell>
  );
}
