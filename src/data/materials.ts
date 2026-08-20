import { MaterialId } from "@/types/sneaker";

export interface MaterialDef {
  id: MaterialId;
  label: string;
  roughness: number;
  metalness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  sheen: number;
  sheenRoughness: number;
  transmission: number;
  bumpScale: number;
  /** relative normal noise frequency used by the procedural texture generator */
  noiseScale: number;
  noiseStrength: number;
}

export const MATERIALS: Record<MaterialId, MaterialDef> = {
  leather: {
    id: "leather",
    label: "Leather",
    roughness: 0.42,
    metalness: 0.02,
    clearcoat: 0.35,
    clearcoatRoughness: 0.35,
    sheen: 0,
    sheenRoughness: 1,
    transmission: 0,
    bumpScale: 0.4,
    noiseScale: 18,
    noiseStrength: 0.18,
  },
  suede: {
    id: "suede",
    label: "Suede",
    roughness: 0.95,
    metalness: 0,
    clearcoat: 0,
    clearcoatRoughness: 1,
    sheen: 1,
    sheenRoughness: 0.8,
    transmission: 0,
    bumpScale: 0.6,
    noiseScale: 40,
    noiseStrength: 0.4,
  },
  mesh: {
    id: "mesh",
    label: "Mesh",
    roughness: 0.75,
    metalness: 0,
    clearcoat: 0,
    clearcoatRoughness: 1,
    sheen: 0.2,
    sheenRoughness: 0.6,
    transmission: 0,
    bumpScale: 0.9,
    noiseScale: 90,
    noiseStrength: 0.55,
  },
  canvas: {
    id: "canvas",
    label: "Canvas",
    roughness: 0.85,
    metalness: 0,
    clearcoat: 0,
    clearcoatRoughness: 1,
    sheen: 0.1,
    sheenRoughness: 0.9,
    transmission: 0,
    bumpScale: 0.5,
    noiseScale: 60,
    noiseStrength: 0.3,
  },
  knit: {
    id: "knit",
    label: "Knit",
    roughness: 0.8,
    metalness: 0,
    clearcoat: 0,
    clearcoatRoughness: 1,
    sheen: 0.4,
    sheenRoughness: 0.5,
    transmission: 0,
    bumpScale: 0.7,
    noiseScale: 70,
    noiseStrength: 0.45,
  },
  carbon: {
    id: "carbon",
    label: "Carbon Fiber",
    roughness: 0.25,
    metalness: 0.4,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    sheen: 0,
    sheenRoughness: 1,
    transmission: 0,
    bumpScale: 0.2,
    noiseScale: 120,
    noiseStrength: 0.12,
  },
  reflective: {
    id: "reflective",
    label: "Reflective Fabric",
    roughness: 0.15,
    metalness: 0.85,
    clearcoat: 0.4,
    clearcoatRoughness: 0.1,
    sheen: 0,
    sheenRoughness: 1,
    transmission: 0,
    bumpScale: 0.15,
    noiseScale: 25,
    noiseStrength: 0.1,
  },
  rubber: {
    id: "rubber",
    label: "Rubber",
    roughness: 0.6,
    metalness: 0,
    clearcoat: 0.3,
    clearcoatRoughness: 0.4,
    sheen: 0,
    sheenRoughness: 1,
    transmission: 0,
    bumpScale: 0.35,
    noiseScale: 30,
    noiseStrength: 0.2,
  },
  velvet: {
    id: "velvet",
    label: "Velvet",
    roughness: 0.9,
    metalness: 0,
    clearcoat: 0,
    clearcoatRoughness: 1,
    sheen: 1,
    sheenRoughness: 0.3,
    transmission: 0,
    bumpScale: 0.5,
    noiseScale: 50,
    noiseStrength: 0.35,
  },
};

export const MATERIAL_LIST = Object.values(MATERIALS);
