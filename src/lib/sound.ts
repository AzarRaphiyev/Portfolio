// Minimal WebAudio synth for UI sounds — no audio files, everything generated.
// Subtle by design; global mute persisted to localStorage.

let ctx: AudioContext | null = null;
let master: GainNode | null = null;

const MUTE_KEY = "azer-os-muted";
let muted = typeof localStorage !== "undefined" && localStorage.getItem(MUTE_KEY) === "1";
const listeners = new Set<(m: boolean) => void>();

function ensure(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    try {
      ctx = new AudioContext();
      master = ctx.createGain();
      master.gain.value = 0.6;
      master.connect(ctx.destination);
    } catch {
      return null;
    }
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

interface Tone {
  freq: number;
  to?: number;
  dur: number;
  type?: OscillatorType;
  gain?: number;
  delay?: number;
}

function play(tones: Tone[]) {
  if (muted) return;
  const c = ensure();
  if (!c || !master || c.state !== "running") return;
  for (const t of tones) {
    const start = c.currentTime + (t.delay ?? 0);
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = t.type ?? "sine";
    osc.frequency.setValueAtTime(t.freq, start);
    if (t.to) osc.frequency.exponentialRampToValueAtTime(t.to, start + t.dur);
    const peak = t.gain ?? 0.05;
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(peak, start + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, start + t.dur);
    osc.connect(g).connect(master);
    osc.start(start);
    osc.stop(start + t.dur + 0.05);
  }
}

export const sfx = {
  hover: () => play([{ freq: 1450, to: 1720, dur: 0.06, type: "sine", gain: 0.018 }]),
  click: () =>
    play([
      { freq: 720, to: 980, dur: 0.07, type: "triangle", gain: 0.05 },
      { freq: 2100, dur: 0.04, type: "sine", gain: 0.02 },
    ]),
  tick: () => play([{ freq: 1900, dur: 0.025, type: "square", gain: 0.008 }]),
  open: () =>
    play([
      { freq: 320, to: 640, dur: 0.22, type: "sine", gain: 0.05 },
      { freq: 1280, dur: 0.1, type: "sine", gain: 0.02, delay: 0.12 },
    ]),
  close: () => play([{ freq: 620, to: 300, dur: 0.18, type: "sine", gain: 0.045 }]),
  boot: () => play([{ freq: 60, to: 140, dur: 1.4, type: "sine", gain: 0.06 }]),
  grant: () =>
    play([
      { freq: 523, dur: 0.14, type: "sine", gain: 0.05 },
      { freq: 784, dur: 0.16, type: "sine", gain: 0.05, delay: 0.1 },
      { freq: 1046, dur: 0.3, type: "sine", gain: 0.05, delay: 0.2 },
    ]),
  send: () =>
    play([
      { freq: 220, to: 880, dur: 0.5, type: "sawtooth", gain: 0.03 },
      { freq: 1760, dur: 0.2, type: "sine", gain: 0.035, delay: 0.4 },
    ]),
};

export function isMuted() {
  return muted;
}

export function setMuted(m: boolean) {
  muted = m;
  try {
    localStorage.setItem(MUTE_KEY, m ? "1" : "0");
  } catch {}
  listeners.forEach((fn) => fn(m));
}

export function onMuteChange(fn: (m: boolean) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** Unlock AudioContext on first user gesture (browser autoplay policy). */
export function armAudio() {
  const unlock = () => {
    ensure();
    window.removeEventListener("pointerdown", unlock);
    window.removeEventListener("keydown", unlock);
  };
  window.addEventListener("pointerdown", unlock);
  window.addEventListener("keydown", unlock);
}
