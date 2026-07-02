"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/lib/profile";

/**
 * Holographic resume. Clicking Download plays a fold-into-data-cube animation,
 * then triggers the real PDF download.
 */
export default function ResumeSection() {
  const [folding, setFolding] = useState(false);

  const handleDownload = () => {
    if (folding) return;
    setFolding(true);
    // let the fold animation play, then trigger the actual download
    setTimeout(() => {
      const a = document.createElement("a");
      a.href = profile.resumeUrl;
      a.download = "Rohan_Borse_Resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }, 1300);
    setTimeout(() => setFolding(false), 2200);
  };

  return (
    <section
      id="resume"
      className="relative overflow-hidden border-t border-cyan/10 bg-void py-24"
    >
      <div className="holo-grid pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyan/60">
          // data extraction
        </p>
        <h2 className="mt-3 text-4xl font-bold text-white/95 md:text-5xl">
          The <span className="text-holo">Blueprint</span>
        </h2>
        <p className="mt-4 text-white/60">
          The full genome, encoded. Extract it as a data cube.
        </p>

        <div className="relative mx-auto mt-12 flex h-[420px] items-center justify-center [perspective:1200px]">
          <AnimatePresence mode="wait">
            {!folding ? (
              <motion.div
                key="doc"
                initial={{ opacity: 0, rotateX: 12, y: 20 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{
                  opacity: 0,
                  scale: 0.2,
                  rotateY: 180,
                  rotateX: 90,
                  filter: "blur(4px)",
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="glass glow-border relative h-full w-[300px] overflow-hidden rounded-xl p-6 text-left [transform-style:preserve-3d]"
              >
                {/* scan sweep */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <div className="absolute inset-x-0 h-20 animate-scan-line bg-gradient-to-b from-transparent via-cyan/15 to-transparent" />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-cyan/70">
                  resume // {profile.name}
                </div>
                <div className="mt-4 space-y-2">
                  <div className="h-3 w-3/4 rounded bg-white/15" />
                  <div className="h-2 w-1/2 rounded bg-cyan/30" />
                </div>
                <div className="mt-5 space-y-2">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-2 rounded bg-white/10"
                      style={{ width: `${60 + ((i * 13) % 38)}%` }}
                    />
                  ))}
                </div>
                <div className="mt-5 flex gap-2">
                  {["AI", "CV", "ML"].map((t) => (
                    <span
                      key={t}
                      className="rounded border border-cyan/20 px-2 py-0.5 font-mono text-[9px] text-cyan-glow"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="cube"
                initial={{ opacity: 0, scale: 0.2, rotateX: 90 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotateX: 360,
                  rotateY: 360,
                }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
                className="relative h-32 w-32 [transform-style:preserve-3d]"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(34,211,238,0.35), rgba(168,85,247,0.35))",
                  boxShadow:
                    "0 0 40px rgba(34,211,238,0.7), 0 0 80px rgba(168,85,247,0.5)",
                  border: "1px solid rgba(103,232,249,0.6)",
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] uppercase tracking-widest text-white">
                  extracting…
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button
          onClick={handleDownload}
          disabled={folding}
          className="glow-border mt-8 inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-white/[0.02] px-8 py-3 text-sm font-medium uppercase tracking-widest text-cyan-glow shadow-neon transition hover:bg-white/[0.06] disabled:opacity-60"
        >
          {folding ? "Compiling data cube…" : "⬇ Download Resume"}
        </button>
      </div>
    </section>
  );
}
