"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { usePresentation } from "@/components/presentation/presentation-context";
import { RevealCard } from "@/components/ui/RevealCard";
import { SlideHeader, SlideShell } from "./slide-chrome";

type SlideProps = { slideIndex: number };

function previewExcerpt(text: string, maxWords = 7) {
  const words = text.trim().split(/\s+/);
  if (words.length <= maxWords) return text;
  return `${words.slice(0, maxWords).join(" ")}...`;
}

const LAYERS = [
  {
    id: "iface",
    title: "Интерфейс",
    sub: "портал / Teams / API",
    cloud:
      "Интерфейс как облачный сервис (SaaS), единый вход (SSO) и ролевой контроль доступа (RBAC) от провайдера идентификации (IdP).",
    self:
      "Локальный интерфейс в периметре компании (on-premises) или приватная точка доступа (endpoint) через защищенную виртуальную частную сеть (VPN); те же политики, но иной контур доставки.",
  },
  {
    id: "orch",
    title: "Оркестрация",
    sub: "процессы n8n",
    cloud: "Управляемый кластер или облачная виртуальная машина с резервированием.",
    self:
      "Выделенный сервер / Beget VPS / k8s (Kubernetes — платформа оркестрации контейнеров): полный контроль версий процессов.",
  },
  {
    id: "llm",
    title: "LLM",
    sub: "API / локальная точка доступа",
    cloud:
      "Внешний API с ключами и лимитами: быстрое подключение без поддержки собственной модели, централизованные обновления версии и встроенный журнал вызовов для контроля расходов и качества ответов.",
    self:
      "Приватный vLLM / Ollama на узле с графическим ускорителем (GPU): данные и запросы не выходят за периметр компании, можно точнее настроить модель под внутренние регламенты, но выше требования к инфраструктуре, мониторингу и сопровождению.",
  },
  {
    id: "vec",
    title: "Векторная БД / Postgres",
    sub: "Qdrant / pgvector + Supabase",
    cloud: "Управляемый Postgres + pgvector; облачный Qdrant для высокой нагрузки поиска.",
    self:
      "Локально размещенный Qdrant + локально размещенный Supabase или чистый Postgres на своей инфраструктуре.",
  },
  {
    id: "src",
    title: "Системы-источники",
    sub: "DWH / docs / CRM",
    cloud:
      "Подключения через защищенные коннекторы и список разрешенных IP-адресов (allowlist).",
    self: "Прямые интеграции в локальной сети; минимизация исходящего внешнего трафика.",
  },
] as const;

export function Slide08Stack({ slideIndex }: SlideProps) {
  const [mode, setMode] = useState<"cloud" | "self">("cloud");
  const [open, setOpen] = useState<string | null>(null);
  const { openDetail } = usePresentation();

  return (
    <SlideShell slideIndex={slideIndex}>
      <SlideHeader
        kicker="Инфраструктура"
        title="Стек и контуры развёртывания"
        subtitle="Один логический стек — разные модели эксплуатации: облачная скорость или приватный контур данных."
      />

      <div className="-mt-[30px] mb-6 inline-flex rounded-full border border-ink/10 bg-surface/70 p-1 dark:border-white/10 dark:bg-surface-elevated/70">
        {(
          [
            ["cloud", "Облако / гибрид"],
            ["self", "Локальный контур"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition ${
              mode === id
                ? "bg-surface-elevated text-ink shadow-sm dark:bg-[rgb(var(--bg))]"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid flex-1 gap-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3"
          >
            {LAYERS.map((L, i) => (
              <RevealCard
                key={L.id}
                delay={0.05 * i}
                onClick={() => setOpen((c) => (c === L.id ? null : L.id))}
                elevated={open === L.id}
                className="py-[15px]"
              >
                <div className="min-w-0 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="font-mono text-[13px] uppercase tracking-wider text-accent">
                      {String(i + 1).padStart(2, "0")} · {L.sub}
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-ink">
                      {L.title}
                    </div>
                  </div>
                  <p className="w-full text-sm text-ink-muted md:ml-6 md:flex-1 md:text-right">
                    {previewExcerpt(mode === "cloud" ? L.cloud : L.self)}
                  </p>
                </div>
                {open === L.id ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openDetail({
                        title: `${L.title}: эксплуатация`,
                        body: (
                          <div className="space-y-3 text-sm">
                            <p>
                              <span className="font-medium text-ink">Облачный контур:</span>{" "}
                              {L.cloud}
                            </p>
                            <p>
                              <span className="font-medium text-ink">Локальный контур:</span>{" "}
                              {L.self}
                            </p>
                            <p className="text-ink-muted">
                              Выбор влияет на задержку отклика, общую стоимость эксплуатации,
                              глубину аудита и уровень контроля над данными — при этом сами
                              бизнес-сценарии остаются теми же.
                            </p>
                          </div>
                        ),
                      });
                    }}
                    className="mt-4 text-xs font-medium text-accent hover:underline"
                  >
                    Сравнение режимов для слоя
                  </button>
                ) : null}
              </RevealCard>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

    </SlideShell>
  );
}
