"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  EnvironmentId,
  MaterialId,
  PartId,
  SneakerConfig,
  SneakerStory,
  ViewMode,
} from "@/types/sneaker";
import { DEFAULT_CONFIG } from "./default-config";

interface SneakerStore extends SneakerConfig {
  setPartColor: (part: PartId, color: string) => void;
  setPartMaterial: (part: PartId, material: MaterialId) => void;
  setEnvironment: (env: EnvironmentId) => void;
  setViewMode: (mode: ViewMode) => void;
  toggleAutoRotate: () => void;
  setAutoRotate: (v: boolean) => void;
  setStory: (story: SneakerStory | null) => void;
  applyFullConfig: (config: Partial<SneakerConfig>) => void;
  reset: () => void;
  activePart: PartId | null;
  setActivePart: (part: PartId | null) => void;
  cameraResetToken: number;
  resetCamera: () => void;
}

/**
 * Single source of truth for the current sneaker design (parts/environment/story).
 * Persisted so the design selected in the Lab, Gallery, or AI Designer survives
 * navigation and reloads — the homepage hero reads the same state instead of
 * carrying its own separate configuration.
 */
export const useSneakerStore = create<SneakerStore>()(
  persist(
    (set) => ({
      ...structuredClone(DEFAULT_CONFIG),
      activePart: null,
      setActivePart: (part) => set({ activePart: part }),
      setPartColor: (part, color) =>
        set((s) => ({ parts: { ...s.parts, [part]: { ...s.parts[part], color } } })),
      setPartMaterial: (part, material) =>
        set((s) => ({ parts: { ...s.parts, [part]: { ...s.parts[part], material } } })),
      setEnvironment: (environment) => set({ environment }),
      setViewMode: (viewMode) => set({ viewMode }),
      toggleAutoRotate: () => set((s) => ({ autoRotate: !s.autoRotate })),
      setAutoRotate: (autoRotate) => set({ autoRotate }),
      setStory: (story) => set({ story }),
      applyFullConfig: (config) => set((s) => ({ ...s, ...config })),
      reset: () => set({ ...structuredClone(DEFAULT_CONFIG), activePart: null }),
      cameraResetToken: 0,
      resetCamera: () => set((s) => ({ cameraResetToken: s.cameraResetToken + 1 })),
    }),
    {
      name: "ai-sneaker-design",
      partialize: (s) => ({ parts: s.parts, environment: s.environment, story: s.story }),
    }
  )
);
