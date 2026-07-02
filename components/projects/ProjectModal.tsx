"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import type { Project } from "@/lib/projects";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-void/85 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ type: "spring", stiffness: 210, damping: 24 }}
            className="glass glow-border relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-8"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-cyan/50 hover:text-cyan-glow"
            >
              ✕
            </button>

            {/* media placeholder / screenshot */}
            <div className="relative mb-5 flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-cyan/10 via-void to-neon-purple/10">
              {project.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-white/30">
                  screenshot / demo
                </span>
              )}
              <div className="holo-grid absolute inset-0 opacity-40" />
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-cyan/60">
              {project.tagline}
            </p>
            <h3 className="mt-1 text-3xl font-bold text-holo">
              {project.title}
            </h3>
            <p className="mt-3 text-white/75">{project.description}</p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-neon-purple">
                  Challenges
                </h4>
                <p className="mt-1 text-sm text-white/70">
                  {project.challenges}
                </p>
              </div>
              <div>
                <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan/80">
                  Results
                </h4>
                <p className="mt-1 text-sm text-white/70">{project.results}</p>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                Tech Stack
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-cyan/20 bg-cyan/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-glow"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="glow-border rounded-full border border-white/15 px-5 py-2 text-xs font-medium uppercase tracking-widest text-white/80 transition hover:text-cyan-glow"
                >
                  GitHub
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="glow-border rounded-full border border-cyan/40 px-5 py-2 text-xs font-medium uppercase tracking-widest text-cyan-glow shadow-neon transition"
                >
                  Live Demo
                </a>
              )}
              {project.video && (
                <a
                  href={project.video}
                  target="_blank"
                  rel="noreferrer"
                  className="glow-border rounded-full border border-neon-purple/40 px-5 py-2 text-xs font-medium uppercase tracking-widest text-neon-purple transition"
                >
                  Video Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
