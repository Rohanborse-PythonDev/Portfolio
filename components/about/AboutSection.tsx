"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/profile";
import StatCounter from "./StatCounter";

/**
 * "About Me" as an AI biometric scanner:
 *  - targeting brackets + reticle around a holographic silhouette
 *  - sweeping scan line + biometric status readout
 *  - animated stat counters that tick up on scroll
 */
export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-cyan/10 bg-void py-24"
    >
      {/* ambient grid */}
      <div className="holo-grid pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        {/* Scanner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto aspect-[3/4] w-full max-w-sm"
        >
          <div className="glass glow-border relative h-full w-full overflow-hidden rounded-2xl">
            {/* silhouette (swap for real photo later) */}
            <svg
              viewBox="0 0 200 260"
              className="absolute inset-0 h-full w-full opacity-80"
              aria-hidden
            >
              <defs>
                <linearGradient id="sil" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.25" />
                </linearGradient>
              </defs>
              <path
                fill="url(#sil)"
                d="M100 40a34 34 0 1 1 0 68 34 34 0 0 1 0-68zm0 78c40 0 70 22 70 60v82H30v-82c0-38 30-60 70-60z"
              />
            </svg>

            {/* scan line */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute inset-x-0 h-20 animate-scan-line bg-gradient-to-b from-transparent via-cyan/25 to-transparent" />
            </div>

            {/* corner targeting brackets */}
            {[
              "left-3 top-3 border-l-2 border-t-2",
              "right-3 top-3 border-r-2 border-t-2",
              "left-3 bottom-3 border-l-2 border-b-2",
              "right-3 bottom-3 border-r-2 border-b-2",
            ].map((pos, i) => (
              <span
                key={i}
                className={`absolute h-6 w-6 border-cyan/70 ${pos}`}
              />
            ))}

            {/* reticle */}
            <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 animate-pulse-glow rounded-full border border-cyan/30" />

            {/* biometric readout */}
            <div className="absolute inset-x-3 bottom-3 rounded-lg bg-void/60 p-3 font-mono text-[9px] uppercase tracking-widest text-cyan/80 backdrop-blur">
              <div className="flex justify-between">
                <span>biometric scan</span>
                <span className="text-cyan-glow">● live</span>
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 2.2, ease: "easeInOut" }}
                  className="h-full bg-gradient-to-r from-cyan to-neon-purple"
                />
              </div>
              <div className="mt-2 flex justify-between text-white/50">
                <span>id: {profile.name.toLowerCase().replace(/\s/g, "_")}</span>
                <span>verified</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Copy + stats */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs uppercase tracking-[0.4em] text-cyan/60"
          >
            // subject profile
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-4xl font-bold text-white/95 md:text-5xl"
          >
            About <span className="text-holo">{profile.name.split(" ")[0]}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-xl leading-relaxed text-white/70"
          >
            {profile.about}
          </motion.p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {profile.stats.map((s) => (
              <StatCounter
                key={s.label}
                label={s.label}
                value={s.value}
                suffix={s.suffix}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
