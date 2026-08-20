"use client";

import { Suspense, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { ModelStage } from "./ModelStage";
import { SneakerModel } from "./SneakerModel";
import { ENVIRONMENTS } from "@/data/environments";
import { EnvironmentId, SneakerParts } from "@/types/sneaker";

const CARD_TARGET_SIZE = 1.9;
const IDLE_ROTATE_SPEED = 0.08;
const HOVER_ROTATE_BOOST = 0.3;

interface SneakerPreviewProps {
  parts: SneakerParts;
  environment: EnvironmentId;
  rotation?: [number, number, number];
  hovered?: boolean;
  className?: string;
}

function RotatingRig({ hovered, children }: { hovered: boolean; children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * (IDLE_ROTATE_SPEED + (hovered ? HOVER_ROTATE_BOOST : 0));
  });
  return <group ref={group}>{children}</group>;
}

/**
 * Card-scale preview of the real sneaker model — same GLB and the same
 * fitModelToView-based normalization as the hero (via SneakerModel). Every
 * card renders identical geometry; only material colors, rotation, and
 * lighting change between designs.
 */
export function SneakerPreview({
  parts,
  environment,
  rotation = [0.15, -0.65, 0],
  hovered = false,
  className,
}: SneakerPreviewProps) {
  const env = ENVIRONMENTS[environment];

  return (
    <ModelStage
      env={env}
      camera={{ position: [0, 0.5, 3.4], fov: 30, far: 12 }}
      lighting="light"
      shadowSize={1.1}
      intensityMultiplier={hovered ? 1.15 : 1}
      className={className}
    >
      <Suspense fallback={null}>
        <RotatingRig hovered={hovered}>
          <SneakerModel parts={parts} targetSize={CARD_TARGET_SIZE} rotation={rotation} />
        </RotatingRig>
        <ContactShadows position={[0, 0, 0]} opacity={0.45} scale={4} blur={2} far={1} resolution={256} />
      </Suspense>
    </ModelStage>
  );
}
