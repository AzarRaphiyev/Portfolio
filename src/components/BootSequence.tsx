import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HoloRing from "./HoloRing";
import { sfx } from "../lib/sound";

const LINES = [
  "INITIALIZING NEURAL SYSTEM...",
  "LOADING AI MODULES...",
  "SCANNING DEVELOPER DATABASE...",
  "AUTHENTICATING IDENTITY...",
];

type Phase = "typing" | "granted" | "zoom";

export default function BootSequence({ onDone }: { onDone: () => void }) {
  const [typed, setTyped] = useState<string[]>([""]);
  const [phase, setPhase] = useState<Phase>("typing");
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(false);

  // deterministic typing state machine
  useEffect(() => {
    if (phase !== "typing") return;
    let line = 0;
    let char = 0;
    let cancelled = false;
    sfx.boot();

    const step = () => {
      if (cancelled) return;
      if (line >= LINES.length) {
        setPhase("granted");
        sfx.grant();
        return;
      }
      char++;
      if (char % 3 === 0) sfx.tick();
      const out = LINES.slice(0, line);
      out.push(LINES[line].slice(0, char));
      setTyped(out);
      setProgress(Math.min(99, Math.round(((line + char / LINES[line].length) / LINES.length) * 100)));
      if (char >= LINES[line].length) {
        line++;
        char = 0;
        setTimeout(step, 260);
      } else {
        setTimeout(step, 18 + Math.random() * 24);
      }
    };
    const t = setTimeout(step, 700);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [phase]);

  useEffect(() => {
    if (phase === "granted") {
      setProgress(100);
      const t = setTimeout(() => setPhase("zoom"), 1600);
      return () => clearTimeout(t);
    }
    if (phase === "zoom") {
      const t = setTimeout(() => {
        if (!doneRef.current) {
          doneRef.current = true;
          onDone();
        }
      }, 1200);
      return () => clearTimeout(t);
    }
  }, [phase, onDone]);

  const skip = () => {
    if (!doneRef.current) {
      doneRef.current = true;
      onDone();
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-void"
      exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeOut" } }}
    >
      {/* faint boot particles */}
      <div className="absolute inset-0" aria-hidden>
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            className="animate-blink absolute h-px w-px rounded-full bg-cyan"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDelay: `${(i % 10) * 0.3}s`,
              boxShadow: "0 0 4px #00d9ff",
              opacity: 0.5,
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {phase === "typing" && (
          <motion.div key="terminal" exit={{ opacity: 0, transition: { duration: 0.35 } }} className="relative w-[min(560px,88vw)]">
            <div className="hud-label mb-6 flex items-center justify-between text-[10px] text-cyan/60">
              <span>AZER OS — BOOT SEQUENCE</span>
              <span>{progress}%</span>
            </div>
            <div className="glass relative rounded-lg p-6 ring-glow">
              <div className="font-hud min-h-[7.5rem] space-y-2 text-[13px] leading-6 text-cyan/90">
                {typed.map((l, i) => (
                  <div key={i} className={i === typed.length - 1 && phase === "typing" ? "caret" : ""}>
                    <span className="mr-2 text-cyan/40">▸</span>
                    {l}
                    {i < typed.length - 1 && <span className="ml-3 text-[10px] text-mint">[ OK ]</span>}
                  </div>
                ))}
              </div>
              <div className="mt-5 h-px w-full overflow-hidden bg-white/10">
                <motion.div
                  className="h-full bg-cyan shadow-[0_0_8px_#00d9ff]"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.3 }}
                />
              </div>
            </div>
          </motion.div>
        )}

        {(phase === "granted" || phase === "zoom") && (
          <motion.div
            key="granted"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: phase === "zoom" ? 0 : 1,
              scale: phase === "zoom" ? 2.4 : 1,
              transition: { duration: phase === "zoom" ? 1.1 : 0.8, ease: [0.16, 1, 0.3, 1] },
            }}
            className="flex flex-col items-center"
          >
            <HoloRing size="min(380px, 70vw)">
              <div className="text-center">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }}
                  className="hud-label text-[11px] tracking-[0.4em] text-mint"
                >
                  ACCESS GRANTED
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.55 } }}
                  className="font-display mt-3 text-3xl font-700 tracking-[0.25em] text-white text-glow"
                >
                  WELCOME
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { delay: 0.8 } }}
                  className="font-display mt-1 text-xl tracking-[0.5em] text-cyan"
                >
                  AZER
                </motion.div>
              </div>
            </HoloRing>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={skip}
        className="hud-label absolute bottom-8 right-8 text-[10px] text-white/30 transition-colors hover:text-cyan"
      >
        SKIP ▸
      </button>
    </motion.div>
  );
}
