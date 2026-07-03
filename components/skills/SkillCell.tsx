"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Skill } from "@/lib/skills";

const accentHex = {
  cyan: "#22d3ee",
  purple: "#a855f7",
  blue: "#3b82f6",
};

/**
 * A floating "DNA cell": a circular proficiency ring that fills on scroll,
 * lifts and brightens on hover, revealing the percentage.
 */
export default function SkillCell({
  skill,
  accent,
  index,
}: {
  skill: Skill;
  accent: "cyan" | "purple" | "blue";
  index: number;
}) {
  const color = accentHex[accent];
  const R = 30;
  const C = 2 * Math.PI * R;
  const offset = C * (1 - skill.level / 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
      whileHover={{ y: -8, scale: 1.06 }}
      className="group glass glow-border relative flex flex-col items-center gap-3 rounded-2xl p-5"
      style={{ animation: `float 6s ease-in-out ${index * 0.3}s infinite` }}
    >
      <div className="relative h-20 w-20">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 72 72">
          <circle
            cx="36"
            cy="36"
            r={R}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="5"
          />
          <motion.circle
            cx="36"
            cy="36"
            r={R}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={C}
            initial={{ strokeDashoffset: C }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
            style={{ filter: `drop-shadow(0 0 5px ${color})` }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-mono text-sm font-bold opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ color }}
          >
            {skill.level}%
          </span>
          <Image
            src={`/skills/${skill.icon}.svg`}
            alt=""
            width={36}
            height={36}
            aria-hidden
            className="absolute h-9 w-9 object-contain opacity-90 transition-opacity duration-300 group-hover:opacity-0"
            style={{ filter: `drop-shadow(0 0 6px ${color}55)` }}
          />
        </div>
      </div>
      <span className="text-center text-xs font-medium text-white/80">
        {skill.name}
      </span>
    </motion.div>
  );
}
