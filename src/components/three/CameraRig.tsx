"use client";

import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useSneakerStore } from "@/lib/store";

const DEFAULT_POSITION: [number, number, number] = [0.95, 0.5, 2.35];
const DEFAULT_TARGET: [number, number, number] = [0, 0.3, 0];

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const autoRotate = useSneakerStore((s) => s.autoRotate);
  const cameraResetToken = useSneakerStore((s) => s.cameraResetToken);
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(...DEFAULT_POSITION);
    camera.lookAt(...DEFAULT_TARGET);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (cameraResetToken === 0) return;
    camera.position.set(...DEFAULT_POSITION);
    controlsRef.current?.target.set(...DEFAULT_TARGET);
    controlsRef.current?.update();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cameraResetToken]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={DEFAULT_TARGET}
      autoRotate={autoRotate}
      autoRotateSpeed={1.6}
      enablePan={false}
      minDistance={1.2}
      maxDistance={3.6}
      minPolarAngle={Math.PI * 0.18}
      maxPolarAngle={Math.PI * 0.55}
      enableDamping
      dampingFactor={0.08}
    />
  );
}
