"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Bot, Database, FileSearch, ShieldCheck, Sparkles } from "lucide-react";
import { usePresentation } from "@/components/presentation/presentation-context";
import { SlideHeader, SlideShell } from "./slide-chrome";

type SlideProps = { slideIndex: number };

const AGENTS = [
  {
    id: "res",
    title: "Researcher",
    icon: FileSearch,
    line: "Поиск и чтение фрагментов знаний, формирование выдержек.",
    io: "Вход: запрос и ACL (Access Control List — список прав доступа, который определяет, какие документы и разделы пользователь может читать); выход: релевантные цитаты, их ранжирование и выявленные пробелы в данных.",
  },
  {
    id: "sql",
    title: "SQL",
    icon: Database,
    line: "Генерация и исполнение запросов к DWH с ограничениями и explain.",
    io: "Вход: метрики/срезы. Выход: датасет + трассировка SQL.",
  },
  {
    id: "val",
    title: "Validator",
    icon: ShieldCheck,
    line: "Проверка согласованности, порогов, схем и политик качества.",
    io: "Вход: черновой результат. Выход: pass/fail + замечания.",
  },
  {
    id: "rep",
    title: "Reporter",
    icon: Sparkles,
    line: "Сборка итогового нарратива для руководства: тезисы, риски, действия.",
    io: "Вход: проверенные факты. Выход: краткое итоговое резюме для руководства.",
  },
] as const;

const HOVER_TRANSFORM: Record<string, { tx: number; ty: number }> = {
  // Base centering is (-50%, -50%); offsets add directional motion on hover.
  res: { tx: -50, ty: -85 }, // up by 35%
  sql: { tx: -10, ty: -50 }, // right by 40%
  rep: { tx: -90, ty: -50 }, // left by 40%
  val: { tx: -50, ty: -20 }, // down by 30%
};

const BASE_TRANSFORM: Record<string, { tx: number; ty: number }> = {
  // Start positions shifted by 25% from centered state.
  res: { tx: -50, ty: -75 }, // up by 25%
  sql: { tx: -25, ty: -50 }, // right by 25%
  rep: { tx: -75, ty: -50 }, // left by 25%
  val: { tx: -50, ty: -25 }, // down by 25%
};

export function Slide06Agents({ slideIndex }: SlideProps) {
  const [orbitR, setOrbitR] = useState(173);
  const [hover, setHover] = useState<string | null>(null);
  const [orchestratorHover, setOrchestratorHover] = useState(false);
  const [pick, setPick] = useState<string | null>(null);
  const { openDetail } = usePresentation();

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setOrbitR(mq.matches ? 136 : 173);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const current = AGENTS.find((a) => a.id === pick);

  return (
    <SlideShell slideIndex={slideIndex}>
      <SlideHeader
        kicker="Специализация и контроль"
        title="Мультиагентная архитектура"
        subtitle="Оркестратор координирует роли: каждая — узкая ответственность, совместимая с аудитом и повторяемостью."
      />

      <div
        className="relative mx-auto flex min-h-[300px] max-w-4xl flex-1 items-center justify-center md:min-h-[340px]"
        style={{ perspective: "1200px" }}
      >
        <motion.div
          className={`absolute flex h-28 w-28 items-center justify-center rounded-3xl border border-accent/35 bg-accent/10 shadow-glow md:h-36 md:w-36 ${
            orchestratorHover ? "z-[90]" : "z-10"
          }`}
          onMouseEnter={() => setOrchestratorHover(true)}
          onMouseLeave={() => setOrchestratorHover(false)}
          animate={
            orchestratorHover
              ? {
                  scale: 1,
                  x: [0, 2, -2, 1, -1, 0],
                  y: [0, -2, 2, -1, 1, 0],
                }
              : { scale: 1, x: 0, y: [0, -4, 0] }
          }
          transition={
            orchestratorHover
              ? { duration: 0.22, repeat: Infinity, ease: "linear" }
              : { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <div className="flex flex-col items-center text-center">
            <Bot className="h-7 w-7 text-accent-cyan" aria-hidden />
            <div className="mt-2 font-display text-sm font-semibold text-ink">Orchestrator</div>
            <div className="font-mono text-[14px] text-ink-muted">n8n / policy</div>
          </div>
        </motion.div>

        {AGENTS.map((a, i) => {
          const angle = (i / AGENTS.length) * Math.PI * 2 - Math.PI / 2;
          const ox = Math.cos(angle) * orbitR;
          const oy = Math.sin(angle) * orbitR;
          const Icon = a.icon;
          const glow = hover === a.id || pick === a.id;
          const isHovered = hover === a.id;
          const hoverShift = HOVER_TRANSFORM[a.id] ?? { tx: -50, ty: -50 };
          const baseShift = BASE_TRANSFORM[a.id] ?? { tx: -50, ty: -50 };
          return (
            <motion.div
              key={a.id}
              role="button"
              tabIndex={0}
              style={{
                left: `calc(50% + ${ox}px)`,
                top: `calc(50% + ${oy}px)`,
                transform: `translate(${isHovered ? hoverShift.tx : baseShift.tx}%, ${
                  isHovered ? hoverShift.ty : baseShift.ty
                }%) scale(${isHovered ? 1.4 : 1})`,
                transition:
                  "transform 200ms ease, box-shadow 200ms ease, background-color 200ms ease, border-color 200ms ease",
              }}
              className={`absolute flex w-[190px] flex-col items-start overflow-hidden rounded-2xl border px-3 py-3 text-left transition duration-200 md:w-[213px] ${
                glow
                  ? "border-accent/45 bg-surface-elevated/90 shadow-[0_0_0_1px_rgb(var(--accent)/0.45),0_18px_50px_-24px_rgb(var(--accent)/0.45)] dark:bg-surface-elevated/92"
                  : "border-ink/10 bg-surface/75 shadow-sm dark:border-white/10 dark:bg-surface-elevated/75"
              }`}
              onMouseEnter={() => setHover(a.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => setPick((p) => (p === a.id ? null : a.id))}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setPick((p) => (p === a.id ? null : a.id));
                }
              }}
              transition={{ duration: 0.2 }}
            >
              <div
                className="relative min-h-[184px] w-full md:min-h-[200px]"
                style={{
                  transformStyle: "preserve-3d",
                  transition: "transform 620ms cubic-bezier(0.22, 1, 0.36, 1)",
                  transform: `rotateY(${pick === a.id ? 180 : 0}deg)`,
                }}
              >
                <div
                  className="absolute inset-0 flex flex-col items-start"
                  style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                >
                  <Icon className="h-4 w-4 text-accent" aria-hidden />
                  <div className="mt-2 font-display text-[15px] font-semibold text-ink">
                    {a.title}
                  </div>
                  <div className="mt-1 text-[15px] leading-snug text-ink-muted">{a.line}</div>
                </div>
                <div
                  className="absolute inset-0 flex flex-col items-start justify-center"
                  style={{
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                  }}
                >
                  <p className="text-[15px] leading-snug text-ink">
                    <span className="font-semibold">{a.title}</span> — карточка роли (уровень 1).
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openDetail({
                        title: `${a.title}: ввод / выход`,
                        body: <p className="text-sm leading-relaxed">{a.io}</p>,
                      });
                    }}
                    className="mt-2 text-[15px] font-medium text-accent hover:underline"
                  >
                    Ответственность и границы
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      <p className="mt-4 text-center text-xs text-ink-muted">
        Наведите для подсветки, клик — переворот карточки роли.
      </p>
    </SlideShell>
  );
}
