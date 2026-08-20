import { PartId } from "@/types/sneaker";

export interface PartMeta {
  id: PartId;
  label: string;
  description: string;
}

export const PARTS: PartMeta[] = [
  { id: "upper", label: "Upper", description: "The primary shell wrapping the foot." },
  { id: "tongue", label: "Tongue", description: "Padded panel beneath the laces." },
  { id: "heel", label: "Heel", description: "Structured counter that locks the ankle." },
  { id: "laces", label: "Laces", description: "Adjustable closure system." },
  { id: "sole", label: "Sole", description: "Midsole and outsole unit." },
  { id: "logo", label: "Logo", description: "Hardware accent and branding mark." },
];

export const PART_MAP: Record<PartId, PartMeta> = PARTS.reduce(
  (acc, p) => ({ ...acc, [p.id]: p }),
  {} as Record<PartId, PartMeta>
);
