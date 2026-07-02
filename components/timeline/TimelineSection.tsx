"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { milestones, type Milestone } from "@/lib/timeline";
import HoloPanel from "./HoloPanel";

const accentHex = {
  cyan: "#22d3ee",
  purple: "#a855f7",
  blue: "#3b82f6",
};

/**
 * Vertical DNA-helix timeline. Two phase-shifted sine strands drawn in SVG,
 * with milestone nodes at each crossing. Cards alternate sides and reveal on
 * scroll; clicking a node opens the holographic info panel.
 */
export default function TimelineSection() {
  const [active, setActive] = useState<Milestone | null>(null);

  const rowH = 220; // vertical spacing per node
  const amp = 70; // helix amplitude
  const cx = 100; // horizontal center of the spine
  const count = milestones.length;
  const height = rowH * count;

  // Precompute strand paths + node coordinates.
  const { pathA, pathB, rungs, nodes } = useMemo(() => {
    const step = 6;
    let a = "";
    let b = "";
    const rungList: { x1: number; y1: number; x2: number; y2: number }[] = [];
    const nodeList: { x: number; y: number }[] = [];

    for (let y = 0; y <= height; y += step) {
      const t = (y / rowH) * Math.PI;
      const xa = cx + Math.sin(t) * amp;
      const xb = cx - Math.sin(t) * amp;
      a += `${y === 0 ? "M" : "L"}${xa.toFixed(1)} ${y} `;
      b += `${y === 0 ? "M" : "L"}${xb.toFixed(1)} ${y} `;
      if (y % 44 === 0) {
        rungList.push({ x1: xa, y1: y, x2: xb, y2: y });
      }
    }
    for (let i = 0; i < count; i++) {
      const y = rowH * i + rowH / 2;
      const t = (y / rowH) * Math.PI;
      nodeList.push({ x: cx + Math.sin(t) * amp, y });
    }
    return { pathA: a, pathB: b, rungs: rungList, nodes: nodeList };
  }, [height, count]);

  return (
    <section
      id="timeline"
      className="relative overflow-hidden border-t border-cyan/10 bg-abyss py-24"
    >
      <div className="mx-auto mb-16 max-w-3xl px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyan/60">
          // genome timeline
        </p>
        <h2 className="mt-3 text-4xl font-bold text-white/95 md:text-5xl">
          The <span className="text-holo">Evolution</span> Sequence
        </h2>
        <p className="mt-4 text-white/60">
          Scroll the helix. Each base pair is a milestone — tap a node to
          decode it.
        </p>
      </div>

      {/* Mobile: stacked node list */}
      <div className="mx-auto max-w-md space-y-4 px-6 md:hidden">
        {milestones.map((m, i) => (
          <motion.button
            key={m.id}
            onClick={() => setActive(m)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass glow-border flex w-full items-center gap-4 rounded-xl p-4 text-left"
          >
            <span
              className="h-4 w-4 flex-shrink-0 rounded-full"
              style={{
                background: accentHex[m.accent],
                boxShadow: `0 0 10px ${accentHex[m.accent]}`,
              }}
            />
            <span className="flex-1">
              <span
                className="block font-mono text-[10px] uppercase tracking-[0.3em]"
                style={{ color: accentHex[m.accent] }}
              >
                {m.phase} · {m.year}
              </span>
              <span className="block text-base font-bold text-white/95">
                {m.title}
              </span>
              <span className="block text-sm text-white/60">{m.summary}</span>
            </span>
            <span className="font-mono text-cyan/70">→</span>
          </motion.button>
        ))}
      </div>

      {/* Tablet / desktop: 3D-style helix */}
      <div
        className="relative mx-auto hidden md:block"
        style={{ maxWidth: 900, height }}
      >
        {/* Helix spine */}
        <svg
          className="absolute left-1/2 top-0 -translate-x-1/2"
          width="200"
          height={height}
          viewBox={`0 0 200 ${height}`}
          fill="none"
          aria-hidden
        >
          <defs>
            <linearGradient id="strandA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            <linearGradient id="strandB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          {rungs.map((r, i) => (
            <line
              key={i}
              x1={r.x1}
              y1={r.y1}
              x2={r.x2}
              y2={r.y2}
              stroke="#3b82f6"
              strokeWidth="1.5"
              strokeOpacity="0.35"
            />
          ))}
          <motion.path
            d={pathA}
            stroke="url(#strandA)"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
            style={{ filter: "drop-shadow(0 0 6px #22d3ee)" }}
          />
          <motion.path
            d={pathB}
            stroke="url(#strandB)"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
            style={{ filter: "drop-shadow(0 0 6px #a855f7)" }}
          />
        </svg>

        {/* Nodes + cards */}
        {milestones.map((m, i) => {
          const node = nodes[i];
          const leftSide = node.x < cx;
          // The helix SVG is 200px wide and centered in the container, so a
          // node's horizontal offset from center is (node.x - 100) px.
          const nodeOffsetPx = node.x - 100;
          return (
            <div key={m.id}>
              {/* glowing node button — anchored onto the helix strand */}
              <button
                onClick={() => setActive(m)}
                aria-label={`Open ${m.title}`}
                className="group absolute left-1/2 z-20"
                style={{
                  top: node.y,
                  transform: `translate(calc(-50% + ${nodeOffsetPx}px), -50%)`,
                }}
              >
                <span
                  className="block h-5 w-5 rounded-full transition-transform duration-300 group-hover:scale-150"
                  style={{
                    background: accentHex[m.accent],
                    boxShadow: `0 0 12px ${accentHex[m.accent]}, 0 0 28px ${accentHex[m.accent]}`,
                  }}
                />
                <span
                  className="absolute inset-0 animate-ping rounded-full opacity-40"
                  style={{ background: accentHex[m.accent] }}
                />
              </button>

              {/* card — vertically centered on its node, offset clear of the helix */}
              <div
                className="absolute z-10"
                style={{
                  top: node.y,
                  transform: "translateY(-50%)",
                  ...(leftSide
                    ? { right: "calc(50% + 110px)", left: 24 }
                    : { left: "calc(50% + 110px)", right: 24 }),
                }}
              >
                <motion.button
                  onClick={() => setActive(m)}
                  initial={{ opacity: 0, x: leftSide ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6 }}
                  className={`glass glow-border w-full max-w-[320px] rounded-xl p-5 transition-shadow hover:shadow-neon-strong ${
                    leftSide ? "ml-auto text-right" : "text-left"
                  }`}
                >
                  <p
                    className="font-mono text-[10px] uppercase tracking-[0.3em]"
                    style={{ color: accentHex[m.accent] }}
                  >
                    {m.phase} · {m.year}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white/95">
                    {m.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/60">{m.summary}</p>
                  <span className="mt-2 inline-block font-mono text-[10px] uppercase tracking-widest text-cyan/70">
                    decode →
                  </span>
                </motion.button>
              </div>
            </div>
          );
        })}
      </div>

      <HoloPanel milestone={active} onClose={() => setActive(null)} />
    </section>
  );
}
