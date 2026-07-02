"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/skills";
import SkillCell from "./SkillCell";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-cyan/10 bg-abyss py-24"
    >
      {/* floating particle field */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-cyan/60"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animation: `float ${5 + (i % 5)}s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyan/60">
            // gene expression
          </p>
          <h2 className="mt-3 text-4xl font-bold text-white/95 md:text-5xl">
            Skill <span className="text-holo">Genome</span>
          </h2>
          <p className="mt-4 text-white/60">
            Each cell encodes a capability. Hover to read its expression level.
          </p>
        </div>

        <div className="space-y-12">
          {skillGroups.map((group) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <h3 className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-white/50">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan/30" />
                {group.category}
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan/30" />
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {group.skills.map((skill, i) => (
                  <SkillCell
                    key={skill.name}
                    skill={skill}
                    accent={group.accent}
                    index={i}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
