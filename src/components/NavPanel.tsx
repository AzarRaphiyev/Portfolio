import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiUser, FiCpu, FiFolder, FiBriefcase, FiAward, FiMail } from "react-icons/fi";
import { sections, type SectionId } from "../data/portfolio";
import { scrollToSection } from "../lib/scroll";

const ICONS: Record<SectionId, React.ReactNode> = {
  about: <FiUser size={15} />,
  skills: <FiCpu size={15} />,
  projects: <FiFolder size={15} />,
  experience: <FiBriefcase size={15} />,
  certificates: <FiAward size={15} />,
  contact: <FiMail size={15} />,
};

export default function NavPanel() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ x: -60, opacity: 0 }}
      animate={{ x: 0, opacity: 1, transition: { delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
      aria-label="Section navigation"
    >
      <div className="glass flex flex-col gap-1 rounded-lg p-2">
        {sections.map((s) => {
          const isActive = active === s.id;
          return (
            <button
              key={s.id}
              onClick={() => scrollToSection(s.id)}
              className={`group relative flex items-center gap-3 rounded-md px-3 py-2.5 text-left transition-all duration-300 ${
                isActive ? "text-cyan" : "text-white/45 hover:text-cyan/90"
              }`}
            >
              <span
                className={`transition-all duration-300 ${isActive ? "drop-shadow-[0_0_6px_rgba(0,217,255,.9)]" : "group-hover:drop-shadow-[0_0_6px_rgba(0,217,255,.5)]"}`}
              >
                {ICONS[s.id]}
              </span>
              <span className="hud-label overflow-hidden text-[10px]">
                <span className="block max-w-0 opacity-0 transition-all duration-300 group-hover:max-w-[110px] group-hover:opacity-100 lg:group-hover:pr-1">
                  {s.label}
                </span>
              </span>
              {/* animated underline / active bar */}
              <span
                className={`absolute bottom-1 left-3 h-px bg-cyan shadow-[0_0_6px_#00d9ff] transition-all duration-300 ${
                  isActive ? "w-6" : "w-0 group-hover:w-4"
                }`}
              />
              {isActive && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 -z-10 rounded-md border border-cyan/30 bg-cyan/5"
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </motion.nav>
  );
}
