"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import TypingText from "./TypingText";
import HoloButton from "@/components/ui/HoloButton";
import { profile } from "@/lib/profile";
import CssDnaFallback from "@/components/three/CssDnaFallback";

// Three.js stage is client-only; skip SSR to avoid WebGL on the server.
// While the (large) 3D chunk loads — e.g. over a slow off-network link —
// show the lightweight CSS helix so the hero is never blank.
const DnaScene = dynamic(() => import("@/components/three/DnaScene"), {
  ssr: false,
  loading: () => <CssDnaFallback />,
});

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden"
      id="hero"
    >
      {/* WebGL DNA */}
      <DnaScene />

      {/* Holographic grid floor + vignette overlays */}
      <div className="holo-grid pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#02040a_95%)]" />
      {/* central scrim: darkens behind the text so it stays legible over the DNA */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_42%_at_center,rgba(2,4,10,0.78),rgba(2,4,10,0.35)_55%,transparent_78%)]" />

      {/* Overlay content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-cyan/70"
        >
          // sequencing genome — subject: {profile.name}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="max-w-4xl text-4xl font-bold leading-tight [text-shadow:0_2px_24px_rgba(2,4,10,0.95)] sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <span className="block text-white/95">{profile.name}</span>
          <span className="mt-2 block text-2xl sm:text-3xl md:text-4xl">
            <TypingText phrases={profile.heroPhrases} />
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.9 }}
          className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <HoloButton href="#projects" variant="cyan">
            View Portfolio
          </HoloButton>
          <HoloButton href={profile.resumeUrl} variant="purple">
            Download Resume
          </HoloButton>
          <HoloButton href="#contact" variant="ghost">
            Contact Me
          </HoloButton>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan/50"
      >
        <div className="flex flex-col items-center gap-2">
          scroll to evolve
          <span className="h-8 w-[1px] animate-pulse-glow bg-gradient-to-b from-cyan to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
