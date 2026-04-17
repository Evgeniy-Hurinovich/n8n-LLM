"use client";

import dynamic from "next/dynamic";

const NeuralNetworkScene = dynamic(() => import("./NeuralNetworkScene"), {
  ssr: false,
  loading: () => (
    <div
      className="absolute inset-0 bg-[rgb(var(--bg))]"
      aria-hidden
    />
  ),
});

export function NeuralNetworkBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 min-h-[200px] w-full">
      <NeuralNetworkScene />
    </div>
  );
}
