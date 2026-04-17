"use client";

import { Moon, Sun } from "lucide-react";
import { usePresentation } from "./presentation-context";

export function ThemeToggle() {
  const { theme, toggleTheme } = usePresentation();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-surface/80 text-ink shadow-sm backdrop-blur-md transition hover:border-accent/30 hover:text-accent focus-visible:focus-ring dark:border-white/10 dark:bg-[rgb(var(--rail-bg))]"
      aria-label={isDark ? "Светлая тема" : "Тёмная тема"}
    >
      <span className="sr-only">Переключить тему</span>
      {isDark ? (
        <Moon className="h-[18px] w-[18px]" aria-hidden />
      ) : (
        <Sun className="h-[18px] w-[18px]" aria-hidden />
      )}
    </button>
  );
}
