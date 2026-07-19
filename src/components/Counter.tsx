import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import gsap from "gsap";

/** Number that counts up when it scrolls into view. */
export default function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: to,
      duration: 1.8,
      ease: "power3.out",
      onUpdate: () => {
        if (ref.current) ref.current.textContent = `${Math.round(obj.v)}${suffix}`;
      },
    });
    return () => {
      tween.kill();
    };
  }, [inView, to, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}
