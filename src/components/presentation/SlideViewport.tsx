"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SlideViewportProps = {
  children: ReactNode;
  index: number;
  activeSlide: number;
};

export function SlideViewport({ children, index, activeSlide }: SlideViewportProps) {
  const isActive = index === activeSlide;
  return (
    <div
      className={`relative h-[100dvh] w-screen shrink-0 overflow-hidden ${
        isActive ? "" : "pointer-events-none"
      }`}
      aria-hidden={!isActive}
    >
      <motion.div
        className="relative z-10 flex h-full w-full flex-col"
        initial={false}
        animate={{
          opacity: isActive ? 1 : 0.35,
          filter: isActive ? "blur(0px)" : "blur(1px)",
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
