"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageContext";

export default function ThemeToggle() {
  const { t } = useLanguage();
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  // Sync with whatever the inline layout script already applied.
  useEffect(() => {
    const current =
      document.documentElement.getAttribute("data-theme") || "dark";
    setTheme(current);
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* ignore storage errors (e.g. private mode) */
    }
  };

  const label = theme === "dark" ? t.theme.toLight : t.theme.toDark;

  return (
    <button
      className="theme-toggle-btn"
      onClick={toggle}
      aria-label={label}
      title={label}
      suppressHydrationWarning
    >
      {/* Render a stable icon until mounted to avoid hydration mismatch */}
      <ion-icon name={mounted && theme === "dark" ? "sunny-outline" : "moon-outline"}></ion-icon>
    </button>
  );
}
