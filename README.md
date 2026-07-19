# AZER OS — J.A.R.V.I.S. Portfolio · v2.6

Interactive AI-operating-system portfolio of **Azer Rafiyev** — Frontend Developer & React Specialist.
Inspired by Iron Man's J.A.R.V.I.S. HUD: cinematic boot sequence, holographic rings, Three.js particle
void, smooth camera-like scrolling and synthesized UI sounds.

## Stack

React 19 · TypeScript · Vite · Three.js / React Three Fiber · Framer Motion · GSAP · Tailwind CSS v4 · Lenis · Web Audio API

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build → dist/
```

## Editing content

All personal data lives in **`src/data/portfolio.ts`** — profile, skills (with the estimated
years/projects shown on hover), projects, timeline, certificates and languages. Every section reads
from that single file.

## Optional ambience video

Drop a compressed looping video at **`public/bg-loop.mp4`** (dark sci-fi lab / server room /
energy core). It fades in automatically behind the Three.js scene, blurred and darkened. If the file
is absent, the animated gradient + particle background covers it — nothing breaks.

## Structure

```
src/
  data/portfolio.ts        ← single source of truth (edit me)
  lib/sound.ts             ← WebAudio-synthesized UI sfx + mute persistence
  lib/scroll.ts            ← Lenis smooth-scroll singleton
  components/
    BootSequence.tsx       ← typing boot → ACCESS GRANTED → zoom transition
    Background3D.tsx       ← R3F particles, dust, streaks, holographic grid
    HoloRing.tsx           ← layered rotating SVG HUD rings
    Cursor.tsx             ← dual-layer glowing cursor + click bursts
    TopBar.tsx / NavPanel.tsx
    ProjectModal.tsx       ← fullscreen mission-file presentation
    sections/              ← Hero · About · Skills · Projects · Experience · Certificates · Contact
```

Sounds are generated at runtime (no audio assets) and respect the mute toggle in the top bar.
