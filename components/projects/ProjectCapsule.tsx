"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Project } from "@/lib/projects";

const accentHex = {
  cyan: "#22d3ee",
  purple: "#a855f7",
  blue: "#3b82f6",
};

/**
 * Glass "specimen capsule" with pointer-driven 3D tilt, glowing border,
 * a holographic sheen that tracks the cursor, and live tech tags.
 */
export default function ProjectCapsule({
  project,
  onOpen,
  index,
}: {
  project: Project;
  onOpen: () => void;
  index: number;
}) {
  const color = accentHex[project.accent];

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [8, -8]), {
    stiffness: 150,
    damping: 15,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-10, 10]), {
    stiffness: 150,
    damping: 15,
  });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mx.set(px / rect.width);
    my.set(py / rect.height);
    e.currentTarget.style.setProperty("--x", `${px}px`);
    e.currentTarget.style.setProperty("--y", `${py}px`);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <motion.button
        onMouseMove={handleMove}
        onMouseLeave={reset}
        onClick={onOpen}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group glass glow-border relative block h-full w-full overflow-hidden rounded-2xl p-6 text-left"
      >
        {/* holographic sheen */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(400px circle at var(--x,50%) var(--y,50%), ${color}22, transparent 60%)`,
          }}
        />
        {/* top glow bar */}
        <div
          className="absolute inset-x-0 top-0 h-[2px]"
          style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
        />

        <div style={{ transform: "translateZ(40px)" }}>
          <p
            className="font-mono text-[10px] uppercase tracking-[0.3em]"
            style={{ color }}
          >
            specimen // {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-2 text-xl font-bold text-white/95">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-white/50">{project.tagline}</p>
          <p className="mt-3 line-clamp-3 text-sm text-white/70">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/60"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-white/40">
                +{project.tech.length - 4}
              </span>
            )}
          </div>

          <span
            className="mt-4 inline-block font-mono text-[10px] uppercase tracking-widest"
            style={{ color }}
          >
            analyze specimen →
          </span>
        </div>
      </motion.button>
    </motion.div>
  );
}
