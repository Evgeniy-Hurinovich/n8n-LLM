"use client";

import { useMemo, useState, type ReactNode } from "react";
import { usePresentation } from "@/components/presentation/presentation-context";
import { TimelineFlow, type TimelineStep } from "@/components/ui/TimelineFlow";
import { SlideHeader, SlideShell } from "./slide-chrome";

type SlideProps = { slideIndex: number };

export function Slide09A2({ slideIndex }: SlideProps) {
  const [active, setActive] = useState<string | null>(null);
  const { openDetail } = usePresentation();

  const steps: TimelineStep[] = useMemo(
    () => [
      {
        id: "s1",
        title: "Вопрос",
        caption: "NL → намерение",
        detail:
          "Пользователь формулирует бизнес-вопрос по проектной документации или метрикам: период, сущности, допущения.",
        effect: (
          <p>
            Эффект: снижение порога входа — не нужно знать, где лежит ответ, достаточно корректной
            формулировки цели.
          </p>
        ),
      },
      {
        id: "s2",
        title: "Retrieval",
        caption: "документы + метаданные",
        detail:
          "Агент извлекает релевантные разделы регламентов, смет, статус-репортов и связанные идентификаторы проектов.",
        effect: (
          <p>
            Эффект: ускорение поиска знаний и снижение дублирующих запросов к экспертам BI/PMO.
          </p>
        ),
      },
      {
        id: "s3",
        title: "Аналитика",
        caption: "черновик SQL / логика",
        detail:
          "Формируется проверяемый план: какие таблицы, какие KPI, какие фильтры; SQL проходит валидацию и лимиты.",
        effect: (
          <p>
            Эффект: воспроизводимые расчёты и меньше ошибок ручной сборки отчётов в спешке.
          </p>
        ),
      },
      {
        id: "s4",
        title: "Валидация",
        caption: "QA + политика",
        detail:
          "Сверка с источниками, проверка аномалий, соответствие корпоративным порогам качества данных.",
        effect: (
          <p>
            Эффект: доверие к цифрам на совещаниях — ответ не «красивый», а сопоставимый с DWH.
          </p>
        ),
      },
      {
        id: "s5",
        title: "Инсайт",
        caption: "summary + действия",
        detail:
          "Итог: тезисы для руководства, ссылки на первоисточники, рекомендованные шаги и риски.",
        effect: (
          <p>
            Эффект: быстрее time-to-insight и лучше онбординг — знания фиксируются в повторяемых
            шаблонах ответов.
          </p>
        ),
      },
    ],
    [],
  );

  const onBusinessEffect = (id: string) => {
    const s = steps.find((x) => x.id === id);
    if (!s) return;
    openDetail({ title: "Бизнес-эффект шага", body: s.effect as ReactNode });
  };

  return (
    <SlideShell slideIndex={slideIndex}>
      <SlideHeader
        kicker="Кейс A2 Consulting"
        title="BI-Researcher Agent"
        subtitle="AI-аналитик по проектной документации: от вопроса на естественном языке к проверяемому ответу с ценностью для бизнеса."
      />

      <div className="overflow-x-auto pb-2">
        <div className="min-w-[720px]">
          <TimelineFlow
            steps={steps}
            activeId={active}
            onSelect={(id) => setActive((c) => (c === id ? null : id))}
            onBusinessEffect={onBusinessEffect}
          />
        </div>
      </div>

      <p className="mt-4 text-xs text-ink-muted">
        Клик по этапу — роль и выход. «Эффект для бизнеса» открывает панель уровня 2.
      </p>
    </SlideShell>
  );
}
