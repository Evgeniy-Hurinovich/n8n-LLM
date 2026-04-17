"use client";

import dynamic from "next/dynamic";

const InteractiveParticlesCanvas = dynamic(
  () =>
    import("./interactiveParticles/InteractiveParticlesCanvas").then(
      (m) => m.InteractiveParticlesCanvas,
    ),
  { ssr: false, loading: () => <div className="absolute inset-0 bg-[rgb(var(--bg))]" aria-hidden /> },
);

/**
 * Фон в духе Codrops «Interactive Particles» (Three.js + touch texture).
 * Канвас не перехватывает клики — pointer-events только на декоративных слоях none;
 * координаты для частиц берутся с корня слайда (capture pointermove).
 * @see https://github.com/brunoimbrizi/interactive-particles
 */
export function InteractiveParticlesBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 max-h-full max-w-full overflow-hidden">
      <InteractiveParticlesCanvas className="pointer-events-none h-full max-w-full" />
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, rgb(var(--bg) / 0.25) 0%, transparent 35%, rgb(var(--bg) / 0.55) 85%, rgb(var(--bg) / 0.88) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.16] dark:opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(var(--grid-line) / 0.3) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--grid-line) / 0.3) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
}
