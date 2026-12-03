"use client";

import { useTheme } from "@/context/theme-context";
import React from "react";
import { BsMoon, BsSun } from "react-icons/bs";

export default function ThemeSwitch({ inline = false }: { inline?: boolean }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className={inline
        ? "flex size-11 shrink-0 items-center justify-center rounded-full border border-stone-300 bg-stone-50/80 focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-stone-700 dark:bg-stone-900 sm:hidden"
        : "global-theme-switch fixed bottom-5 right-5 z-[999] flex size-12 items-center justify-center rounded-full border border-white/40 bg-white/80 shadow-2xl backdrop-blur-sm transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-105 dark:border-white/10 dark:bg-stone-950 dark:text-gray-50"}
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      aria-pressed={theme === "dark"}
    >
      {theme === "light" ? <BsSun /> : <BsMoon />}
    </button>
  );
}
