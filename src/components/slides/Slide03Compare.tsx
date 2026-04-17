"use client";

import { useMemo, useState, type ReactNode } from "react";
import { usePresentation } from "@/components/presentation/presentation-context";
import { ComparisonGrid, type ComparisonRow } from "@/components/ui/ComparisonGrid";
import { SlideHeader, SlideShell } from "./slide-chrome";

type SlideProps = { slideIndex: number };

export function Slide03Compare({ slideIndex }: SlideProps) {
  const [active, setActive] = useState<string | null>(null);
  const { openDetail } = usePresentation();

  const rows: ComparisonRow[] = useMemo(
    () => [
      {
        id: "r1",
        assistant: "Ждёт явной команды пользователя.",
        agent: "Получает цель и сам планирует шаги исполнения.",
        detail:
          "Ассистент оптимизирован под диалог; агент — под достижение результата в среде инструментов.",
        example: (
          <p>
            Пример: «подготовь сводку по рискам по проекту X» — ассистент попросит уточнений; агент
            сам найдёт документы, извлечёт метрики, проверит согласованность и вернёт структурированный
            отчёт с ссылками на источники.
          </p>
        ),
      },
      {
        id: "r2",
        assistant: "Отвечает в рамках одного запроса.",
        agent: "Итерирует: вызов API/SQL, проверка, корректировка.",
        detail:
          "У агента есть цикл наблюдение → действие → проверка; у чистого ассистента — преимущественно один проход генерации.",
        example: (
          <p>
            Пример: сверка факта в DWH — агент формирует SQL, проверяет результат на аномалии,
            при необходимости уточняет фильтры и логирует шаги для аудита.
          </p>
        ),
      },
      {
        id: "r3",
        assistant: "Реактивен: стимул → ответ.",
        agent: "Проактивен: мониторинг событий, триггеры, эскалации.",
        detail:
          "Проактивность требует оркестрации (например, n8n) и политик безопасности, чтобы действия были разрешены.",
        example: (
          <p>
            Пример: при появлении нового пакета документации агент индексирует фрагменты,
            уведомляет ответственных и создаёт задачу в трекере с кратким брифом.
          </p>
        ),
        imageSrc: "/assistant-vs-agent-map.png",
        imageAlt: "Схема сравнения ассистента и агента",
      },
    ],
    [],
  );

  const onDeepDive = (id: string) => {
    const row = rows.find((r) => r.id === id);
    if (!row) return;
    openDetail({
      title: "Мини-сценарий",
      body: row.example,
    });
  };

  return (
    <SlideShell slideIndex={slideIndex} variant="proton-particles">
      <div className="relative z-20 flex min-h-0 flex-1 flex-col">
        <SlideHeader
          kicker="Смысловой разрыв"
          title="Ассистент vs агент"
          subtitle="Для бизнеса важно не имя, а поведение: реакция на вопрос или исполнение цели в системе."
        />
        <ComparisonGrid
          rows={rows}
          activeId={active}
          onSelect={(id) => setActive((c) => (c === id ? null : id))}
          onDeepDive={onDeepDive}
        />
      </div>
    </SlideShell>
  );
}
