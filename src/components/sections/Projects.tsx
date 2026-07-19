import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiGithub, FiMaximize2 } from "react-icons/fi";
import SectionShell from "../SectionShell";
import ProjectModal from "../ProjectModal";
import { projects, type Project } from "../../data/portfolio";
import { sfx } from "../../lib/sound";

function Card({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10, transition: { duration: 0.35 } }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-md transition-all duration-400 hover:border-cyan/40 hover:shadow-[0_18px_50px_-12px_rgba(0,217,255,0.25)]"
    >
      <div className="shine" />

      {/* preview */}
      <button
        onClick={() => onOpen(project)}
        className="relative block aspect-[16/9] w-full overflow-hidden bg-[#050a14] text-left"
        aria-label={`Open ${project.title} presentation`}
      >
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top opacity-85 transition-all duration-700 group-hover:scale-[1.05] group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020308] via-transparent to-transparent" />
        <div className="scanlines absolute inset-0 opacity-40" />
        <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-md border border-cyan/30 bg-black/40 text-cyan opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
          <FiMaximize2 size={12} />
        </span>
        <span className="hud-label absolute left-3 top-3 rounded border border-white/15 bg-black/50 px-2 py-0.5 text-[8px] text-cyan/80 backdrop-blur">
          {project.category.toUpperCase()}
        </span>
      </button>

      {/* body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-sm font-bold tracking-[0.2em] text-white transition-colors group-hover:text-cyan">
          {project.title.toUpperCase()}
        </h3>
        <p className="font-body text-[13px] leading-5 text-white/55">{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <span key={t} className="hud-label rounded border border-cyan/20 bg-cyan/[0.06] px-2 py-0.5 text-[8px] text-cyan/80">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2 pt-2">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="hud-label flex items-center gap-1.5 rounded-md border border-cyan/40 bg-cyan/10 px-3 py-1.5 text-[9px] text-cyan transition-all hover:bg-cyan/20 hover:shadow-[0_0_16px_rgba(0,217,255,0.35)]"
            >
              <FiExternalLink size={11} /> LIVE DEMO
            </a>
          ) : (
            <span className="hud-label rounded-md border border-amber/30 bg-amber/5 px-3 py-1.5 text-[9px] text-amber/80">
              PRIVATE BUILD
            </span>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="hud-label flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-[9px] text-white/70 transition-all hover:border-white/40 hover:text-white"
          >
            <FiGithub size={11} /> GITHUB
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  const open = (p: Project) => {
    sfx.open();
    setOpenProject(p);
  };
  const close = () => {
    sfx.close();
    setOpenProject(null);
  };

  return (
    <SectionShell id="projects" index={3} title="PROJECTS" code="MISSION_ARCHIVE">
      <div className="hud-label mb-8 text-[10px] text-white/35">
        {projects.length} DEPLOYMENTS ON RECORD — SELECT A UNIT FOR FULL BRIEFING
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Card key={p.id} project={p} index={i} onOpen={open} />
        ))}
      </div>
      <AnimatePresence>{openProject && <ProjectModal project={openProject} onClose={close} />}</AnimatePresence>
    </SectionShell>
  );
}
