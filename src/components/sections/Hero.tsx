import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import HoloRing from "../HoloRing";
import Counter from "../Counter";
import { profile, projects, skills } from "../../data/portfolio";
import { scrollToSection } from "../../lib/scroll";

export default function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 60, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 60, damping: 18 });

  const onMove = (e: React.PointerEvent) => {
    const r = wrap.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="hero"
      ref={wrap}
      onPointerMove={onMove}
      className="relative flex min-h-screen flex-col items-center justify-center px-4 pb-24 pt-16"
      style={{ perspective: 1100 }}
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1, transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] } }}
      >
        <HoloRing size="min(520px, 88vw, 62vh)">
          <div className="text-center" style={{ transform: "translateZ(40px)" }}>
            <div className="hud-label mb-3 text-[10px] tracking-[0.5em] text-cyan/60">IDENTITY CONFIRMED</div>
            <h1 className="font-display text-5xl font-black tracking-[0.28em] text-white text-glow md:text-6xl">
              {profile.callsign}
            </h1>
            <div className="font-body mt-4 text-base font-medium tracking-[0.35em] text-cyan md:text-lg">
              {profile.role.toUpperCase()}
            </div>
            <div className="hud-label mt-1 text-[11px] text-skyline/80">{profile.specialty.toUpperCase()}</div>

            <div className="mt-7 flex items-center justify-center gap-3">
              <span className="glass flex items-center gap-2 rounded-full px-4 py-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-mint opacity-70" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-mint" />
                </span>
                <span className="hud-label text-[9px] text-mint">{profile.status}</span>
              </span>
              <span className="glass rounded-full px-4 py-1.5">
                <span className="hud-label text-[9px] text-amber">{profile.availability}</span>
              </span>
            </div>
          </div>
        </HoloRing>
      </motion.div>

      {/* stat readouts */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 0.9, duration: 0.9 } }}
        className="mt-10 flex flex-wrap items-center justify-center gap-8 md:gap-14"
      >
        {[
          { label: "YEARS ACTIVE", value: 4, suffix: "+" },
          { label: "PROJECTS DEPLOYED", value: projects.length, suffix: "" },
          { label: "TECH MODULES", value: skills.length, suffix: "" },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-3xl font-bold text-cyan text-glow-soft">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="hud-label mt-1 text-[9px] text-white/40">{s.label}</div>
          </div>
        ))}
      </motion.div>

      {/* scroll cue */}
      <motion.button
        onClick={() => scrollToSection("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 1.6 } }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2"
        aria-label="Scroll to about section"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="hud-label flex flex-col items-center gap-2 text-[9px] text-cyan/50"
        >
          <span>INITIATE SCAN</span>
          <span className="block h-8 w-px bg-gradient-to-b from-cyan/70 to-transparent" />
        </motion.div>
      </motion.button>
    </section>
  );
}
