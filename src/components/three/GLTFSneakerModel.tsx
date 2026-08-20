"use client";

import { useMemo, useRef } from "react";
import { useGLTF, Center, RoundedBoxGeometry } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSneakerStore } from "@/lib/store";
import { MATERIALS } from "@/data/materials";
import { PartId } from "@/types/sneaker";
import type { ThreeEvent } from "@react-three/fiber";
import { SNEAKER_MODEL_URL as MODEL_URL, MESH_TO_PART } from "@/lib/three/sneakerParts";

const EXPLODE_OFFSETS: Record<PartId, THREE.Vector3> = {
  upper: new THREE.Vector3(0, 0.04, 0),
  sole: new THREE.Vector3(0, -0.16, 0),
  laces: new THREE.Vector3(0, 0.2, 0.08),
  tongue: new THREE.Vector3(0, 0.14, 0.12),
  heel: new THREE.Vector3(-0.16, 0.08, 0),
  logo: new THREE.Vector3(0.1, 0.05, 0.18),
};

export function GLTFSneakerModel() {
  const { nodes } = useGLTF(MODEL_URL) as unknown as { nodes: Record<string, THREE.Object3D> };
  const parts = useSneakerStore((s) => s.parts);
  const viewMode = useSneakerStore((s) => s.viewMode);
  const activePart = useSneakerStore((s) => s.activePart);
  const setActivePart = useSneakerStore((s) => s.setActivePart);

  const meshEntries = useMemo(
    () =>
      Object.entries(nodes).filter(
        (entry): entry is [string, THREE.Mesh] =>
          (entry[1] as THREE.Mesh).isMesh === true && MESH_TO_PART[entry[0]] !== undefined
      ),
    [nodes]
  );

  // Clone materials once per mesh so shared source materials can be tinted independently.
  const clonedMaterials = useMemo(() => {
    const map = new Map<string, THREE.MeshPhysicalMaterial>();
    meshEntries.forEach(([name, mesh]) => {
      const src = mesh.material as THREE.MeshStandardMaterial;
      const clone = new THREE.MeshPhysicalMaterial({
        map: null,
        normalMap: src.normalMap ?? null,
        normalScale: src.normalScale?.clone() ?? new THREE.Vector2(1, 1),
        roughnessMap: src.roughnessMap ?? null,
        metalnessMap: src.metalnessMap ?? null,
        aoMap: src.aoMap ?? null,
        aoMapIntensity: src.aoMapIntensity ?? 1,
        side: src.side,
      });
      map.set(name, clone);
    });
    return map;
  }, [meshEntries]);

  const isWireframe = viewMode === "wireframe";
  const isTransparent = viewMode === "transparent";
  const isExploded = viewMode === "exploded";

  const meshRefs = useRef<Map<string, THREE.Mesh>>(new Map());
  const explodeAmount = useRef<Map<string, number>>(new Map());
  const accentRef = useRef<THREE.Mesh>(null);
  const accentExplode = useRef(0);

  const ACCENT_BASE: [number, number, number] = [0.14, 0.42, 0.27];

  useFrame(() => {
    meshEntries.forEach(([name]) => {
      const mesh = meshRefs.current.get(name);
      const base = nodes[name] as THREE.Mesh;
      if (!mesh || !base) return;
      const part = MESH_TO_PART[name];
      const offset = EXPLODE_OFFSETS[part];
      const target = isExploded ? 1 : 0;
      const cur = explodeAmount.current.get(name) ?? 0;
      const next = THREE.MathUtils.lerp(cur, target, 0.1);
      explodeAmount.current.set(name, next);
      mesh.position.set(
        base.position.x + offset.x * next,
        base.position.y + offset.y * next,
        base.position.z + offset.z * next
      );
    });

    if (accentRef.current) {
      const offset = EXPLODE_OFFSETS.logo;
      const target = isExploded ? 1 : 0;
      accentExplode.current = THREE.MathUtils.lerp(accentExplode.current, target, 0.1);
      const n = accentExplode.current;
      accentRef.current.position.set(
        ACCENT_BASE[0] + offset.x * n,
        ACCENT_BASE[1] + offset.y * n,
        ACCENT_BASE[2] + offset.z * n
      );
    }
  });

  const logoStyle = parts.logo;
  const logoMaterialDef = MATERIALS[logoStyle.material];
  const logoHighlighted = activePart === "logo";

  return (
    <Center top>
      <group>
        {meshEntries.map(([name, mesh]) => {
          const part = MESH_TO_PART[name];
          const style = parts[part];
          const materialDef = MATERIALS[style.material];
          const material = clonedMaterials.get(name)!;

          material.color.set(style.color);
          material.roughness = materialDef.roughness;
          material.metalness = materialDef.metalness;
          material.clearcoat = materialDef.clearcoat;
          material.clearcoatRoughness = materialDef.clearcoatRoughness;
          material.sheen = materialDef.sheen;
          material.sheenRoughness = materialDef.sheenRoughness;
          material.sheenColor.set(style.color);
          material.wireframe = isWireframe;
          material.transparent = isTransparent;
          material.opacity = isTransparent ? 0.3 : 1;
          material.depthWrite = !isTransparent;
          material.emissive.set(activePart === part ? style.color : "#000000");
          material.emissiveIntensity = activePart === part ? 0.16 : 0;

          const handleClick = (e: ThreeEvent<MouseEvent>) => {
            e.stopPropagation();
            setActivePart(part);
          };

          return (
            <mesh
              key={name}
              ref={(el) => {
                if (el) meshRefs.current.set(name, el);
              }}
              geometry={mesh.geometry}
              material={material}
              position={mesh.position}
              rotation={mesh.rotation}
              scale={mesh.scale}
              castShadow
              receiveShadow
              onClick={handleClick}
            />
          );
        })}

        <mesh
          ref={accentRef}
          position={ACCENT_BASE}
          rotation={[0.05, 0.15, 0.04]}
          castShadow
          onClick={(e: ThreeEvent<MouseEvent>) => {
            e.stopPropagation();
            setActivePart("logo");
          }}
        >
          <RoundedBoxGeometry args={[0.15, 0.048, 0.012]} radius={0.01} smoothness={4} />
          <meshPhysicalMaterial
            color={logoStyle.color}
            roughness={logoMaterialDef.roughness}
            metalness={logoMaterialDef.metalness}
            clearcoat={logoMaterialDef.clearcoat}
            clearcoatRoughness={logoMaterialDef.clearcoatRoughness}
            sheen={logoMaterialDef.sheen}
            sheenRoughness={logoMaterialDef.sheenRoughness}
            sheenColor={logoStyle.color}
            wireframe={isWireframe}
            transparent={isTransparent}
            opacity={isTransparent ? 0.3 : 1}
            depthWrite={!isTransparent}
            emissive={logoHighlighted ? logoStyle.color : "#000000"}
            emissiveIntensity={logoHighlighted ? 0.18 : 0}
          />
        </mesh>
      </group>
    </Center>
  );
}

useGLTF.preload(MODEL_URL);
