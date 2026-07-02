"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import type { Milestone } from "@/lib/timeline";

const accentMap = {
  cyan: { text: "text-cyan-glow", ring: "border-cyan/40", glow: "shadow-neon" },
  purple: {
    text: "text-neon-purple",
    ring: "border-neon-purple/40",
    glow: "shadow-neon-strong",
  },
  blue: { text: "text-neon-blue", ring: "border-neon-blue/40", glow: "shadow-neon" },
};

export default function HoloPanel({
  milestone,
  onClose,
}: {
  milestone: Milestone | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {milestone && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* backdrop */}
          <motion.div
            className="absolute inset-0 bg-void/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* panel */}
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.9, rotateX: -12, y: 30 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotateX: 12, y: 30 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            className={`glass glow-border relative z-10 w-full max-w-lg overflow-hidden rounded-2xl p-8 ${accentMap[milestone.accent].glow}`}
          >
            {/* scan line */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
              <div className="absolute inset-x-0 h-24 animate-scan-line bg-gradient-to-b from-transparent via-cyan/10 to-transparent" />
            </div>

            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-cyan/50 hover:text-cyan-glow"
            >
              ✕
            </button>

            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-cyan/60">
              node // {milestone.phase} · {milestone.year}
            </p>
            <h3
              className={`mt-2 text-3xl font-bold ${accentMap[milestone.accent].text}`}
            >
              {milestone.title}
            </h3>
            <p className="mt-3 text-white/70">{milestone.summary}</p>

            <div className="mt-6 space-y-3">
              {milestone.details.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan shadow-neon" />
                  <span className="text-sm text-white/80">{d}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
