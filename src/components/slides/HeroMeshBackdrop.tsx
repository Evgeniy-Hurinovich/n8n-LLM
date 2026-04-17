"use client";

import { NeuralNetworkBackdrop } from "./NeuralNetworkBackdrop";

/**
 * Фон Hero: 3D «Neural Network» как в SBCODE (R3F + частицы/рёбра),
 * плюс затемнение и сетка для читаемости текста.
 * Референс: https://editor.sbcode.net/13e2dc0d5ac4e00edb757c9042d3a61d2c6cd00b
 */
export function HeroMeshBackdrop({ slideIndex: _slideIndex }: { slideIndex: number }) {
  void _slideIndex;
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgb(var(--accent)/0.12),transparent_55%)] dark:bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgb(var(--accent)/0.16),transparent_55%)]" />

      <div className="absolute inset-0 z-[2] min-h-[40vh]">
        <NeuralNetworkBackdrop />
      </div>

      <div
        className="absolute inset-0 z-[3]"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgb(var(--bg) / 0.35) 52%, rgb(var(--bg) / 0.96) 100%)",
        }}
      />

      <div
        className="absolute inset-0 z-[3] opacity-[0.14] mix-blend-overlay dark:opacity-[0.1]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E")`,
          backgroundSize: "220px 220px",
        }}
      />

      <div
        className="absolute inset-0 z-[3] opacity-[0.18] dark:opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(var(--grid-line) / 0.35) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--grid-line) / 0.35) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
}
