export type PartId = "upper" | "tongue" | "heel" | "laces" | "sole" | "logo";

export type MaterialId =
  | "leather"
  | "suede"
  | "mesh"
  | "canvas"
  | "knit"
  | "carbon"
  | "reflective"
  | "rubber"
  | "velvet";

export type EnvironmentId =
  | "studio"
  | "daylight"
  | "night"
  | "sunset"
  | "cyberpunk"
  | "neon"
  | "minimalWhite"
  | "boutique";

export type ViewMode = "solid" | "exploded" | "wireframe" | "transparent";

export interface PartStyle {
  color: string;
  material: MaterialId;
}

export type SneakerParts = Record<PartId, PartStyle>;

export interface SneakerStory {
  name: string;
  inspiration: string;
  materials: string;
  colorPhilosophy: string;
  audience: string;
  outfit: string;
}

export interface SneakerConfig {
  parts: SneakerParts;
  environment: EnvironmentId;
  viewMode: ViewMode;
  autoRotate: boolean;
  story: SneakerStory | null;
}

export interface GallerySneaker {
  id: string;
  parts: SneakerParts;
  environment: EnvironmentId;
  story: SneakerStory;
}
