"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";
import { useSneakerStore } from "@/lib/store";
import { ENVIRONMENTS } from "@/data/environments";
import { GLTFSneakerModel } from "./GLTFSneakerModel";
import { CameraRig } from "./CameraRig";

interface SceneCanvasProps {
  interactive?: boolean;
  className?: string;
}

export function SceneCanvas({ interactive = true, className }: SceneCanvasProps) {
  const environmentId = useSneakerStore((s) => s.environment);
  const env = ENVIRONMENTS[environmentId];

  return (
    <Canvas
      className={className}
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      camera={{ fov: 32, near: 0.05, far: 20, position: [0.95, 0.5, 2.35] }}
    >
      <color attach="background" args={[env.background]} />
      <fog attach="fog" args={[env.fogColor, 2.2, 5.5]} />

      <ambientLight intensity={env.ambient} />
      <directionalLight
        position={[1.4, 2.2, 1.4]}
        intensity={env.keyIntensity}
        color={env.keyLight}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
      >
        <orthographicCamera attach="shadow-camera" args={[-0.8, 0.8, 0.8, -0.8, 0.1, 5]} />
      </directionalLight>
      <directionalLight position={[-1.3, 0.8, -1.6]} intensity={env.rimIntensity} color={env.rimLight} />
      <pointLight position={[0, 0.6, 0.9]} intensity={0.35} color={env.accent} />

      <Suspense fallback={null}>
        <Environment preset={env.preset} environmentIntensity={0.35} />
      </Suspense>
      <Suspense fallback={null}>
        <GLTFSneakerModel />
        <ContactShadows position={[0, 0, 0]} opacity={0.55} scale={3} blur={2.4} far={0.8} resolution={512} color="#000000" />
      </Suspense>

      {interactive && <CameraRig />}
    </Canvas>
  );
}
