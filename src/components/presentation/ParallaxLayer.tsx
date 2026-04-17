"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { usePresentation } from "./presentation-context";

type ParallaxLayerProps = {
  children: React.ReactNode;
  /** Slide index this layer belongs to */
  slideIndex: number;
  /** Multiplier for horizontal shift (px per slide distance) */
  strength?: number;
  className?: string;
};

export function ParallaxLayer({
  children,
  slideIndex,
  strength = 12,
  className,
}: ParallaxLayerProps) {
  const { activeSlide } = usePresentation();
  const target = (activeSlide - slideIndex) * strength;
  const spring = useSpring(target, { stiffness: 120, damping: 24, mass: 0.6 });

  useEffect(() => {
    spring.set(target);
  }, [spring, target]);

  const x = useTransform(spring, (v) => `${v}px`);

  return (
    <motion.div style={{ x }} className={className}>
      {children}
    </motion.div>
  );
}
