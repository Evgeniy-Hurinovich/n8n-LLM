"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Bell,
  Bot,
  CheckCircle2,
  Database,
  Play,
  Search,
  Server,
} from "lucide-react";
import { usePresentation } from "@/components/presentation/presentation-context";
import { WorkflowNode } from "@/components/ui/WorkflowNode";
import { SlideHeader, SlideShell } from "./slide-chrome";

type SlideProps = { slideIndex: number };

const NODES = [
  { id: "t", title: "Trigger", sub: "webhook / cron", icon: Play },
  { id: "r", title: "Retrieve", sub: "docs / API", icon: Server },
  { id: "s", title: "Search / Embed", sub: "chunk → vec", icon: Search },
  { id: "l", title: "LLM", sub: "policy + ctx", icon: Bot },
  { id: "v", title: "Validate", sub: "schema / QA", icon: CheckCircle2 },
  { id: "w", title: "Save", sub: "Supabase / DWH", icon: Database },
  { id: "n", title: "Оповещение", sub: "email / IM", icon: Bell },
] as const;

const COPY: Record<string, string> = {
  t: "Триггер задаёт SLA (Service Level Agreement — целевой уровень сервиса: ожидаемое время реакции, допустимая задержка и стабильность выполнения) и контекст запуска: событие из системы или расписание для регулярной аналитики.",
  r: "Извлечение первичных данных: документы, метаданные проектов, справочники — с учётом прав доступа. На практике это шаг, где система выбирает только релевантные источники по теме запроса и отсекает всё лишнее до передачи данных в следующий этап.",
  s: "Сегментация текста, эмбеддинги, запись в векторное хранилище; гибридный поиск при необходимости.",
  l: "Вызов модели с инструкцией и собранным контекстом; параметры температуры и стоп‑слова.",
  v: "Автоматические проверки: типы, диапазоны, обязательные поля, согласованность с источниками.",
  w: "Сохранение результата: версии, ссылки на происхождение данных и статусы для последующих шагов.",
  n: "Доставка результата заинтересованным ролям и эскалации при отклонениях.",
};

export function Slide07N8n({ slideIndex }: SlideProps) {
  const [active, setActive] = useState<string | null>(null);
  const { openDetail } = usePresentation();
  const current = active ? NODES.find((n) => n.id === active) : undefined;

  return (
    <SlideShell slideIndex={slideIndex}>
      <SlideHeader
        kicker="Оркестрация"
        title="n8n как ETL для смыслов"
        subtitle="Не просто маппинг полей: управляемая логика извлечения, генерации, валидации и маршрутизации результата."
      />

      <div className="relative flex-1 overflow-x-auto pb-2">
        <div className="relative mt-2 flex min-w-[880px] items-center gap-2 px-1">
          <motion.div
            className="pointer-events-none absolute left-8 right-8 top-[52%] h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent"
            initial={{ scaleX: 0.3, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
          {NODES.map((n, i) => (
            <div key={n.id} className="relative z-10 flex items-center gap-2">
              <WorkflowNode
                icon={n.icon}
                title={n.title}
                subtitle={n.sub}
                active={active === n.id}
                onClick={() => setActive((c) => (c === n.id ? null : n.id))}
              />
              {i < NODES.length - 1 ? (
                <div className="hidden h-px w-6 bg-gradient-to-r from-accent/40 to-accent/5 md:block" />
              ) : null}
            </div>
          ))}
        </div>
      </div>

      {current ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-2xl border border-ink/10 bg-surface/75 p-4 dark:border-white/10 dark:bg-surface-elevated/65"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="font-mono text-[13px] uppercase tracking-wider text-accent">
                Узел: {current.title}
              </div>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
                {COPY[current.id]}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openDetail({
                  title: `Детализация: ${current.title}`,
                  body: (
                    <div className="space-y-3 text-sm leading-relaxed">
                      <p>{COPY[current.id]}</p>
                      <p className="text-ink-muted">
                        На уровне предприятия узел сопровождается журналами, идемпотентностью
                        повторных запусков и контрактом данных со смежными системами.
                      </p>
                    </div>
                  ),
                })
              }
              className="shrink-0 rounded-full border border-accent/35 px-4 py-2 text-xs font-medium text-accent transition hover:bg-accent/10"
            >
              Развернуть
            </button>
          </div>
        </motion.div>
      ) : (
        <p className="mt-4 text-xs text-ink-muted">
          Клик по узлу — краткое описание (уровень 1). Кнопка «Развернуть» — уровень 2.
        </p>
      )}
    </SlideShell>
  );
}
