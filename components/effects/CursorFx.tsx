"use client";

import { useEffect, useRef, useState } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  hue: number;
};

/**
 * Canvas-based cursor FX: a glowing energy trail that follows the pointer and
 * particle explosions on click. Desktop / fine-pointer only (skipped on touch
 * and for reduced-motion), so mobile stays clean and fast.
 */
export default function CursorFx() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Only mount the overlay canvas on fine-pointer (desktop) devices. On touch
  // devices we render nothing at all, so it can never sit over tappable UI.
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setEnabled(fine && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const trail: { x: number; y: number }[] = [];
    const particles: Particle[] = [];
    let mouse = { x: w / 2, y: h / 2 };

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    const onMove = (e: MouseEvent) => {
      mouse = { x: e.clientX, y: e.clientY };
      trail.push({ ...mouse });
      if (trail.length > 18) trail.shift();
    };
    const onClick = (e: MouseEvent) => {
      for (let i = 0; i < 22; i++) {
        const a = (Math.PI * 2 * i) / 22;
        const s = 2 + Math.random() * 4;
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          life: 1,
          hue: 180 + Math.random() * 100,
        });
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onClick);

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);

      // energy trail
      for (let i = 0; i < trail.length; i++) {
        const p = trail[i];
        const t = i / trail.length;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 6 * t + 1, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(190, 100%, 65%, ${t * 0.5})`;
        ctx.fill();
      }
      // leading glow
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = "hsla(190,100%,75%,0.9)";
      ctx.shadowColor = "#22d3ee";
      ctx.shadowBlur = 16;
      ctx.fill();
      ctx.shadowBlur = 0;

      // click particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.life -= 0.02;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5 * p.life + 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${p.life})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onClick);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[60]"
      aria-hidden
    />
  );
}
