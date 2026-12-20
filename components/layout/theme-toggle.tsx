"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    // Let colours cross-fade for half a second instead of snapping.
    root.classList.add("theme-switching");
    window.setTimeout(() => root.classList.remove("theme-switching"), 520);
    root.classList.toggle("light", next === "light");
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage can be unavailable; the visual switch still works */
    }
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={theme === "light"}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className={
        "group inline-flex items-center gap-2 border border-line px-3 py-2 text-label uppercase tracking-[0.16em] text-muted transition-colors duration-500 hover:border-accent hover:text-accent " +
        (className ?? "")
      }
    >
      <span
        aria-hidden="true"
        className={
          "h-2 w-2 transition-colors duration-500 " +
          (theme === "light" ? "bg-accent" : "border border-accent")
        }
      />
      <span>{theme === "dark" ? "Dark" : "Light"}</span>
    </button>
  );
}
