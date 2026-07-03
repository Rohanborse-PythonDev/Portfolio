"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/lib/profile";

const channels = [
  { label: "Email", value: profile.contact.email, href: `mailto:${profile.contact.email}` },
  { label: "LinkedIn", value: "rohan-borse", href: profile.contact.linkedin },
  { label: "GitHub", value: "view profile", href: profile.contact.github },
  { label: "Phone", value: profile.contact.phone, href: `tel:${profile.contact.phone.replace(/\s/g, "")}` },
  { label: "Location", value: profile.contact.location, href: undefined },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [pulsing, setPulsing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pulsing) return;
    setPulsing(true);
    setTimeout(() => {
      const subject = encodeURIComponent(`Portfolio contact from ${form.name || "visitor"}`);
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`
      );
      window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
    }, 1100);
    setTimeout(() => setPulsing(false), 1800);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-cyan/10 bg-abyss py-24"
    >
      <div className="holo-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="mb-14 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyan/60">
            // open comms channel
          </p>
          <h2 className="mt-3 text-4xl font-bold text-white/95 md:text-5xl">
            Establish <span className="text-holo">Contact</span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* channels */}
          <div className="space-y-3">
            {channels.map((c, i) => {
              const inner = (
                <>
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan/60">
                    {c.label}
                  </span>
                  <span className="text-sm text-white/85">{c.value}</span>
                </>
              );
              return (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="glass glow-border flex items-center justify-between rounded-xl px-5 py-4 transition hover:shadow-neon"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="glass glow-border flex items-center justify-between rounded-xl px-5 py-4">
                      {inner}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* console form */}
          <form
            onSubmit={handleSubmit}
            data-lenis-prevent
            className="glass glow-border relative overflow-hidden rounded-2xl p-6"
          >
            <div className="relative z-10 mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan/60">
              transmission console
            </div>
            <div className="relative z-10 space-y-4">
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full rounded-lg border border-white/10 bg-void/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan/50"
              />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Your email"
                className="w-full rounded-lg border border-white/10 bg-void/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan/50"
              />
              <textarea
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Your message"
                rows={4}
                className="w-full resize-none rounded-lg border border-white/10 bg-void/60 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan/50"
              />
            </div>

            <button
              type="submit"
              disabled={pulsing}
              className="glow-border relative z-10 mt-5 w-full overflow-hidden rounded-full border border-cyan/40 bg-white/[0.02] py-3 text-sm font-medium uppercase tracking-widest text-cyan-glow shadow-neon transition hover:bg-white/[0.06]"
            >
              {pulsing ? "Transmitting…" : "⚡ Send Transmission"}
              {/* energy pulse */}
              <AnimatePresence>
                {pulsing && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0.8 }}
                    animate={{ scale: 8, opacity: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="pointer-events-none absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan"
                  />
                )}
              </AnimatePresence>
            </button>
          </form>
        </div>

        <p className="mt-14 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">
          {profile.name} · {profile.role} · {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}
