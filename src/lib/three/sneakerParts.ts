import { PartId } from "@/types/sneaker";

export const SNEAKER_MODEL_URL = "/models/sneaker-optimized.glb";

/**
 * The source asset is a Blender export with generic "Object_NN" node names.
 * Meshes were identified by hand (bounding box + visual inspection) and
 * grouped into the six customizable sections. Meshes carrying the source
 * brand's wordmark decals ("Text_Mat"), an unrelated UI arrow graphic, and
 * the pedestal/backdrop ("Basement_*") are intentionally excluded — this is
 * a generic shoe silhouette, not a reproduction of a branded retail product.
 */
// "logo" has no dedicated mesh in the source file — the two small hardware
// pieces near that position are themselves molded into the source brand's
// wordmark, so they're excluded rather than just recolored. A plain
// original accent mark is rendered procedurally instead wherever the logo
// part needs to be represented (see ACCENT_BASE / ACCENT_GEOMETRY below).
export const SECTION_MESH_MAP: Record<PartId, string[]> = {
  upper: ["Object_72", "Object_74", "Object_75", "Object_76", "Object_86", "Object_64"],
  tongue: ["Object_60", "Object_62"],
  heel: ["Object_68", "Object_70"],
  laces: ["Object_61", "Object_66"],
  sole: ["Object_78", "Object_84"],
  logo: [],
};

export const MESH_TO_PART: Record<string, PartId> = Object.entries(SECTION_MESH_MAP).reduce(
  (acc, [part, names]) => {
    names.forEach((n) => (acc[n] = part as PartId));
    return acc;
  },
  {} as Record<string, PartId>
);

/** Local-space position of the procedural accent mark, in the model's native (unscaled) coordinates. */
export const ACCENT_BASE: [number, number, number] = [0.14, 0.42, 0.27];
export const ACCENT_ROTATION: [number, number, number] = [0.05, 0.15, 0.04];
export const ACCENT_SIZE: [number, number, number] = [0.15, 0.048, 0.012];
