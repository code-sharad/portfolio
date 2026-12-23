"use client";

import { Moon, Sun } from "lucide-react";
import posthog from "posthog-js";
import { useTheme } from "@/context/theme-context";

export default function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className="btn btn--secondary theme-toggle" type="button" onClick={() => {
        posthog.capture("theme_toggled", { theme: theme === "dark" ? "light" : "dark" });
        toggleTheme();
      }}
      aria-label="Dark mode" aria-pressed={theme === "dark"}>
      {theme === "dark" ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  );
}
