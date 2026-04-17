"use client";

import { useEffect, useRef } from "react";

/**
 * Порт логики [particle-network](https://github.com/chrislaskey/particle-network)
 * (canvas + связи частиц в пределах расстояния), без интерактивной «мышиной» частицы —
 * фон не перехватывает события (`pointer-events-none` на обёртке).
 * Идея восходит к VincentGarreau/particles.js, как в исходном репозитории.
 */

type NetworkOptions = {
  density: number;
  velocity: number;
  linkDistance: number;
  particleColor: string;
};

class Particle {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  particleColor: string;
  x: number;
  y: number;
  velocity: { x: number; y: number };

  constructor(parent: { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; options: NetworkOptions }) {
    this.canvas = parent.canvas;
    this.ctx = parent.ctx;
    this.particleColor = parent.options.particleColor;
    this.x = Math.random() * this.canvas.width;
    this.y = Math.random() * this.canvas.height;
    const v = parent.options.velocity;
    this.velocity = {
      x: (Math.random() - 0.5) * v,
      y: (Math.random() - 0.5) * v,
    };
  }

  update() {
    if (this.x > this.canvas.width + 20 || this.x < -20) this.velocity.x = -this.velocity.x;
    if (this.y > this.canvas.height + 20 || this.y < -20) this.velocity.y = -this.velocity.y;
    this.x += this.velocity.x;
    this.y += this.velocity.y;
  }

  draw() {
    this.ctx.beginPath();
    this.ctx.fillStyle = this.particleColor;
    this.ctx.globalAlpha = 0.7;
    this.ctx.arc(this.x, this.y, 1.5, 0, Math.PI * 2);
    this.ctx.fill();
  }
}

function resolveVelocity(velocity: number | undefined): number {
  if (velocity === undefined) return 0.66;
  return velocity;
}

function resolveDensity(density: number | undefined): number {
  if (density === undefined || Number.isNaN(density)) return 10000;
  return density;
}

function particleCount(w: number, h: number, density: number): number {
  const raw = Math.floor((w * h) / density);
  return Math.min(100, Math.max(32, raw));
}

export function ParticleNetworkCanvas({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:absolute;inset:0;display:block;width:100%;height:100%";
    if (className) canvas.className = className;
    wrap.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }

    let particles: Particle[] = [];
    let raf = 0;
    let alive = true;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;

    const readColor = () => {
      const cs = getComputedStyle(wrap);
      const accent = cs.getPropertyValue("--accent").trim() || "59 130 246";
      const parts = accent.split(/\s+/).map((x) => parseInt(x, 10));
      if (parts.length < 3 || parts.some((n) => Number.isNaN(n))) return "#3b82f6";
      return `#${parts.map((n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0")).join("")}`;
    };

    const options: NetworkOptions = {
      density: resolveDensity(15000),
      velocity: resolveVelocity(0.45),
      linkDistance: 120,
      particleColor: readColor(),
    };

    const rebuild = (w: number, h: number) => {
      canvas.width = w;
      canvas.height = h;
      const color = readColor();
      const stub = { canvas, ctx, options: { ...options, particleColor: color } };
      const n = particleCount(w, h, options.density);
      particles = [];
      for (let i = 0; i < n; i++) particles.push(new Particle(stub));
    };

    const update = () => {
      if (!alive) return;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      const lineColor = readColor();
      const linkDistance = options.linkDistance;

      for (let i = 0; i < particles.length; i++) {
        particles[i].particleColor = lineColor;
        particles[i].update();
        particles[i].draw();

        for (let j = particles.length - 1; j > i; j--) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance > linkDistance) continue;

          ctx.beginPath();
          ctx.strokeStyle = lineColor;
          ctx.globalAlpha = (linkDistance - distance) / linkDistance;
          ctx.lineWidth = 0.7;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(update);
    };

    const scheduleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resizeTimer = null;
        const w = Math.floor(wrap.clientWidth);
        const h = Math.floor(wrap.clientHeight);
        if (w < 2 || h < 2) return;
        rebuild(w, h);
      }, 200);
    };

    const ro = new ResizeObserver(() => {
      scheduleResize();
    });
    ro.observe(wrap);

    const w0 = Math.floor(wrap.clientWidth);
    const h0 = Math.floor(wrap.clientHeight);
    if (w0 >= 2 && h0 >= 2) rebuild(w0, h0);
    raf = requestAnimationFrame(update);

    return () => {
      alive = false;
      if (resizeTimer) clearTimeout(resizeTimer);
      cancelAnimationFrame(raf);
      ro.disconnect();
      particles = [];
      canvas.remove();
    };
  }, [className]);

  return <div ref={wrapRef} className={`relative min-h-0 ${className ?? "h-full w-full"}`} />;
}
