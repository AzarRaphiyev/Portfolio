import { motion } from "framer-motion";
import SectionShell from "../SectionShell";
import { timeline } from "../../data/portfolio";

export default function Experience() {
  return (
    <SectionShell id="experience" index={4} title="EXPERIENCE" code="SERVICE_RECORD">
      <div className="relative mx-auto max-w-3xl">
        {/* spine */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-[11px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-cyan/70 via-cyan/25 to-transparent md:left-1/2"
        />

        <div className="space-y-12">
          {timeline.map((node, i) => {
            const left = i % 2 === 0;
            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`relative pl-10 md:w-1/2 md:pl-0 ${left ? "md:pr-12" : "md:ml-auto md:pl-12"}`}
              >
                {/* node */}
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25, type: "spring", stiffness: 280, damping: 16 }}
                  className={`absolute top-1.5 flex h-6 w-6 items-center justify-center ${left ? "left-0 md:left-auto md:-right-3" : "left-0 md:-left-3"}`}
                >
                  <span className="absolute h-full w-full animate-ping rounded-full bg-cyan/25" style={{ animationDuration: "2.6s" }} />
                  <span className="relative h-3 w-3 rounded-full border border-cyan bg-[#041018] shadow-[0_0_12px_rgba(0,217,255,0.8)]" />
                </motion.span>

                <div className="group rounded-lg border border-white/10 bg-white/[0.035] p-5 backdrop-blur-md transition-all duration-300 hover:border-cyan/35 hover:ring-glow">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span
                      className={`hud-label rounded px-2 py-0.5 text-[8px] ${
                        node.type === "WORK" ? "border border-ember/40 bg-ember/10 text-ember" : "border border-skyline/40 bg-skyline/10 text-skyline"
                      }`}
                    >
                      {node.type}
                    </span>
                    <span className="hud-label text-[9px] text-white/40">{node.period}</span>
                  </div>
                  <h3 className="font-display text-[13px] font-bold tracking-[0.15em] text-white">{node.title.toUpperCase()}</h3>
                  <div className="font-body mt-0.5 text-[13px] font-medium text-cyan/80">{node.org}</div>
                  <ul className="mt-3 space-y-1.5">
                    {node.points.map((p) => (
                      <li key={p} className="font-body flex items-start gap-2 text-[12.5px] leading-5 text-white/60">
                        <span className="mt-2 h-px w-2.5 shrink-0 bg-cyan/50" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
