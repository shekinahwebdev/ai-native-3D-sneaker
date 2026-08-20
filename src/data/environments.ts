import { EnvironmentId } from "@/types/sneaker";

export interface EnvironmentDef {
  id: EnvironmentId;
  label: string;
  /** drei <Environment preset> */
  preset: "studio" | "city" | "night" | "sunset" | "warehouse" | "apartment" | "dawn" | "lobby";
  background: string;
  fogColor: string;
  keyLight: string;
  keyIntensity: number;
  rimLight: string;
  rimIntensity: number;
  ambient: number;
  floorColor: string;
  accent: string;
}

export const ENVIRONMENTS: Record<EnvironmentId, EnvironmentDef> = {
  studio: {
    id: "studio",
    label: "Studio",
    preset: "studio",
    background: "#0a0a0a",
    fogColor: "#0a0a0a",
    keyLight: "#ffffff",
    keyIntensity: 1.4,
    rimLight: "#8fb8ff",
    rimIntensity: 0.6,
    ambient: 0.35,
    floorColor: "#050505",
    accent: "#4f8dff",
  },
  daylight: {
    id: "daylight",
    label: "Daylight",
    preset: "dawn",
    background: "#cfd8e3",
    fogColor: "#cfd8e3",
    keyLight: "#fff6e8",
    keyIntensity: 1.8,
    rimLight: "#ffffff",
    rimIntensity: 0.5,
    ambient: 0.6,
    floorColor: "#e7e9ec",
    accent: "#9aa5b1",
  },
  night: {
    id: "night",
    label: "Night",
    preset: "night",
    background: "#020204",
    fogColor: "#020204",
    keyLight: "#7f9dff",
    keyIntensity: 0.9,
    rimLight: "#3a4bff",
    rimIntensity: 1.1,
    ambient: 0.12,
    floorColor: "#000000",
    accent: "#5468ff",
  },
  sunset: {
    id: "sunset",
    label: "Sunset",
    preset: "sunset",
    background: "#1a0f0f",
    fogColor: "#1a0f0f",
    keyLight: "#ff9d5c",
    keyIntensity: 1.5,
    rimLight: "#ff5c8a",
    rimIntensity: 0.8,
    ambient: 0.25,
    floorColor: "#120808",
    accent: "#ff7a45",
  },
  cyberpunk: {
    id: "cyberpunk",
    label: "Cyberpunk",
    preset: "night",
    background: "#05020a",
    fogColor: "#05020a",
    keyLight: "#00e5ff",
    keyIntensity: 1.1,
    rimLight: "#ff00c8",
    rimIntensity: 1.4,
    ambient: 0.15,
    floorColor: "#020006",
    accent: "#ff00c8",
  },
  neon: {
    id: "neon",
    label: "Neon",
    preset: "city",
    background: "#08040f",
    fogColor: "#08040f",
    keyLight: "#b366ff",
    keyIntensity: 1.2,
    rimLight: "#39ff9d",
    rimIntensity: 1.2,
    ambient: 0.18,
    floorColor: "#03010a",
    accent: "#39ff9d",
  },
  minimalWhite: {
    id: "minimalWhite",
    label: "Minimal White",
    preset: "apartment",
    background: "#f4f4f2",
    fogColor: "#f4f4f2",
    keyLight: "#ffffff",
    keyIntensity: 2,
    rimLight: "#ffffff",
    rimIntensity: 0.4,
    ambient: 0.7,
    floorColor: "#ffffff",
    accent: "#c9c9c9",
  },
  boutique: {
    id: "boutique",
    label: "Luxury Boutique",
    preset: "lobby",
    background: "#100b06",
    fogColor: "#100b06",
    keyLight: "#ffcf9e",
    keyIntensity: 1.3,
    rimLight: "#d4af7a",
    rimIntensity: 0.7,
    ambient: 0.3,
    floorColor: "#0c0805",
    accent: "#d4af7a",
  },
};

export const ENVIRONMENT_LIST = Object.values(ENVIRONMENTS);
