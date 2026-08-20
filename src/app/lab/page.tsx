"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useSneakerStore } from "@/lib/store";
import { ViewerToolbar } from "@/components/customizer/ViewerToolbar";
import { LabPanel } from "@/components/customizer/LabPanel";
import { PART_MAP } from "@/data/parts";

const SceneCanvas = dynamic(() => import("@/components/three/SceneCanvas").then((m) => m.SceneCanvas), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-white/60" />
    </div>
  ),
});

export default function LabPage() {
  const story = useSneakerStore((s) => s.story);
  const activePart = useSneakerStore((s) => s.activePart);

  return (
    <div className="flex h-[100dvh] flex-col pt-16 lg:flex-row">
      <div className="relative min-h-[52vh] flex-1 lg:min-h-0">
        <SceneCanvas className="!absolute inset-0 h-full w-full" />

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4 lg:p-6">
          <ViewerToolbar />
          {activePart && (
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-panel pointer-events-none rounded-full px-4 py-2 text-xs tracking-wide text-white/70"
            >
              Editing <span className="text-white">{PART_MAP[activePart].label}</span>
            </motion.div>
          )}
        </div>

        <div className="pointer-events-none absolute bottom-4 left-4 lg:bottom-6 lg:left-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/25">
            {story ? story.name : "Untitled Prototype"}
          </p>
        </div>
      </div>

      <div className="w-full shrink-0 border-t border-white/[0.06] p-3 lg:h-[calc(100dvh-4rem)] lg:w-[400px] lg:border-l lg:border-t-0 lg:p-4">
        <LabPanel initialTab={story ? "story" : "customize"} />
      </div>
    </div>
  );
}
