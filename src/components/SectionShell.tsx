import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface Props {
  id: string;
  index: number;
  title: string;
  code: string; // e.g. "PERSONNEL FILE"
  children: ReactNode;
  className?: string;
}

/** Common cinematic section wrapper: numbered header, self-drawing line. */
export default function SectionShell({ id, index, title, code, children, className = "" }: Props) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-6xl px-5 py-24 md:px-10 md:py-32 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12 md:mb-16"
      >
        <div className="hud-label mb-2 text-[10px] text-cyan/50">// SYS.{code}</div>
        <div className="flex items-baseline gap-4">
          <span className="font-hud text-sm text-ember">0{index}</span>
          <h2 className="font-display text-2xl font-bold tracking-[0.2em] text-white text-glow-soft md:text-3xl">
            {title}
          </h2>
        </div>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 h-px w-full origin-left bg-gradient-to-r from-cyan/70 via-cyan/20 to-transparent"
        />
      </motion.div>
      {children}
    </section>
  );
}
