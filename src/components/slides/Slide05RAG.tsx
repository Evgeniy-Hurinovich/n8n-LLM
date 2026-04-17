"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { usePresentation } from "@/components/presentation/presentation-context";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { SlideHeader, SlideShell } from "./slide-chrome";

type SlideProps = { slideIndex: number };

const STEPS = [
  { id: "q", label: "Question", sub: "естественный язык" },
  { id: "e", label: "Embedding", sub: "вектор запроса" },
  { id: "v", label: "Vector search", sub: "ближайшие смыслы" },
  { id: "c", label: "Context", sub: "фрагменты документов" },
  { id: "l", label: "LLM", sub: "генерация с опорой" },
  { id: "a", label: "Grounded answer", sub: "с привязкой к источникам" },
];

const DETAIL: Record<string, { title: string; body: string }> = {
  q: {
    title: "Запрос",
    body: "Формулировка бизнес-вопроса фиксирует намерение: метрики, сущности, период. Запрос может обогащаться профилем пользователя и разрешёнными областями данных.",
  },
  e: {
    title: "Embedding",
    body: "Текст превращается в плотный вектор в общем семантическом пространстве с индексируемыми документами — основа для сравнения «по смыслу», а не по ключевым словам.",
  },
  v: {
    title: "Vector search",
    body: "По вектору запроса из индекса извлекаются top‑k фрагментов. Качество определяется чанкингом, метаданными и гибридным поиском (BM25 + vector).",
  },
  c: {
    title: "Context assembly",
    body: "Отобранные фрагменты собираются в контекстное окно с лимитами токенов, фильтрацией по ACL и дедупликацией.",
  },
  l: {
    title: "LLM call",
    body: "Модель получает инструкцию «отвечай только по предоставленному контексту», что снижает фантазии и переводит задачу в grounded generation.",
  },
  a: {
    title: "Grounded answer",
    body: "Ответ сопровождается ссылками на источники/цитаты. Это основа доверия для аудита и повторного использования в отчётах.",
  },
};

export function Slide05RAG({ slideIndex }: SlideProps) {
  const [active, setActive] = useState<string | null>(null);
  const { openDetail } = usePresentation();

  const onNode = (id: string) => {
    setActive((c) => (c === id ? null : id));
  };

  const onSecond = () => {
    if (!active) return;
    const d = DETAIL[active];
    if (!d) return;
    openDetail({ title: d.title, body: <p>{d.body}</p> });
  };

  return (
    <SlideShell slideIndex={slideIndex} variant="particle-network">
      <div className="relative z-20 flex min-h-0 flex-1 flex-col">
        <SlideHeader
          kicker="Корпоративная память"
          title="RAG и эмбеддинги"
          subtitle="RAG превращает общую модель в систему, опирающуюся на ваши документы и метаданные — с управляемой полнотой и проверкой источников."
        />

        <div className="grid flex-1 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <ArchitectureDiagram
              nodes={STEPS}
              activeId={active}
              onNodeClick={onNode}
            />
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onSecond}
                disabled={!active}
                className="rounded-full border border-accent/35 bg-accent/10 px-4 py-2 text-xs font-medium text-ink transition enabled:hover:bg-accent/15 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Углубление по выбранному шагу
              </button>
              <span className="text-[22px] text-ink-muted">
                Сначала выберите этап пайплайна.
              </span>
            </div>
          </div>

          <div className="relative z-10 overflow-hidden rounded-2xl border border-ink/10 bg-surface/50 p-4 dark:border-white/10 dark:bg-surface-elevated/45">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Семантическое поле (схематично)
            </p>
            <SemanticField />
            <p className="mt-3 text-xs text-ink-muted">
              Наведение подсвечивает соседние смыслы — метафора близости в embedding‑пространстве.
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

function SemanticField() {
  const dots = Array.from({ length: 42 }).map((_, i) => ({
    id: i,
    x: (i * 37) % 100,
    y: (i * 53) % 100,
    r: 1 + (i % 4) * 0.35,
  }));
  return (
    <div className="relative mt-3 h-56">
      {dots.map((d) => (
        <motion.span
          key={d.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/35 transition-colors hover:bg-accent-cyan/55"
          style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.r * 4, height: d.r * 4 }}
          whileHover={{ scale: 1.9 }}
          transition={{ duration: 0.25 }}
        />
      ))}
    </div>
  );
}
