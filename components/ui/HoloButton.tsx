"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * Magnetic holographic button. Follows the cursor slightly, has a
 * sweeping light bar and neon border. Variants tune the accent color.
 */
export default function HoloButton({
  children,
  href,
  onClick,
  variant = "cyan",
  className,
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "cyan" | "purple" | "ghost";
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: x * 0.25, y: y * 0.35 });
  };

  const accents = {
    cyan: "shadow-neon border-cyan/40 text-cyan-glow",
    purple: "border-neon-purple/40 text-neon-purple",
    ghost: "border-white/15 text-white/80",
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 220, damping: 14 }}
      className={cn(
        "group glow-border relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border px-7 py-3 text-sm font-medium uppercase tracking-widest backdrop-blur-md transition-colors",
        "bg-white/[0.02] hover:bg-white/[0.06]",
        accents[variant],
        className
      )}
    >
      <span className="relative z-10">{children}</span>
      {/* sweeping light bar */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </motion.a>
  );
}
