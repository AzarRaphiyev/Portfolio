import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiLinkedin, FiGithub, FiInstagram, FiMapPin, FiSend } from "react-icons/fi";
import SectionShell from "../SectionShell";
import { profile, socials } from "../../data/portfolio";
import { sfx } from "../../lib/sound";

const CHANNELS = [
  { label: "EMAIL", value: profile.email, href: `mailto:${profile.email}`, icon: <FiMail size={15} /> },
  { label: "LINKEDIN", value: "azer-rafiyev", href: socials.linkedin, icon: <FiLinkedin size={15} /> },
  { label: "GITHUB", value: "AzarRaphiyev", href: socials.github, icon: <FiGithub size={15} /> },
  { label: "INSTAGRAM", value: "@therafiyev", href: socials.instagram, icon: <FiInstagram size={15} /> },
  { label: "LOCATION", value: profile.location, href: null, icon: <FiMapPin size={15} /> },
];

const inputCls =
  "font-body w-full rounded-md border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all duration-300 focus:border-cyan/60 focus:bg-cyan/[0.04] focus:shadow-[0_0_18px_rgba(0,217,255,0.15)]";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState<"idle" | "charging" | "sent">("idle");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (state !== "idle") return;
    setState("charging");
    sfx.send();
    setTimeout(() => {
      const subject = encodeURIComponent(`Transmission from ${form.name || "portfolio visitor"}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setState("sent");
      setTimeout(() => setState("idle"), 3500);
    }, 1200);
  };

  return (
    <SectionShell id="contact" index={6} title="CONTACT" code="COMM_LINK">
      <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[1fr_1.2fr]">
        {/* channels */}
        <div>
          <div className="hud-label mb-5 text-[10px] text-cyan/50">OPEN CHANNELS</div>
          <div className="space-y-3">
            {CHANNELS.map((c, i) => {
              const inner = (
                <>
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-cyan/25 bg-cyan/[0.06] text-cyan transition-all duration-300 group-hover:shadow-[0_0_14px_rgba(0,217,255,0.4)]">
                    {c.icon}
                  </span>
                  <span>
                    <span className="hud-label block text-[8px] text-white/35">{c.label}</span>
                    <span className="font-body text-[13.5px] font-medium text-white/85">{c.value}</span>
                  </span>
                </>
              );
              return (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="group flex items-center gap-4 rounded-md border border-white/8 bg-white/[0.03] px-4 py-3 transition-all duration-300 hover:border-cyan/35 hover:bg-cyan/[0.04]"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-4 rounded-md border border-white/8 bg-white/[0.03] px-4 py-3">{inner}</div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* transmission form */}
        <motion.form
          onSubmit={send}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass relative rounded-xl p-6 ring-glow"
        >
          <div className="hud-label mb-5 flex items-center justify-between text-[10px]">
            <span className="text-cyan/60">COMPOSE TRANSMISSION</span>
            <span className="flex items-center gap-1.5 text-mint">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint" /> LINK READY
            </span>
          </div>
          <div className="space-y-4">
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="OPERATOR NAME"
              className={inputCls}
              aria-label="Your name"
            />
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="RETURN FREQUENCY (EMAIL)"
              className={inputCls}
              aria-label="Your email"
            />
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="MESSAGE PAYLOAD"
              className={`${inputCls} resize-none`}
              aria-label="Your message"
            />
          </div>

          <button
            type="submit"
            disabled={state !== "idle"}
            className="hud-label group relative mt-5 w-full overflow-hidden rounded-md border border-cyan/50 bg-cyan/10 py-3.5 text-[11px] text-cyan transition-all duration-300 hover:bg-cyan/20 hover:shadow-[0_0_30px_rgba(0,217,255,0.35)] disabled:cursor-wait"
          >
            {/* power-up charge bar */}
            {state === "charging" && (
              <motion.span
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.15, ease: "easeIn" }}
                className="absolute inset-y-0 left-0 bg-cyan/25"
              />
            )}
            <span className="relative flex items-center justify-center gap-2">
              <FiSend size={13} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              {state === "idle" && "INITIATE TRANSMISSION"}
              {state === "charging" && "CHARGING RELAY..."}
              {state === "sent" && <span className="text-mint">✓ TRANSMISSION LAUNCHED</span>}
            </span>
          </button>
        </motion.form>
      </div>
    </SectionShell>
  );
}
