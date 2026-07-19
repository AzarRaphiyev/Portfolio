import { lazy, Suspense, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BootSequence from "./components/BootSequence";
import Cursor from "./components/Cursor";
import TopBar from "./components/TopBar";
import NavPanel from "./components/NavPanel";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Certificates from "./components/sections/Certificates";
import Contact from "./components/sections/Contact";
import { initLenis, destroyLenis } from "./lib/scroll";
import { armAudio, sfx } from "./lib/sound";
import { profile } from "./data/portfolio";

// three.js scene is code-split — loads while the boot sequence plays
const Background3D = lazy(() => import("./components/Background3D"));

/** Optional AI-generated ambience video behind the Three.js scene.
 *  Drop a compressed loop at /public/bg-loop.mp4 and it fades in automatically;
 *  if the file is absent the layer stays hidden and the animated gradients cover it. */
function VideoLayer() {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <video
      src="/bg-loop.mp4"
      autoPlay
      muted
      loop
      playsInline
      onCanPlay={() => setReady(true)}
      onError={() => setFailed(true)}
      className="fixed inset-0 -z-20 h-full w-full object-cover transition-opacity duration-[2000ms]"
      style={{ opacity: ready ? 0.22 : 0, filter: "blur(6px) brightness(0.5) saturate(1.2)" }}
      aria-hidden
    />
  );
}

/** Slow-breathing gradient base — always present under the 3D scene. */
function AmbientBase() {
  return (
    <div className="fixed inset-0 -z-30 overflow-hidden" aria-hidden>
      <div
        className="animate-pulse-core absolute left-1/2 top-1/3 h-[80vmax] w-[80vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(10,60,90,0.28) 0%, transparent 60%)", animationDuration: "9s" }}
      />
      <div
        className="absolute bottom-[-30vmax] right-[-20vmax] h-[60vmax] w-[60vmax] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(20,40,80,0.2) 0%, transparent 65%)" }}
      />
    </div>
  );
}

export default function App() {
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    armAudio();
  }, []);

  // global subtle UI sounds on interactive elements
  useEffect(() => {
    if (!booted) return;
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("a, button")) sfx.hover();
    };
    const click = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("a, button")) sfx.click();
    };
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerdown", click);
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerdown", click);
    };
  }, [booted]);

  useEffect(() => {
    if (!booted) return;
    initLenis();
    return () => destroyLenis();
  }, [booted]);

  return (
    <>
      <Cursor />

      <AnimatePresence>{!booted && <BootSequence onDone={() => setBooted(true)} />}</AnimatePresence>

      {booted && (
        <motion.div
          initial={{ opacity: 0, scale: 1.045 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <AmbientBase />
          <VideoLayer />
          <Suspense fallback={null}>
            <Background3D />
          </Suspense>

          {/* film grain / scanline overlays */}
          <div className="scanlines pointer-events-none fixed inset-0 z-30" aria-hidden />
          <div className="vignette pointer-events-none fixed inset-0 z-30" aria-hidden />

          <TopBar />
          <NavPanel />

          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Certificates />
            <Contact />
          </main>

          <footer className="relative z-10 border-t border-white/8 py-8 text-center">
            <div className="hud-label text-[9px] text-white/30">
              AZER OS {profile.version} — DESIGNED &amp; ENGINEERED BY {profile.name.toUpperCase()} · {new Date().getFullYear()}
            </div>
            <div className="hud-label mt-1 text-[8px] text-cyan/25">REACT · TYPESCRIPT · THREE.JS · FRAMER MOTION · TAILWIND</div>
          </footer>
        </motion.div>
      )}
    </>
  );
}
