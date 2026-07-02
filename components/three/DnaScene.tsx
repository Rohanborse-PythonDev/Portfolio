"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Vignette,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import DnaHelix from "./DnaHelix";

/**
 * Full-screen WebGL stage for the hero DNA.
 * dpr is capped for mobile/Pi-class GPUs; bloom gives the neon-lab glow.
 */
export default function DnaScene({
  scrollProgress = 0,
}: {
  scrollProgress?: number;
}) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 16], fov: 42 }}
    >
      <color attach="background" args={["#02040a"]} />
      <fog attach="fog" args={["#02040a", 14, 34]} />

      <ambientLight intensity={0.25} />
      <pointLight position={[8, 6, 10]} intensity={120} color="#22d3ee" />
      <pointLight position={[-8, -4, 6]} intensity={90} color="#a855f7" />
      <pointLight position={[0, 0, -8]} intensity={60} color="#2b6bff" />

      <Suspense fallback={null}>
        <DnaHelix scrollProgress={scrollProgress} />
      </Suspense>

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={1.15}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.0006, 0.0006)}
          radialModulation={false}
          modulationOffset={0}
        />
        <Vignette eskil={false} offset={0.25} darkness={0.85} />
      </EffectComposer>
    </Canvas>
  );
}
