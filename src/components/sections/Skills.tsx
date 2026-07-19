import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiThreedotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiSass,
  SiPostgresql,
  SiGit,
} from "react-icons/si";
import SectionShell from "../SectionShell";
import { skills, type Skill } from "../../data/portfolio";
import { sfx } from "../../lib/sound";

const ICONS: Record<string, React.ReactNode> = {
  react: <SiReact />,
  next: <SiNextdotjs />,
  ts: <SiTypescript />,
  js: <SiJavascript />,
  three: <SiThreedotjs />,
  node: <SiNodedotjs />,
  express: <SiExpress />,
  mongo: <SiMongodb />,
  tailwind: <SiTailwindcss />,
  scss: <SiSass />,
  postgres: <SiPostgresql />,
  git: <SiGit />,
};

const R = 44;
const CIRC = 2 * Math.PI * R;

function Meter({ skill, index }: { skill: Skill; index: number }) {
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => {
        setHover(true);
        sfx.hover();
      }}
      onMouseLeave={() => setHover(false)}
      data-hover
      className="group relative flex flex-col items-center rounded-lg border border-white/8 bg-white/[0.03] p-5 transition-all duration-300 hover:border-cyan/35 hover:bg-cyan/[0.04] hover:ring-glow"
    >
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="3" />
          <circle cx="50" cy="50" r={R - 7} fill="none" stroke="rgba(0,217,255,0.12)" strokeWidth="0.6" strokeDasharray="2 4" />
          <motion.circle
            cx="50"
            cy="50"
            r={R}
            fill="none"
            stroke="#00d9ff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            initial={{ strokeDashoffset: CIRC }}
            whileInView={{ strokeDashoffset: CIRC * (1 - skill.value / 100) }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, delay: 0.3 + (index % 4) * 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ filter: "drop-shadow(0 0 5px rgba(0,217,255,.8))" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl text-cyan/90 transition-transform duration-300 group-hover:scale-110">
            {ICONS[skill.icon]}
          </span>
          <span className="font-hud mt-1 text-[13px] text-white">{skill.value}%</span>
        </div>
      </div>

      <div className="font-display mt-3 text-[11px] font-semibold tracking-[0.18em] text-white/85">
        {skill.name.toUpperCase()}
      </div>

      {/* hover intel */}
      <AnimatePresence>
        {hover && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.22 }}
            className="hud-label mt-3 grid w-full grid-cols-3 gap-1 border-t border-white/10 pt-3 text-center text-[8px]"
          >
            <div>
              <div className="text-white/35">YEARS</div>
              <div className="mt-0.5 text-[11px] text-cyan">{skill.years}</div>
            </div>
            <div>
              <div className="text-white/35">PROJECTS</div>
              <div className="mt-0.5 text-[11px] text-cyan">{skill.projects}</div>
            </div>
            <div>
              <div className="text-white/35">CONF.</div>
              <div className="mt-0.5 text-[11px] text-mint">{skill.value}%</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <SectionShell id="skills" index={2} title="SKILLS" code="TECH_MODULES">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {skills.map((s, i) => (
          <Meter key={s.name} skill={s} index={i} />
        ))}
      </div>
    </SectionShell>
  );
}
