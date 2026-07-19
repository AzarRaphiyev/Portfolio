"use client";

import { useState } from "react";
import { LanguageProvider } from "./LanguageContext";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import About from "./About";
import Resume from "./Resume";
import Portfolio from "./Portfolio";
import Contact from "./Contact";

const PAGES = ["About", "Resume", "Portfolio", "Contact"];

export default function PortfolioApp() {
  const [activePage, setActivePage] = useState("About");

  const goTo = (page) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  };

  return (
    <LanguageProvider>
      <main>
        <Sidebar />

        <div className="main-content">
          <Navbar pages={PAGES} activePage={activePage} onNavigate={goTo} />

          <About active={activePage === "About"} />
          <Resume active={activePage === "Resume"} />
          <Portfolio active={activePage === "Portfolio"} />
          <Contact active={activePage === "Contact"} />
        </div>
      </main>
    </LanguageProvider>
  );
}
