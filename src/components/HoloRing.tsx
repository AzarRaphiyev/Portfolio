import { memo, type ReactNode } from "react";

/**
 * Layered rotating SVG rings — the signature holographic HUD circle.
 * Each layer is its own absolutely-positioned SVG rotated via CSS
 * (robust transform-origin behaviour across browsers).
 */
interface Props {
  size?: number | string;
  children?: ReactNode;
  className?: string;
  intensity?: number; // 0..1 glow strength
}

function Layer({
  anim,
  children,
  opacity = 1,
}: {
  anim?: string;
  children: ReactNode;
  opacity?: number;
}) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={`absolute inset-0 h-full w-full ${anim ?? ""}`}
      style={{ opacity }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

function HoloRing({ size = 420, children, className = "", intensity = 1 }: Props) {
  const ticks = Array.from({ length: 60 }, (_, i) => i * 6);
  const longTicks = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <div
      className={`relative ${className}`}
      style={{
        width: size,
        height: size,
        filter: `drop-shadow(0 0 ${18 * intensity}px rgba(0,217,255,${0.35 * intensity}))`,
      }}
      aria-hidden
    >
      {/* outer tick ring — slow clockwise */}
      <Layer anim="animate-spin-slower" opacity={0.9}>
        <circle cx="200" cy="200" r="196" stroke="#00d9ff" strokeWidth="0.6" strokeOpacity="0.25" />
        {ticks.map((deg) => (
          <line
            key={deg}
            x1="200"
            y1="6"
            x2="200"
            y2={longTicks.includes(deg) ? 20 : 13}
            stroke="#00d9ff"
            strokeWidth={longTicks.includes(deg) ? 1.6 : 0.8}
            strokeOpacity={longTicks.includes(deg) ? 0.8 : 0.4}
            transform={`rotate(${deg} 200 200)`}
          />
        ))}
      </Layer>

      {/* dashed data ring — counter-clockwise */}
      <Layer anim="animate-spin-rev">
        <circle cx="200" cy="200" r="172" stroke="#00d9ff" strokeWidth="1.4" strokeOpacity="0.5" strokeDasharray="40 14 8 14" />
        <circle cx="200" cy="200" r="160" stroke="#3aa9ff" strokeWidth="0.6" strokeOpacity="0.3" strokeDasharray="2 6" />
        <circle cx="372" cy="200" r="3.5" fill="#ff8a00" fillOpacity="0.9" />
        <circle cx="200" cy="28" r="2.5" fill="#00d9ff" />
      </Layer>

      {/* arc segments — clockwise */}
      <Layer anim="animate-spin-slow">
        <path d="M 200 58 A 142 142 0 0 1 342 200" stroke="#00d9ff" strokeWidth="2.5" strokeOpacity="0.85" strokeLinecap="round" />
        <path d="M 200 342 A 142 142 0 0 1 58 200" stroke="#3aa9ff" strokeWidth="2.5" strokeOpacity="0.5" strokeLinecap="round" />
        <path d="M 100 78 A 158 158 0 0 0 42 178" stroke="#ff8a00" strokeWidth="1.4" strokeOpacity="0.55" strokeLinecap="round" />
        <circle cx="200" cy="58" r="4" fill="#00d9ff" />
      </Layer>

      {/* inner pulse rings */}
      <Layer>
        <circle cx="200" cy="200" r="120" stroke="#00d9ff" strokeWidth="0.8" strokeOpacity="0.35" className="animate-pulse-core" style={{ transformOrigin: "200px 200px" }} />
        <circle cx="200" cy="200" r="104" stroke="#ffffff" strokeWidth="0.4" strokeOpacity="0.14" />
        {longTicks.map((deg, i) => (
          <circle
            key={deg}
            cx={200 + 120 * Math.cos((deg * Math.PI) / 180)}
            cy={200 + 120 * Math.sin((deg * Math.PI) / 180)}
            r="1.8"
            fill="#00d9ff"
            className="animate-blink"
            style={{ animationDelay: `${i * 0.35}s` }}
          />
        ))}
      </Layer>

      {/* orbiting particles */}
      <div className="animate-spin-slow absolute inset-0">
        <span className="absolute left-1/2 top-[3.5%] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_8px_#00d9ff]" />
      </div>
      <div className="animate-spin-rev absolute inset-[9%]">
        <span className="absolute left-1/2 top-0 h-1 w-1 -translate-x-1/2 rounded-full bg-ember shadow-[0_0_6px_#ff8a00]" />
      </div>

      {/* center content */}
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

export default memo(HoloRing);
