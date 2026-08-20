"use client";

import { Suspense, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";
import type { EnvironmentDef } from "@/data/environments";

interface ModelStageCamera {
  position: [number, number, number];
  fov: number;
  near?: number;
  far?: number;
}

interface ModelStageProps {
  env: EnvironmentDef;
  camera: ModelStageCamera;
  /** "cinematic" for the hero (product-photography 3-light rig); "light" for cheap card previews. */
  lighting?: "cinematic" | "light";
  shadows?: boolean;
  /** Half-extent of the key light's orthographic shadow frustum, in scene units. */
  shadowSize?: number;
  /** Scales all light intensities uniformly — used for subtle hover brightening. */
  intensityMultiplier?: number;
  /**
   * When true, the canvas paints nothing of its own (no scene.background, alpha
   * clear) so the page's own background/atmosphere shows through — used by the
   * hero so there's no visible canvas rectangle. Card previews keep an opaque
   * background since they're deliberately staged inside a card.
   */
  transparent?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Shared Canvas + lighting/environment rig. Hero, collection-card previews, and (in
 * principle) any future 3D surface all mount their model content as `children` here
 * so lighting setup lives in one place instead of being re-tuned per component.
 */
export function ModelStage({
  env,
  camera,
  lighting = "cinematic",
  shadows = true,
  shadowSize = 1.6,
  intensityMultiplier = 1,
  transparent = false,
  className,
  children,
}: ModelStageProps) {
  const cinematic = lighting === "cinematic";
  const far = camera.far ?? 30;
  const m = intensityMultiplier;
  const fogColor = transparent ? "#090909" : env.fogColor;

  return (
    <Canvas
      className={className}
      style={transparent ? { background: "transparent" } : undefined}
      dpr={[1, 2]}
      shadows={shadows}
      gl={{
        antialias: true,
        alpha: transparent,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
      camera={{ fov: camera.fov, near: camera.near ?? 0.05, far, position: camera.position }}
    >
      {!transparent && <color attach="background" args={[env.background]} />}
      <fog attach="fog" args={[fogColor, far * 0.25, far]} />

      {cinematic ? (
        <>
          {/* Product-photography 3-light rig: soft key, softer fill, rear rim. */}
          <ambientLight intensity={0.25 * m} />
          <directionalLight
            position={[4, 5, 6]}
            intensity={2.2 * m}
            color={env.keyLight}
            castShadow={shadows}
            shadow-mapSize={[1024, 1024]}
          >
            {shadows && (
              <orthographicCamera
                attach="shadow-camera"
                args={[-shadowSize, shadowSize, shadowSize, -shadowSize, 0.1, shadowSize * 6]}
              />
            )}
          </directionalLight>
          <directionalLight position={[-4, 1, 2]} intensity={0.7 * m} color="#ffffff" />
          <directionalLight position={[0, 3, -5]} intensity={1.1 * m} color={env.rimLight} />
        </>
      ) : (
        <>
          <ambientLight intensity={env.ambient * 0.85 * m} />
          <directionalLight
            position={[1.4, 2.2, 1.4]}
            intensity={Math.min(env.keyIntensity, 1.8) * m}
            color={env.keyLight}
            castShadow={shadows}
            shadow-mapSize={[512, 512]}
          >
            {shadows && (
              <orthographicCamera
                attach="shadow-camera"
                args={[-shadowSize, shadowSize, shadowSize, -shadowSize, 0.1, shadowSize * 6]}
              />
            )}
          </directionalLight>
          <directionalLight position={[-1.3, 0.8, -1.6]} intensity={env.rimIntensity * m} color={env.rimLight} />
        </>
      )}

      <Suspense fallback={null}>
        <Environment preset={env.preset} environmentIntensity={cinematic ? 0.35 : 0.22} />
      </Suspense>
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  );
}
