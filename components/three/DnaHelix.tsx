"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Instances, Instance } from "@react-three/drei";
import * as THREE from "three";

type NodeData = {
  position: [number, number, number];
  strand: 0 | 1;
};

/**
 * Double-helix built from instanced spheres:
 *  - two sugar-phosphate "backbones" (cyan + purple)
 *  - base-pair "rungs" bridging them (interpolated micro-spheres)
 * The whole structure rotates slowly and breathes with cinematic lighting.
 */
function useHelixData(
  segments: number,
  radius: number,
  height: number,
  turns: number
) {
  return useMemo(() => {
    const backbone: NodeData[] = [];
    const rungs: [number, number, number][] = [];
    const rungBeads = 4;

    for (let i = 0; i < segments; i++) {
      const t = i / (segments - 1);
      const angle = t * Math.PI * 2 * turns;
      const y = t * height - height / 2;

      const ax = Math.cos(angle) * radius;
      const az = Math.sin(angle) * radius;
      const bx = Math.cos(angle + Math.PI) * radius;
      const bz = Math.sin(angle + Math.PI) * radius;

      backbone.push({ position: [ax, y, az], strand: 0 });
      backbone.push({ position: [bx, y, bz], strand: 1 });

      // base-pair rung between the two backbone points
      for (let j = 1; j < rungBeads; j++) {
        const f = j / rungBeads;
        rungs.push([
          THREE.MathUtils.lerp(ax, bx, f),
          y,
          THREE.MathUtils.lerp(az, bz, f),
        ]);
      }
    }
    return { backbone, rungs };
  }, [segments, radius, height, turns]);
}

export default function DnaHelix({
  scrollProgress = 0,
  boost = false,
}: {
  scrollProgress?: number;
  /** When bloom is disabled (mobile), push emissive so the DNA still glows. */
  boost?: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  // Simpler, calmer helix: fewer segments/beads so it reads as a backdrop
  // rather than competing with the hero text.
  const { backbone, rungs } = useHelixData(30, 1.9, 12, 2);
  const k = boost ? 1.3 : 1;

  const strand0 = backbone.filter((n) => n.strand === 0);
  const strand1 = backbone.filter((n) => n.strand === 1);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.35;
    // gentle breathing tilt
    group.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.4) * 0.06;
    // as user scrolls, the helix drifts back and disperses slightly
    const s = scrollProgress;
    group.current.scale.setScalar(1 - s * 0.15);
    group.current.position.y = s * 2.5;
  });

  return (
    <group ref={group}>
      {/* Backbone strand A — cyan */}
      <Instances limit={strand0.length} range={strand0.length}>
        <sphereGeometry args={[0.22, 18, 18]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.6 * k}
          roughness={0.25}
          metalness={0.1}
        />
        {strand0.map((n, i) => (
          <Instance key={`a-${i}`} position={n.position} />
        ))}
      </Instances>

      {/* Backbone strand B — purple */}
      <Instances limit={strand1.length} range={strand1.length}>
        <sphereGeometry args={[0.22, 18, 18]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={1.5 * k}
          roughness={0.25}
          metalness={0.1}
        />
        {strand1.map((n, i) => (
          <Instance key={`b-${i}`} position={n.position} />
        ))}
      </Instances>

      {/* Base-pair rungs — dim electric blue beads */}
      <Instances limit={rungs.length} range={rungs.length}>
        <sphereGeometry args={[0.07, 10, 10]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#67e8f9"
          emissiveIntensity={0.8 * k}
          roughness={0.4}
        />
        {rungs.map((p, i) => (
          <Instance key={`r-${i}`} position={p} />
        ))}
      </Instances>
    </group>
  );
}
