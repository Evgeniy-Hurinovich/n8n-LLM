"use client";

import { useEffect, useRef } from "react";
import Proton, {
  Alpha,
  CanvasRenderer,
  Color,
  Emitter,
  Life,
  Position,
  Radius,
  RandomDrift,
  Rate,
  RectZone,
  Span,
  Velocity,
} from "proton-engine";

function rgbTupleToHex(rgb: string): string {
  const p = rgb
    .trim()
    .split(/\s+/)
    .map((x) => Math.max(0, Math.min(255, parseInt(x, 10))));
  if (p.length < 3 || p.some((n) => Number.isNaN(n))) return "#3b82f6";
  return `#${p.map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

type ProtonCanvasProps = { className?: string };

/**
 * Фоновые частицы на canvas через proton-engine (MIT).
 * @see https://0fzi4.csb.app/ — Proton Particle Engine Demo (CodeSandbox)
 * @see https://github.com/drawcall/Proton
 */
export function ProtonCanvas({ className }: ProtonCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:absolute;inset:0;display:block;width:100%;height:100%";
    if (className) canvas.className = className;
    wrap.appendChild(canvas);

    let proton: Proton | null = null;
    let positionInit: Position | null = null;
    let raf = 0;
    let alive = true;

    const readTrail = () => {
      const cs = getComputedStyle(wrap);
      const bg = cs.getPropertyValue("--bg").trim() || "250 250 252";
      const accent = cs.getPropertyValue("--accent").trim();
      const cyan = cs.getPropertyValue("--accent-cyan").trim();
      const [br, bgc, bb] = bg.split(/\s+/).map((x) => parseInt(x, 10));
      const trailAlpha = 0.1;
      const trail =
        Number.isFinite(br) && Number.isFinite(bgc) && Number.isFinite(bb)
          ? `rgba(${br},${bgc},${bb},${trailAlpha})`
          : `rgba(250,250,252,${trailAlpha})`;
      return {
        trail,
        hexA: rgbTupleToHex(accent),
        hexB: rgbTupleToHex(cyan),
      };
    };

    const setup = (w: number, h: number) => {
      proton?.destroy();
      proton = null;
      positionInit = null;
      if (w < 2 || h < 2) return;

      const { trail, hexA, hexB } = readTrail();

      const next = new Proton();
      const renderer = new CanvasRenderer(canvas);
      renderer.resize(w, h);
      // Трассировка «хвоста» как в типичных particles-bg примерах Proton
      (renderer as CanvasRenderer & { onProtonUpdate(): void }).onProtonUpdate =
        function onProtonUpdate(this: CanvasRenderer) {
          const ctx = this.element.getContext("2d");
          if (!ctx) return;
          ctx.fillStyle = trail;
          ctx.fillRect(0, 0, this.element.width, this.element.height);
        };

      next.addRenderer(renderer);

      const emitter = new Emitter({ bindEmitter: false, damping: 0.01 });
      positionInit = new Position(new RectZone(0, 0, w, h));
      emitter.addInitialize(
        positionInit,
        new Radius(0.8, 2.4),
        new Life(3, 7),
        new Velocity(new Span(0.25, 1.1), new Span(0, 360), "polar"),
      );
      emitter.addBehaviour(
        new Alpha(0.55, 0),
        new Color(hexA, hexB),
        new RandomDrift(18, 14, 0.035),
      );
      emitter.rate = new Rate(new Span(2, 5), new Span(0.09, 0.22));
      emitter.emit();
      next.addEmitter(emitter);

      proton = next;

      const tick = () => {
        if (!alive || !proton) return;
        proton.update();
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver((entries) => {
      const cr = entries[0]?.contentRect;
      if (!cr) return;
      const W = Math.floor(cr.width);
      const H = Math.floor(cr.height);
      if (!proton) {
        setup(W, H);
        return;
      }
      const renderer = proton.renderers[0] as CanvasRenderer | undefined;
      renderer?.resize(W, H);
      positionInit?.reset(new RectZone(0, 0, W, H));
    });

    ro.observe(wrap);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      proton?.destroy();
      proton = null;
      positionInit = null;
      canvas.remove();
    };
  }, [className]);

  return <div ref={wrapRef} className={`relative min-h-0 ${className ?? "h-full w-full"}`} />;
}
