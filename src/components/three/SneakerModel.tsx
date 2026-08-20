"use client";

import { useMemo, useRef } from "react";
import { useGLTF, RoundedBoxGeometry } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { SkeletonUtils } from "three-stdlib";
import * as THREE from "three";
import { MATERIALS } from "@/data/materials";
import { PartId, PartStyle, SneakerParts } from "@/types/sneaker";
import {
  SNEAKER_MODEL_URL,
  MESH_TO_PART,
  ACCENT_BASE,
  ACCENT_ROTATION,
  ACCENT_SIZE,
} from "@/lib/three/sneakerParts";
import { fitModelToView } from "@/lib/three/fitModel";

interface SneakerModelProps {
  /** Per-section colors/materials — same shape driving the Lab customizer. */
  parts: SneakerParts;
  /** Largest bounding-box dimension the fitted model should occupy, in scene units. */
  targetSize?: number;
  /** Static three-quarter rotation applied to the fitted group. */
  rotation?: [number, number, number];
  castShadow?: boolean;
  receiveShadow?: boolean;
}

interface MeshEntry {
  name: string;
  part: PartId;
  mesh: THREE.Mesh;
}

interface MaterialTarget {
  color: THREE.Color;
  roughness: number;
  metalness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  sheen: number;
  sheenRoughness: number;
}

// exp(-TRANSITION_LAMBDA * 0.5s) ≈ 0.05 — a design swap is ~95% settled in ~500ms.
const TRANSITION_LAMBDA = 6;

function targetFrom(style: PartStyle, prev?: MaterialTarget): MaterialTarget {
  const def = MATERIALS[style.material];
  const t = prev ?? { color: new THREE.Color(), roughness: 0, metalness: 0, clearcoat: 0, clearcoatRoughness: 0, sheen: 0, sheenRoughness: 0 };
  t.color.set(style.color);
  t.roughness = def.roughness;
  t.metalness = def.metalness;
  t.clearcoat = def.clearcoat;
  t.clearcoatRoughness = def.clearcoatRoughness;
  t.sheen = def.sheen;
  t.sheenRoughness = def.sheenRoughness;
  return t;
}

function applyMaterial(material: THREE.MeshPhysicalMaterial, values: MaterialTarget) {
  material.color.copy(values.color);
  material.roughness = values.roughness;
  material.metalness = values.metalness;
  material.clearcoat = values.clearcoat;
  material.clearcoatRoughness = values.clearcoatRoughness;
  material.sheen = values.sheen;
  material.sheenRoughness = values.sheenRoughness;
  material.sheenColor.copy(values.color);
}

function lerpMaterial(material: THREE.MeshPhysicalMaterial, target: MaterialTarget, alpha: number) {
  material.color.lerp(target.color, alpha);
  material.roughness = THREE.MathUtils.lerp(material.roughness, target.roughness, alpha);
  material.metalness = THREE.MathUtils.lerp(material.metalness, target.metalness, alpha);
  material.clearcoat = THREE.MathUtils.lerp(material.clearcoat, target.clearcoat, alpha);
  material.clearcoatRoughness = THREE.MathUtils.lerp(material.clearcoatRoughness, target.clearcoatRoughness, alpha);
  material.sheen = THREE.MathUtils.lerp(material.sheen, target.sheen, alpha);
  material.sheenRoughness = THREE.MathUtils.lerp(material.sheenRoughness, target.sheenRoughness, alpha);
  material.sheenColor.copy(material.color);
}

/**
 * Lightweight, non-interactive-store-bound sneaker renderer. Loads and caches the
 * same GLB used by the Lab customizer (via drei's useGLTF cache), but clones the
 * scene graph per instance (SkeletonUtils.clone) so each usage — hero, collection
 * card, etc. — gets fully isolated material state without re-fetching or mutating
 * the shared cached GLTF. Geometry/hierarchy is left exactly as authored; only
 * material properties are customized.
 *
 * When `parts` changes (a new design is selected), material properties glide to
 * their new values over ~500ms instead of snapping, so switching designs reads as
 * a transition rather than a pop.
 */
