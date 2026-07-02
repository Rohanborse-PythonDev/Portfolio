"use client";

import { useCountUp } from "@/lib/useCountUp";

export default function StatCounter({
  label,
  value,
  suffix = "",
}: {
  label: string;
  value: number;
  suffix?: string;
}) {
  const [display, ref] = useCountUp(value);

  return (
    <div
      ref={ref}
      className="glass glow-border rounded-xl px-4 py-5 text-center"
    >
      <div className="font-mono text-3xl font-bold text-holo md:text-4xl">
        {display.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-white/50">
        {label}
      </div>
    </div>
  );
}
