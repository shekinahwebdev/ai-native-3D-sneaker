"use client";

import { Suspense, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { ModelStage } from "./ModelStage";
import { SneakerModel } from "./SneakerModel";
import { useSneakerStore } from "@/lib/store";
import { ENVIRONMENTS } from "@/data/environments";

const HERO_TARGET_SIZE = 3.6;
const IDLE_ROTATE_SPEED = 0.025;
const IDLE_RESUME_DELAY = 1500;

interface IdleRigProps {
  paused: boolean;
  interacting: React.RefObject<boolean>;
  resumeAt: React.RefObject<number>;
  children: React.ReactNode;
}

function IdleRig({ paused, interacting, resumeAt, children }: IdleRigProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    if (paused || interacting.current || state.clock.elapsedTime < resumeAt.current) return;
    group.current.rotation.y += delta * IDLE_ROTATE_SPEED;
  });

  return <group ref={group}>{children}</group>;
}

/**
 * Hero-specific camera, lighting, and controls around the shared SneakerModel.
 * The model is normalized to HERO_TARGET_SIZE via fitModelToView (inside
 * SneakerModel), so the full silhouette sits inside the frame regardless of the
 * source GLB's native scale — sizing lives here as one tunable constant instead
 * of an arbitrary hardcoded model scale. The canvas paints nothing of its own
 * (ModelStage `transparent`) so it merges into the page's own atmosphere instead
 * of reading as a Three.js viewport dropped into the layout.
 */
export function SneakerHero() {
  const parts = useSneakerStore((s) => s.parts);
  const environmentId = useSneakerStore((s) => s.environment);
  const env = ENVIRONMENTS[environmentId];
  const reduceMotion = useReducedMotion();

  const controlsRef = useRef<OrbitControlsImpl>(null);
  const interacting = useRef(false);
  const resumeAt = useRef(0);

  return (
    <ModelStage
      env={env}
      camera={{ position: [3.3, 1.3, 5.6], fov: 32, far: 24 }}
      lighting="cinematic"
      shadowSize={2.3}
      transparent
      className="h-full w-full"
    >
      <Suspense fallback={null}>
        <IdleRig paused={!!reduceMotion} interacting={interacting} resumeAt={resumeAt}>
          <SneakerModel parts={parts} targetSize={HERO_TARGET_SIZE} rotation={[0.08, -0.42, 0]} />
        </IdleRig>
        <ContactShadows position={[0, 0, 0]} opacity={0.42} scale={9} blur={2.4} far={2.2} resolution={512} />
      </Suspense>

      <OrbitControls
        ref={controlsRef}
        makeDefault
        target={[0, 0, 0]}
        enableDamping
        dampingFactor={0.06}
        enablePan={false}
        minDistance={4.6}
        maxDistance={9}
        maxPolarAngle={Math.PI * 0.68}
        minPolarAngle={Math.PI * 0.3}
        onStart={() => {
          interacting.current = true;
        }}
        onEnd={() => {
          interacting.current = false;
          resumeAt.current = Number.MAX_SAFE_INTEGER;
          setTimeout(() => {
            resumeAt.current = 0;
          }, IDLE_RESUME_DELAY);
        }}
      />
    </ModelStage>
  );
}
