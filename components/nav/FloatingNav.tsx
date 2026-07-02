"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { id: "hero", label: "Home" },
  { id: "timeline", label: "Timeline" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export default function FloatingNav() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto flex max-w-fit items-center gap-1 px-2">
        <div
          className={`flex items-center gap-1 rounded-full px-2 py-1.5 ${
            scrolled ? "glass glow-border" : ""
          }`}
        >
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`hidden rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition sm:block ${
                active === l.id
                  ? "bg-cyan/15 text-cyan-glow"
                  : "text-white/50 hover:text-white/90"
              }`}
            >
              {l.label}
            </a>
          ))}
          {/* mobile: compact brand */}
          <span className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-cyan-glow sm:hidden">
            R. Borse // AI
          </span>
        </div>
      </div>
    </motion.nav>
  );
}
