"use client";

import { motion } from "framer-motion";
import { experiences, certifications } from "@/lib/experience";

const accentHex = {
  cyan: "#22d3ee",
  purple: "#a855f7",
  blue: "#3b82f6",
};

const kindLabel = {
  work: "career mutation",
  education: "knowledge splice",
  cert: "trait unlocked",
};

/**
 * Vertical DNA career pathway. A glowing central strand runs top-to-bottom;
 * each role is a "mutation node" with a card that reveals on scroll.
 */
export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-cyan/10 bg-abyss py-24"
    >
      <div className="relative mx-auto max-w-4xl px-6">
        <div className="mb-16 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyan/60">
            // career sequence
          </p>
          <h2 className="mt-3 text-4xl font-bold text-white/95 md:text-5xl">
            Experience <span className="text-holo">Pathway</span>
          </h2>
          <p className="mt-4 text-white/60">
            Each mutation node marks an evolution in the strand.
          </p>
        </div>

        <div className="relative">
          {/* central glowing strand */}
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan via-neon-purple to-neon-blue md:left-1/2 md:-translate-x-1/2">
            <div className="absolute inset-0 blur-[3px] bg-inherit" />
          </div>

          <div className="space-y-12">
            {experiences.map((exp, i) => {
              const color = accentHex[exp.accent];
              const leftSide = i % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative pl-12 md:w-1/2 md:pl-0 ${
                    leftSide
                      ? "md:pr-12 md:text-right"
                      : "md:ml-auto md:pl-12"
                  }`}
                >
                  {/* mutation node */}
                  <span
                    className="absolute left-4 top-2 h-4 w-4 -translate-x-1/2 rounded-full md:left-auto"
                    style={{
                      background: color,
                      boxShadow: `0 0 12px ${color}, 0 0 28px ${color}`,
                      ...(leftSide
                        ? { right: -8 }
                        : { left: -8 }),
                    }}
                  >
                    <span
                      className="absolute inset-0 animate-ping rounded-full opacity-40"
                      style={{ background: color }}
                    />
                  </span>

                  <div className="glass glow-border rounded-2xl p-5">
                    <p
                      className="font-mono text-[10px] uppercase tracking-[0.3em]"
                      style={{ color }}
                    >
                      {kindLabel[exp.kind]} · {exp.period}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-white/95">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-cyan/80">{exp.org}</p>
                    <p className="text-xs text-white/40">{exp.location}</p>

                    <ul
                      className={`mt-3 space-y-2 ${
                        leftSide ? "md:text-right" : ""
                      }`}
                    >
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="text-sm text-white/70">
                          {h}
                        </li>
                      ))}
                    </ul>

                    {exp.tech && (
                      <div
                        className={`mt-3 flex flex-wrap gap-2 ${
                          leftSide ? "md:justify-end" : ""
                        }`}
                      >
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/60"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="mb-4 text-center font-mono text-xs uppercase tracking-[0.3em] text-white/50">
            Certifications & Training
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {certifications.map((c) => (
              <span
                key={c}
                className="glass rounded-full px-4 py-2 text-xs text-white/70"
              >
                {c}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
