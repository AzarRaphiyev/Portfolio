import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiVolume2, FiVolumeX } from "react-icons/fi";
import { useClock, useOnline } from "../hooks/useClock";
import { useFps } from "../hooks/useFps";
import { isMuted, setMuted, onMuteChange } from "../lib/sound";
import { profile } from "../data/portfolio";

function Chip({ label, value, tone = "cyan" }: { label: string; value: string; tone?: "cyan" | "mint" | "alert" }) {
  const color = tone === "mint" ? "text-mint" : tone === "alert" ? "text-alert" : "text-cyan";
  return (
    <div className="glass hidden items-center gap-2 rounded-md px-3 py-1.5 md:flex">
      <span className="hud-label text-[9px] text-white/35">{label}</span>
      <span className={`font-hud text-[11px] ${color}`}>{value}</span>
    </div>
  );
}

export default function TopBar() {
  const { time, date } = useClock();
  const online = useOnline();
  const fps = useFps();
  const [muted, setM] = useState(isMuted());

  useEffect(() => onMuteChange(setM), []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1, transition: { delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-3 md:px-6"
    >
      {/* identity */}
      <div className="glass flex items-center gap-3 rounded-md px-4 py-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
        </span>
        <div className="leading-tight">
          <div className="font-display text-[13px] font-bold tracking-[0.3em] text-white">{profile.callsign}</div>
          <div className="hud-label text-[9px] text-cyan/70">
            FRONTEND ENGINEER · AI INTERFACE {profile.version}
          </div>
        </div>
      </div>

      {/* system widgets */}
      <div className="flex items-center gap-2">
        <Chip label="TIME" value={time} />
        <Chip label="DATE" value={date} />
        <Chip label="LINK" value={online ? "SECURE" : "OFFLINE"} tone={online ? "mint" : "alert"} />
        <Chip label="SYS" value="OPTIMAL" tone="mint" />
        <Chip label="FPS" value={String(fps)} tone={fps >= 50 ? "cyan" : "alert"} />
        <button
          onClick={() => setMuted(!muted)}
          aria-label={muted ? "Unmute UI sounds" : "Mute UI sounds"}
          className="glass flex h-8 w-8 items-center justify-center rounded-md text-cyan/80 transition-all hover:text-cyan hover:ring-glow"
        >
          {muted ? <FiVolumeX size={14} /> : <FiVolume2 size={14} />}
        </button>
      </div>
    </motion.header>
  );
}
