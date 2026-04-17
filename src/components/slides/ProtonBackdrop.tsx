"use client";

import dynamic from "next/dynamic";

const ProtonCanvas = dynamic(() => import("./ProtonCanvas").then((m) => m.ProtonCanvas), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[rgb(var(--bg))]" aria-hidden />,
});

/**
 * Фон в духе демо Proton Particle Engine (CodeSandbox): canvas + proton-engine.
 * Слой не перехватывает клики — контент слайда в `relative z-20`.
 * @see https://0fzi4.csb.app/
 */
export function ProtonBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 max-h-full max-w-full overflow-hidden">
      <ProtonCanvas className="pointer-events-none h-full max-w-full" />
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, rgb(var(--bg) / 0.35) 0%, transparent 40%, rgb(var(--bg) / 0.5) 70%, rgb(var(--bg) / 0.92) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.12] dark:opacity-[0.1]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(var(--grid-line) / 0.28) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--grid-line) / 0.28) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
}
