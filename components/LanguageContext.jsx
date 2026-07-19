"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "@/lib/translations";

export const LANGS = [
  { code: "az", label: "Azərbaycan", short: "AZ" },
  { code: "en", label: "English", short: "EN" },
  { code: "ru", label: "Русский", short: "RU" },
];

// Change this to set which language the site loads in by default.
const DEFAULT_LANG = "az";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(DEFAULT_LANG);

  // Restore the saved language after mount (avoids a hydration mismatch).
  useEffect(() => {
    try {
      const stored = localStorage.getItem("lang");
      if (stored && translations[stored]) setLangState(stored);
    } catch (e) {
      /* ignore */
    }
  }, []);

  // Keep the <html lang> attribute in sync for accessibility / SEO.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next) => {
    if (!translations[next]) return;
    setLangState(next);
    try {
      localStorage.setItem("lang", next);
    } catch (e) {
      /* ignore */
    }
  };

  const value = { lang, setLang, t: translations[lang] };
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
