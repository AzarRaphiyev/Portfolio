"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage, LANGS } from "./LanguageContext";

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close the menu when clicking outside of it.
  useEffect(() => {
    const onDocClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const current = LANGS.find((l) => l.code === lang) || LANGS[0];

  return (
    <div className="lang-switcher" ref={ref}>
      <button
        className="lang-btn"
        onClick={() => setOpen((v) => !v)}
        aria-label={t.selectLanguage}
        aria-haspopup="true"
        aria-expanded={open}
      >
        <ion-icon name="language-outline"></ion-icon>
        <span>{current.short}</span>
      </button>

      <ul className={`lang-menu${open ? " active" : ""}`}>
        {LANGS.map((l) => (
          <li key={l.code}>
            <button
              className={l.code === lang ? "active" : ""}
              onClick={() => {
                setLang(l.code);
                setOpen(false);
              }}
            >
              {l.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
