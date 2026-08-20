import { SneakerConfig } from "@/types/sneaker";

export const DEFAULT_CONFIG: SneakerConfig = {
  parts: {
    upper: { color: "#111113", material: "leather" },
    tongue: { color: "#3a3d42", material: "mesh" },
    heel: { color: "#111113", material: "leather" },
    laces: { color: "#eae6dd", material: "canvas" },
    sole: { color: "#eae6dd", material: "rubber" },
    logo: { color: "#3c6dff", material: "reflective" },
  },
  environment: "studio",
  viewMode: "solid",
  autoRotate: true,
  story: null,
};
