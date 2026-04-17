"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type DetailPayload = {
  title: string;
  body: ReactNode;
  imageSrc?: string;
};

type PresentationContextValue = {
  activeSlide: number;
  totalSlides: number;
  goToSlide: (index: number) => void;
  goNext: () => void;
  goPrev: () => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
  detail: DetailPayload | null;
  openDetail: (payload: DetailPayload) => void;
  closeDetail: () => void;
};

const PresentationContext = createContext<PresentationContextValue | null>(
  null,
);

export function PresentationProvider({
  children,
  totalSlides,
  activeSlide,
  goToSlide,
  goNext,
  goPrev,
  theme,
  toggleTheme,
}: {
  children: ReactNode;
  totalSlides: number;
  activeSlide: number;
  goToSlide: (index: number) => void;
  goNext: () => void;
  goPrev: () => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
}) {
  const [detail, setDetail] = useState<DetailPayload | null>(null);

  const openDetail = useCallback((payload: DetailPayload) => {
    setDetail(payload);
  }, []);

  const closeDetail = useCallback(() => setDetail(null), []);

  const value = useMemo(
    () => ({
      activeSlide,
      totalSlides,
      goToSlide,
      goNext,
      goPrev,
      theme,
      toggleTheme,
      detail,
      openDetail,
      closeDetail,
    }),
    [
      activeSlide,
      totalSlides,
      goToSlide,
      goNext,
      goPrev,
      theme,
      toggleTheme,
      detail,
      openDetail,
      closeDetail,
    ],
  );

  return (
    <PresentationContext.Provider value={value}>
      {children}
    </PresentationContext.Provider>
  );
}

export function usePresentation() {
  const ctx = useContext(PresentationContext);
  if (!ctx) {
    throw new Error("usePresentation must be used within PresentationProvider");
  }
  return ctx;
}
