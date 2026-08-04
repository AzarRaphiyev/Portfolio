import { useEffect } from "react";
import { motion } from "framer-motion";
import { FiX, FiExternalLink, FiGithub, FiCheck } from "react-icons/fi";
import type { Project } from "../data/portfolio";

/** Immersive fullscreen project presentation — laptop + phone mockups. */
export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[80] overflow-y-auto bg-[#020308]/92 backdrop-blur-xl"
      onClick={onClose}
    >
      <div className="scanlines pointer-events-none fixed inset-0" />
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto my-10 w-[min(1100px,94vw)] rounded-2xl border border-cyan/20 bg-[#040812]/90 p-6 ring-glow md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* header */}
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <div className="hud-label mb-1 text-[9px] text-cyan/50">MISSION FILE // {project.id.toUpperCase()}</div>
            <h3 className="font-display text-2xl font-bold tracking-[0.2em] text-white text-glow-soft md:text-3xl">
              {project.title.toUpperCase()}
            </h3>
            <div className="hud-label mt-2 text-[9px] text-amber">{project.category.toUpperCase()} DIVISION</div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close project presentation"
            className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-white/70 transition-all hover:border-alert/50 hover:text-alert"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* device mockups */}
        <div className="relative mb-10 flex items-end justify-center gap-6">
          {/* laptop */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-[min(680px,72%)]"
          >
            <div className="overflow-hidden rounded-t-lg border border-white/15 border-b-0 bg-black p-1.5 shadow-[0_0_60px_-10px_rgba(0,217,255,0.3)]">
              <div className="mb-1.5 flex gap-1 px-1">
                <span className="h-1.5 w-1.5 rounded-full bg-alert/70" />
                <span className="h-1.5 w-1.5 rounded-full bg-amber/70" />
                <span className="h-1.5 w-1.5 rounded-full bg-mint/70" />
              </div>
              <img src={project.image} alt={`${project.title} desktop preview`} className="aspect-[16/9] w-full rounded object-cover object-top" />
            </div>
            <div className="mx-auto h-2.5 w-[112%] max-w-none -translate-x-[5.5%] rounded-b-xl bg-gradient-to-b from-[#1a2432] to-[#0a1018]" />
          </motion.div>

          {/* phone */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="hidden w-[110px] shrink-0 sm:block"
          >
            <div className="overflow-hidden rounded-[18px] border border-white/15 bg-black p-1 shadow-[0_0_40px_-8px_rgba(0,217,255,0.35)]">
              <div className="mx-auto mb-1 h-1 w-8 rounded-full bg-white/15" />
              <img src={project.image} alt={`${project.title} mobile preview`} className="aspect-[9/17] w-full rounded-[13px] object-cover object-top" />
            </div>
          </motion.div>
        </div>

        {/* briefing grid */}
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="hud-label mb-3 text-[10px] text-cyan/60">BRIEFING</div>
            <p className="font-body text-[15px] leading-6 text-white/75">{project.description}</p>

            <div className="hud-label mb-3 mt-6 text-[10px] text-cyan/60">ARCHITECTURE</div>
            <p className="font-hud text-[12px] leading-5 text-white/55">{project.architecture}</p>

            <div className="hud-label mb-3 mt-6 text-[10px] text-cyan/60">TECHNOLOGIES</div>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <span key={t} className="hud-label rounded border border-cyan/25 bg-cyan/[0.07] px-2.5 py-1 text-[9px] text-cyan">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="hud-label mb-3 text-[10px] text-cyan/60">KEY FEATURES</div>
            <ul className="space-y-2.5">
              {project.features.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-start gap-3 rounded-md border border-white/8 bg-white/[0.03] px-3 py-2.5"
                >
                  <FiCheck className="mt-0.5 shrink-0 text-mint" size={13} />
                  <span className="font-body text-[13px] text-white/75">{f}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hud-label flex items-center gap-2 rounded-md border border-cyan/50 bg-cyan/15 px-5 py-2.5 text-[10px] text-cyan transition-all hover:bg-cyan/25 hover:shadow-[0_0_24px_rgba(0,217,255,0.4)]"
                >
                  <FiExternalLink size={13} /> LAUNCH LIVE DEMO
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="hud-label flex items-center gap-2 rounded-md border border-white/20 px-5 py-2.5 text-[10px] text-white/80 transition-all hover:border-white/50 hover:text-white"
              >
                <FiGithub size={13} /> SOURCE ARCHIVE
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
