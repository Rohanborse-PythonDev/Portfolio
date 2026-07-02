"use client";

/**
 * Pure CSS/SVG double-helix. Shown when WebGL is unavailable or while the 3D
 * scene loads (e.g. slow/off-network connections), so the hero is never blank.
 */
export default function CssDnaFallback() {
  const rows = 22;
  const amp = 90;
  const cx = 120;
  const spacing = 34;
  const height = rows * spacing;

  const dots: { x: number; y: number; strand: 0 | 1; s: number }[] = [];
  for (let i = 0; i < rows; i++) {
    const t = (i / rows) * Math.PI * 3;
    const y = i * spacing;
    const x0 = cx + Math.sin(t) * amp;
    const x1 = cx - Math.sin(t) * amp;
    // depth cue via size
    const s = 4 + (Math.cos(t) + 1) * 3;
    dots.push({ x: x0, y, strand: 0, s });
    dots.push({ x: x1, y, strand: 1, s });
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      <svg
        width="240"
        height={height}
        viewBox={`0 0 240 ${height}`}
        className="max-h-[85vh] animate-pulse-glow opacity-80"
        style={{ filter: "drop-shadow(0 0 6px #22d3ee)" }}
      >
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={d.s}
            fill={d.strand === 0 ? "#22d3ee" : "#a855f7"}
          />
        ))}
      </svg>
    </div>
  );
}
