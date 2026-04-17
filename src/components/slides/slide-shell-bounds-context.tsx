"use client";

import { createContext, useContext, type RefObject } from "react";

export const SlideShellBoundsContext =
  createContext<RefObject<HTMLDivElement | null> | null>(null);

export function useSlideShellBounds() {
  return useContext(SlideShellBoundsContext);
}
