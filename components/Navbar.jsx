"use client";

import { useLanguage } from "./LanguageContext";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar({ pages, activePage, onNavigate }) {
  const { t } = useLanguage();

  return (
    <nav className="navbar">
      <ul className="navbar-list">
        {pages.map((page) => (
          <li className="navbar-item" key={page}>
            <button
              className={`navbar-link${activePage === page ? " active" : ""}`}
              onClick={() => onNavigate(page)}
            >
              {t.nav[page]}
            </button>
          </li>
        ))}
        <li className="navbar-item">
          <LanguageSwitcher />
        </li>
        <li className="navbar-item">
          <ThemeToggle />
        </li>
      </ul>
    </nav>
  );
}
