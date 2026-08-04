import { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiX, FiAward } from "react-icons/fi";
import SectionShell from "../SectionShell";
import { certificates, profile, type Certificate } from "../../data/portfolio";
import { sfx } from "../../lib/sound";

function HoloDoc({ cert, onOpen, big = false }: { cert: Certificate; onOpen?: () => void; big?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 140, damping: 16 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 140, damping: 16 });

  const onMove = (e: React.PointerEvent) => {
    if (big) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      onClick={onOpen}
      style={big ? {} : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      className={`group relative rounded-lg border border-cyan/25 bg-gradient-to-br from-[#06101f]/95 to-[#030810]/95 p-7 backdrop-blur-md transition-shadow duration-300 ${
        big ? "w-[min(620px,92vw)]" : "cursor-pointer hover:shadow-[0_0_50px_-8px_rgba(0,217,255,0.35)]"
      }`}
      role={onOpen ? "button" : undefined}
      data-hover
    >
      {/* corner brackets */}
      {["top-0 left-0 border-t border-l", "top-0 right-0 border-t border-r", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((pos) => (
        <span key={pos} className={`absolute h-4 w-4 border-cyan/60 ${pos}`} />
      ))}

      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="hud-label text-[8px] text-cyan/50">CERTIFIED CREDENTIAL // {cert.id.toUpperCase()}-{cert.period.slice(0, 4)}</div>
          <h3 className={`font-display mt-3 font-bold tracking-[0.15em] text-white ${big ? "text-xl" : "text-[15px]"}`}>
            {cert.title.toUpperCase()}
          </h3>
          <div className="hud-label mt-1.5 text-[10px] text-amber">{cert.issuer}</div>
          <div className="hud-label mt-0.5 text-[9px] text-white/40">{cert.period}</div>
        </div>
        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
          <span className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-cyan/40" />
          <FiAward className="text-cyan" size={20} />
        </div>
      </div>

      <p className={`font-body mt-4 leading-5 text-white/60 ${big ? "text-[14px]" : "text-[12.5px]"}`}>{cert.text}</p>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="hud-label text-[8px] text-white/35">ISSUED TO: {profile.name.toUpperCase()}</span>
        <span className="hud-label text-[8px] text-mint">✓ AUTHENTICATED</span>
      </div>

      {!big && <div className="shine" />}
    </motion.div>
  );
}

export default function Certificates() {
  const [open, setOpen] = useState<Certificate | null>(null);

  return (
    <SectionShell id="certificates" index={5} title="CERTIFICATES" code="CREDENTIALS">
      <div className="grid gap-6 md:grid-cols-2" style={{ perspective: 1200 }}>
        {certificates.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <HoloDoc
              cert={c}
              onOpen={() => {
                sfx.open();
                setOpen(c);
              }}
            />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#020308]/92 p-4 backdrop-blur-xl"
            onClick={() => {
              sfx.close();
              setOpen(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.85, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative"
            >
              <HoloDoc cert={open} big />
              <button
                onClick={() => {
                  sfx.close();
                  setOpen(null);
                }}
                aria-label="Close certificate"
                className="glass absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full text-white/70 hover:text-alert"
              >
                <FiX size={15} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