export function SneakerModel({
  parts,
  targetSize = 2.2,
  rotation = [0, 0, 0],
  castShadow = true,
  receiveShadow = true,
}: SneakerModelProps) {
  const { scene } = useGLTF(SNEAKER_MODEL_URL);

  // One isolated clone of the source scene per component instance.
  const clonedScene = useMemo(() => SkeletonUtils.clone(scene) as THREE.Group, [scene]);

  const { meshEntries, scale, offset } = useMemo(() => {
    const entries: MeshEntry[] = [];
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const part = MESH_TO_PART[child.name];
        if (part) entries.push({ name: child.name, part, mesh: child as THREE.Mesh });
      }
    });

    const fit = fitModelToView(clonedScene, { targetSize, center: true });

    return { meshEntries: entries, scale: fit.scale, offset: clonedScene.position.clone() };
  }, [clonedScene, targetSize]);

  // Clone materials once per instance/mesh, seeded with the current design so the
  // first paint is already correct — useFrame below only handles later transitions.
  const clonedMaterials = useMemo(() => {
    const map = new Map<string, THREE.MeshPhysicalMaterial>();
    meshEntries.forEach(({ name, mesh, part }) => {
      const src = mesh.material as THREE.MeshStandardMaterial;
      const material = new THREE.MeshPhysicalMaterial({
        map: null,
        normalMap: src.normalMap ?? null,
        normalScale: src.normalScale?.clone() ?? new THREE.Vector2(1, 1),
        roughnessMap: src.roughnessMap ?? null,
        metalnessMap: src.metalnessMap ?? null,
        aoMap: src.aoMap ?? null,
        aoMapIntensity: src.aoMapIntensity ?? 1,
        side: src.side,
      });
      applyMaterial(material, targetFrom(parts[part]));
      map.set(name, material);
    });
    return map;
    // Seeded once from whatever `parts` is at mount/geometry-change time; later
    // changes are picked up by the targets computed below + the useFrame loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meshEntries]);

  const accentMaterial = useMemo(() => {
    const material = new THREE.MeshPhysicalMaterial();
    applyMaterial(material, targetFrom(parts.logo));
    return material;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Targets are recomputed from the latest `parts` inside useFrame (not during
  // render) — refs must only be read/written outside React's render phase.
  const targetsRef = useRef(new Map<string, MaterialTarget>());
  const logoTargetRef = useRef<MaterialTarget | undefined>(undefined);

  useFrame((_, delta) => {
    const alpha = 1 - Math.exp(-TRANSITION_LAMBDA * delta);
    meshEntries.forEach(({ name, part }) => {
      const material = clonedMaterials.get(name);
      if (!material) return;
      const target = targetFrom(parts[part], targetsRef.current.get(name));
      targetsRef.current.set(name, target);
      lerpMaterial(material, target, alpha);
    });
    logoTargetRef.current = targetFrom(parts.logo, logoTargetRef.current);
    lerpMaterial(accentMaterial, logoTargetRef.current, alpha);
  });

  return (
    <group rotation={rotation}>
      <group position={offset} scale={scale}>
        {meshEntries.map(({ name, mesh }) => (
          <mesh
            key={name}
            geometry={mesh.geometry}
            material={clonedMaterials.get(name)!}
            position={mesh.position}
            rotation={mesh.rotation}
            scale={mesh.scale}
            castShadow={castShadow}
            receiveShadow={receiveShadow}
          />
        ))}

        <mesh position={ACCENT_BASE} rotation={ACCENT_ROTATION} material={accentMaterial} castShadow={castShadow}>
          <RoundedBoxGeometry args={ACCENT_SIZE} radius={0.01} smoothness={4} />
        </mesh>
      </group>
    </group>
  );
}

useGLTF.preload(SNEAKER_MODEL_URL);
