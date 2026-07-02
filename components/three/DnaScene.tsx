"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
  Vignette,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import DnaHelix from "./DnaHelix";
import CssDnaFallback from "./CssDnaFallback";

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

/**
 * Full-screen WebGL stage for the hero DNA.
 *
 * The post-processing bloom pass can blank the canvas on mobile Safari / iOS
 * (HalfFloat framebuffer quirk), so effects are gated to capable desktop GPUs.
 * On mobile we render the raw helix with strong emissive materials — still
 * glowing, just without the bloom bleed. Both paths show the DNA.
 */
export default function DnaScene({
  scrollProgress = 0,
}: {
  scrollProgress?: number;
}) {
  // Client-only component (ssr:false), so window is available at first render.
  const [useEffects] = useState(() => {
    const ua = navigator.userAgent;
    const isIOS =
      /iPad|iPhone|iPod/.test(ua) ||
      (ua.includes("Mac") && "ontouchend" in document);
    const isMobile = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    // bloom only on desktop-class, non-iOS, non-reduced-motion devices
    return !isIOS && !isMobile && !reduced;
  });
  // pull the camera back on narrow screens so the helix reads as a slim
  // column with margins, leaving the hero text legible on top
  const [camZ] = useState(() => (window.innerWidth < 768 ? 24 : 18));
  const [webgl] = useState(hasWebGL);

  // no WebGL (some locked-down browsers/devices) -> CSS helix, never blank
  if (!webgl) return <CssDnaFallback />;

  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, camZ], fov: 42 }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.4;
      }}
    >
      <color attach="background" args={["#02040a"]} />
      <fog attach="fog" args={["#02040a", 16, 38]} />

      <ambientLight intensity={0.6} />
      <pointLight position={[8, 6, 10]} intensity={160} color="#22d3ee" />
      <pointLight position={[-8, -4, 6]} intensity={130} color="#a855f7" />
      <pointLight position={[0, 0, -8]} intensity={90} color="#2b6bff" />

      <Suspense fallback={null}>
        <DnaHelix scrollProgress={scrollProgress} boost={!useEffects} />
      </Suspense>

      {useEffects && (
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.75}
            luminanceThreshold={0.2}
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
      )}
    </Canvas>
  );
}
