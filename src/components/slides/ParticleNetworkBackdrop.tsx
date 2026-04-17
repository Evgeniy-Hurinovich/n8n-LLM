"use client";

import dynamic from "next/dynamic";

const ParticleNetworkCanvas = dynamic(
  () => import("./particleNetwork/ParticleNetworkCanvas").then((m) => m.ParticleNetworkCanvas),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-[rgb(var(--bg))]" aria-hidden />,
  },
);

/**
 * Сетка движущихся частиц на canvas (как в [particle-network](https://github.com/chrislaskey/particle-network)).
 * Канвас не получает pointer-events — контент слайда остаётся интерактивным поверх (`z-20`).
 */
export function ParticleNetworkBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 max-h-full max-w-full overflow-hidden">
      <ParticleNetworkCanvas className="pointer-events-none h-full max-w-full" />
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to bottom, rgb(var(--bg) / 0.42) 0%, transparent 38%, rgb(var(--bg) / 0.48) 72%, rgb(var(--bg) / 0.94) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.14] dark:opacity-[0.11]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(var(--grid-line) / 0.3) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--grid-line) / 0.3) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
}
