"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DetailPanel } from "@/components/ui/DetailPanel";
import { Slide01Hero } from "@/components/slides/Slide01Hero";
import { Slide02LLM } from "@/components/slides/Slide02LLM";
import { Slide03Compare } from "@/components/slides/Slide03Compare";
import { Slide04Limits } from "@/components/slides/Slide04Limits";
import { Slide05RAG } from "@/components/slides/Slide05RAG";
import { Slide06Agents } from "@/components/slides/Slide06Agents";
import { Slide07N8n } from "@/components/slides/Slide07N8n";
import { Slide08Stack } from "@/components/slides/Slide08Stack";
import { Slide09A2 } from "@/components/slides/Slide09A2";
import { Slide10Outro } from "@/components/slides/Slide10Outro";
import {
  PresentationProvider,
  usePresentation,
} from "./presentation-context";
import { ProgressIndicator } from "./ProgressIndicator";
import { SlideNavigationRail } from "./SlideNavigationRail";
import { SlideViewport } from "./SlideViewport";
import { ThemeToggle } from "./ThemeToggle";

const TOTAL_SLIDES = 10;
const WHEEL_THRESHOLD = 72;
const NAV_COOLDOWN_MS = 580;

const SLIDE_LIST = [
  Slide01Hero,
  Slide02LLM,
  Slide03Compare,
  Slide04Limits,
  Slide05RAG,
  Slide06Agents,
  Slide07N8n,
  Slide08Stack,
  Slide09A2,
  Slide10Outro,
];

function ShellInner() {
  const {
    activeSlide,
    totalSlides,
    goToSlide,
    goNext,
    goPrev,
    detail,
    closeDetail,
  } = usePresentation();

  const wheelAcc = useRef(0);
  const lastNav = useRef(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const onWheel = useCallback(
    (e: WheelEvent) => {
      e.preventDefault();
      const now = Date.now();
      if (now - lastNav.current < NAV_COOLDOWN_MS) return;
      wheelAcc.current += e.deltaY;
      if (Math.abs(wheelAcc.current) >= WHEEL_THRESHOLD) {
        if (wheelAcc.current > 0) {
          goNext();
        } else {
          goPrev();
        }
        wheelAcc.current = 0;
        lastNav.current = now;
      }
    },
    [goNext, goPrev],
  );

  useEffect(() => {
    const el = window;
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [onWheel]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (detail) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        goNext();
      }
      if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goPrev();
      }
      if (e.key === "Home") {
        e.preventDefault();
        goToSlide(0);
      }
      if (e.key === "End") {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [detail, goNext, goPrev, goToSlide, totalSlides]);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.changedTouches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy)) return;
    const now = Date.now();
    if (now - lastNav.current < NAV_COOLDOWN_MS) return;
    if (dx < 0) goNext();
    else goPrev();
    lastNav.current = now;
  };

  return (
    <div
      className="relative h-[100dvh] w-screen overflow-hidden bg-[rgb(var(--bg))]"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <ProgressIndicator active={activeSlide} total={totalSlides} />
      <div className="pointer-events-none absolute right-4 top-4 z-40 flex items-center gap-2 md:right-8 md:top-6">
        <div className="pointer-events-auto">
          <ThemeToggle />
        </div>
      </div>

      <motion.div
        className="flex h-[100dvh] will-change-transform"
        style={{ width: `${totalSlides * 100}vw` }}
        animate={{ x: `-${activeSlide * 100}vw` }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      >
        {SLIDE_LIST.map((Slide, i) => (
          <SlideViewport key={i} index={i} activeSlide={activeSlide}>
            <Slide slideIndex={i} />
          </SlideViewport>
        ))}
      </motion.div>

      <SlideNavigationRail
        active={activeSlide}
        total={totalSlides}
        onSelect={goToSlide}
      />

      <DetailPanel
        open={!!detail}
        payload={detail}
        onClose={closeDetail}
      />
    </div>
  );
}

export function PresentationShell() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("presentation-text-zoom");
    return () => root.classList.remove("presentation-text-zoom");
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("presentation-theme");
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      return;
    }
    if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      setTheme("light");
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("presentation-theme", theme);
  }, [theme]);

  useEffect(() => {
    const applyHash = () => {
      const m = window.location.hash.match(/^#slide-(\d+)$/i);
      if (!m) return;
      const n = Number.parseInt(m[1], 10);
      if (Number.isFinite(n)) {
        const idx = Math.min(Math.max(n - 1, 0), TOTAL_SLIDES - 1);
        setActiveSlide(idx);
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const next = `#slide-${activeSlide + 1}`;
    if (window.location.hash !== next) {
      window.history.replaceState(null, "", next);
    }
  }, [activeSlide]);

  const goToSlide = useCallback((index: number) => {
    setActiveSlide((s) => {
      const next = Math.min(Math.max(index, 0), TOTAL_SLIDES - 1);
      return next === s ? s : next;
    });
  }, []);

  const goNext = useCallback(() => {
    setActiveSlide((s) => Math.min(s + 1, TOTAL_SLIDES - 1));
  }, []);

  const goPrev = useCallback(() => {
    setActiveSlide((s) => Math.max(s - 1, 0));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  const providerValue = useMemo(
    () => ({
      totalSlides: TOTAL_SLIDES,
      activeSlide,
      goToSlide,
      goNext,
      goPrev,
      theme,
      toggleTheme,
    }),
    [activeSlide, goToSlide, goNext, goPrev, theme, toggleTheme],
  );

  return (
    <PresentationProvider
      totalSlides={providerValue.totalSlides}
      activeSlide={providerValue.activeSlide}
      goToSlide={providerValue.goToSlide}
      goNext={providerValue.goNext}
      goPrev={providerValue.goPrev}
      theme={providerValue.theme}
      toggleTheme={providerValue.toggleTheme}
    >
      <ShellInner />
    </PresentationProvider>
  );
}
