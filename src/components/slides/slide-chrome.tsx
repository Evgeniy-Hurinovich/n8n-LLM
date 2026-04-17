"use client";

import { ParallaxLayer } from "@/components/presentation/ParallaxLayer";
import { useRef, type ReactNode } from "react";
import { HeroMeshBackdrop } from "./HeroMeshBackdrop";
import { InteractiveParticlesBackdrop } from "./InteractiveParticlesBackdrop";
import { ParticleNetworkBackdrop } from "./ParticleNetworkBackdrop";
import { ProtonBackdrop } from "./ProtonBackdrop";
import { SlideShellBoundsContext } from "./slide-shell-bounds-context";

export function SlideBackdrop({ slideIndex }: { slideIndex: number }) {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgb(var(--accent)/0.12),_transparent_55%)]" />
      <ParallaxLayer
        slideIndex={slideIndex}
        strength={18}
        className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>
      <ParallaxLayer
        slideIndex={slideIndex}
        strength={-14}
        className="pointer-events-none absolute -right-16 bottom-24 h-64 w-64 rounded-full bg-accent-cyan/10 blur-3xl"
      >
        <div className="h-full w-full" />
      </ParallaxLayer>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.22] dark:opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(var(--grid-line) / 0.4) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--grid-line) / 0.4) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
    </>
  );
}

export function SlideHeader({
  kicker,
  title,
  subtitle,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="relative z-10 mb-6 max-w-4xl md:mb-8">
      {kicker ? (
        <p className="mb-2 font-mono text-[22px] uppercase tracking-[0.2em] text-accent">
          {kicker}
        </p>
      ) : null}
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl lg:text-[2.65rem]">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-muted md:text-base">
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}

export function SlideShell({
  slideIndex,
  children,
  variant = "default",
}: {
  slideIndex: number;
  children: ReactNode;
  /** hero-mesh — Neural Network (R3F); interactive-particles — Codrops particles + touch; proton-particles — Proton engine; particle-network — связанные частицы (particles.js-стиль) */
  variant?:
    | "default"
    | "hero-mesh"
    | "interactive-particles"
    | "proton-particles"
    | "particle-network";
}) {
  const shellRef = useRef<HTMLDivElement>(null);
  return (
    <SlideShellBoundsContext.Provider value={shellRef}>
      <div
        ref={shellRef}
        className="relative flex h-full w-screen min-w-0 max-w-[100vw] shrink-0 flex-col overflow-hidden px-5 pb-32 pt-8 md:px-12 md:pb-36 md:pt-10 lg:px-16"
      >
        {variant === "hero-mesh" ? (
          <HeroMeshBackdrop slideIndex={slideIndex} />
        ) : variant === "interactive-particles" ? (
          <InteractiveParticlesBackdrop />
        ) : variant === "proton-particles" ? (
          <ProtonBackdrop />
        ) : variant === "particle-network" ? (
          <ParticleNetworkBackdrop />
        ) : (
          <SlideBackdrop slideIndex={slideIndex} />
        )}
        {children}
      </div>
    </SlideShellBoundsContext.Provider>
  );
}
