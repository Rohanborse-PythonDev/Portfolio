"use client";

import { useState } from "react";
import { projects, type Project } from "@/lib/projects";
import ProjectCapsule from "./ProjectCapsule";
import ProjectModal from "./ProjectModal";

export default function ProjectsSection() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-cyan/10 bg-void py-24"
    >
      <div className="holo-grid pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyan/60">
            // specimen archive
          </p>
          <h2 className="mt-3 text-4xl font-bold text-white/95 md:text-5xl">
            Project <span className="text-holo">Laboratory</span>
          </h2>
          <p className="mt-4 text-white/60">
            Each capsule holds a live specimen. Tilt it, then analyze.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCapsule
              key={p.id}
              project={p}
              index={i}
              onOpen={() => setActive(p)}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
