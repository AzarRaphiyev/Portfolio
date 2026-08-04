import { useEffect, useRef } from "react";

/**
 * Glowing dual-layer cursor: instant inner dot + lagging outer ring.
 * Pure rAF + refs (no re-renders). Click spawns an energy burst.
 * Only active on precise pointers.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("os-cursor");

    let x = innerWidth / 2, y = innerHeight / 2;
    let rx = x, ry = y;
    let hovering = false;
    let raf = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement | null;
      hovering = !!t?.closest("a, button, [role='button'], input, textarea, select, [data-hover]");
    };

    const burst = (e: PointerEvent) => {
      const b = document.createElement("div");
      b.className = "pointer-events-none fixed z-[9999] rounded-full border border-cyan";
      b.style.cssText += `left:${e.clientX}px;top:${e.clientY}px;width:8px;height:8px;transform:translate(-50%,-50%);box-shadow:0 0 20px rgba(0,217,255,.8);transition:all .45s cubic-bezier(.16,1,.3,1);opacity:1;`;
      document.body.appendChild(b);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          b.style.width = "64px";
          b.style.height = "64px";
          b.style.opacity = "0";
        })
      );
      setTimeout(() => b.remove(), 500);
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px) translate(-50%,-50%)`;
      if (ring.current) {
        const s = hovering ? 1.7 : 1;
        ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%) scale(${s})`;
        ring.current.style.borderColor = hovering ? "rgba(0,217,255,.9)" : "rgba(0,217,255,.45)";
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", burst);
    raf = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove("os-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", burst);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9998] hidden [@media(pointer:fine)]:block" aria-hidden>
      <div
        ref={ring}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border transition-[border-color] duration-200"
        style={{ borderColor: "rgba(0,217,255,.45)", boxShadow: "0 0 14px rgba(0,217,255,.2)" }}
      />
      <div
        ref={dot}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-cyan"
        style={{ boxShadow: "0 0 10px #00d9ff, 0 0 24px rgba(0,217,255,.6)" }}
      />
    </div>
  );
}
