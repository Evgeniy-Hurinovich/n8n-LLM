"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import { usePresentation } from "@/components/presentation/presentation-context";
import { RevealCard } from "@/components/ui/RevealCard";
import { SlideHeader, SlideShell } from "./slide-chrome";

type SlideProps = { slideIndex: number };

const FAIL_POINTS = [
  {
    id: "h",
    label: "Риск галлюцинаций",
    text: "Модель уверенно формулирует несуществующие детали без доступа к первоисточнику.",
  },
  {
    id: "o",
    label: "Устаревшие знания",
    text: "Обучающий срез не совпадает с текущими регламентами и справочниками.",
  },
  {
    id: "i",
    label: "Нет внутреннего контекста",
    text: "Нет прав доступа к DWH, Confluence, CRM — ответ остаётся обобщённым.",
  },
];

export function Slide04Limits({ slideIndex }: SlideProps) {
  const [open, setOpen] = useState<string | null>(null);
  const { openDetail } = usePresentation();

  return (
    <SlideShell slideIndex={slideIndex}>
      <SlideHeader
        kicker="Риски прямого LLM"
        title="Почему одной модели мало"
        subtitle="Три класса ошибок, которые закрываются контролируемым контуром: данные, политики, валидация."
      />

      <div className="grid flex-1 gap-6 lg:grid-cols-2">
        <RevealCard elevated className="border-danger/25 bg-danger/5">
          <div className="flex items-center gap-2 text-danger">
            <AlertTriangle className="h-4 w-4" aria-hidden />
            <span className="font-mono text-[17px] uppercase tracking-wider">
              Неправильный путь
            </span>
          </div>
          <p className="mt-3 text-sm text-ink-muted">
            Пользователь → LLM → «красивый» ответ без проверки фактов и без корпоративного
            контекста.
          </p>
          <div className="mt-5 space-y-2">
            {FAIL_POINTS.map((f, i) => (
              <motion.button
                key={f.id}
                type="button"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * i }}
                onClick={() => {
                  setOpen(f.id);
                  openDetail({
                    title: f.label,
                    body: f.text,
                  });
                }}
                className={`w-full rounded-xl border px-3 py-2 text-left text-xs transition ${
                  open === f.id
                    ? "border-danger/40 bg-[rgb(var(--bg))]/80"
                    : "border-ink/10 hover:border-danger/35 dark:border-white/10"
                }`}
              >
                <span className="font-mono text-[15px] uppercase text-danger/90">
                  {f.label}
                </span>
                <span className="mt-1 block text-ink-muted">Нажмите для пояснения</span>
              </motion.button>
            ))}
          </div>
        </RevealCard>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <RevealCard elevated className="border-ok/25 bg-ok/5">
            <div className="flex items-center gap-2 text-ok">
              <ShieldCheck className="h-4 w-4" aria-hidden />
              <span className="font-mono text-[17px] uppercase tracking-wider">
                Правильный путь
              </span>
            </div>
            <p className="mt-3 text-sm text-ink-muted">
              Запрос → извлечение релевантных фрагментов → LLM с политиками → валидация → ответ с
              трассировкой. Слои оркестрации связывают источники и контроль качества.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-ink-muted">
              <li className="flex gap-2">
                <span className="font-mono text-accent">01</span>
                Векторный поиск / метаданные по корпоративным хранилищам.
              </li>
              <li className="flex gap-2">
                <span className="font-mono text-accent">02</span>
                Правила доступа, маскирование, журналирование вызовов.
              </li>
              <li className="flex gap-2">
                <span className="font-mono text-accent">03</span>
                Автоматическая проверка: схемы, допустимые диапазоны, ссылки на источники.
              </li>
            </ul>
          </RevealCard>
        </motion.div>
      </div>
    </SlideShell>
  );
}
