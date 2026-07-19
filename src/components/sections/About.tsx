import { motion } from "framer-motion";
import SectionShell from "../SectionShell";
import HoloRing from "../HoloRing";
import { profile, languages, getAge } from "../../data/portfolio";

const rows = () => [
  { label: "NAME", value: profile.name },
  { label: "AGE", value: `${getAge()} YEARS` },
  { label: "LOCATION", value: `${profile.location} · ${profile.coordinates}` },
  { label: "EDUCATION", value: "M.Sc. Cyber Security · B.Sc. Computer Engineering" },
  { label: "EXPERIENCE", value: "Full-Stack & Frontend · ERP systems · Corporate web" },
  { label: "FOCUS", value: profile.focus },
  { label: "LANGUAGES", value: languages.map((l) => `${l.name} (${l.level})`).join(" · ") },
];

export default function About() {
  return (
    <SectionShell id="about" index={1} title="ABOUT" code="PERSONNEL_FILE">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,340px)_1fr]">
        {/* mini HUD anchor */}
        <div className="hidden justify-center lg:flex">
          <HoloRing size={300} intensity={0.7}>
            <div className="text-center">
              <div className="hud-label text-[9px] text-cyan/60">SUBJECT SCAN</div>
              <div className="font-display mt-2 text-lg font-bold tracking-[0.3em] text-white">100%</div>
              <div className="hud-label mt-1 text-[8px] text-mint">VERIFIED</div>
            </div>
          </HoloRing>
        </div>

        {/* analysis rows */}
        <div className="relative">
          <div className="hud-label mb-6 text-[10px] text-cyan/50">AI ANALYSIS — DEVELOPER PROFILE</div>
          <div className="space-y-3">
            {rows().map((r, i) => (
              <motion.div
                key={r.label}
                initial={{ opacity: 0, x: -48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex items-baseline gap-4 overflow-hidden rounded-md border border-white/8 bg-white/[0.03] px-4 py-3 transition-colors duration-300 hover:border-cyan/30 hover:bg-cyan/[0.04]"
              >
                {/* connector line back toward the HUD */}
                <span className="absolute -left-10 top-1/2 hidden h-px w-10 bg-gradient-to-r from-transparent to-cyan/40 lg:block" />
                <span className="hud-label w-28 shrink-0 text-[10px] text-cyan/70">{r.label}</span>
                <span className="font-body text-sm font-medium text-white/85 md:text-[15px]">{r.value}</span>
                <span className="ml-auto h-1 w-1 shrink-0 rounded-full bg-cyan/50 transition-shadow group-hover:shadow-[0_0_8px_#00d9ff]" />
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="font-hud mt-6 text-[11px] leading-5 text-white/35"
          >
            &gt; ASSESSMENT: Subject converts real business needs into functional, user-friendly products.
            Comfortable across the whole stack — clean React/Next.js interfaces backed by reliable Node.js
            services. Recommended for deployment.
          </motion.p>
        </div>
      </div>
    </SectionShell>
  );
}
