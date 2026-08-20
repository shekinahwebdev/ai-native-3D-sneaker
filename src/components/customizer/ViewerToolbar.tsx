"use client";

import { motion } from "framer-motion";
import { RotateCcw, Play, Pause, Box, Scan, Eye, CircleDot } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSneakerStore } from "@/lib/store";
import { ViewMode } from "@/types/sneaker";

const VIEW_MODES: { id: ViewMode; label: string; icon: typeof Box }[] = [
  { id: "solid", label: "Solid", icon: CircleDot },
  { id: "exploded", label: "Exploded", icon: Scan },
  { id: "wireframe", label: "Wireframe", icon: Box },
  { id: "transparent", label: "Transparent", icon: Eye },
];

export function ViewerToolbar() {
  const viewMode = useSneakerStore((s) => s.viewMode);
  const setViewMode = useSneakerStore((s) => s.setViewMode);
  const autoRotate = useSneakerStore((s) => s.autoRotate);
  const toggleAutoRotate = useSneakerStore((s) => s.toggleAutoRotate);
  const resetCamera = useSneakerStore((s) => s.resetCamera);

  return (
    <div className="pointer-events-auto flex flex-wrap items-center gap-2">
      <div className="glass-panel flex items-center gap-1 rounded-full p-1">
        {VIEW_MODES.map((mode) => {
          const Icon = mode.icon;
          const active = viewMode === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => setViewMode(mode.id)}
              className={cn(
                "relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium tracking-wide text-white/55 transition-colors cursor-pointer hover:text-white",
                active && "text-black"
              )}
            >
              {active && (
                <motion.span
                  layoutId="viewer-mode-active"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <Icon size={13} className="relative" strokeWidth={1.75} />
              <span className="relative hidden sm:inline">{mode.label}</span>
            </button>
          );
        })}
      </div>

      <div className="glass-panel flex items-center gap-1 rounded-full p-1">
        <button
          onClick={toggleAutoRotate}
          aria-label="Toggle auto rotate"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white/60 transition-colors hover:text-white cursor-pointer"
        >
          {autoRotate ? <Pause size={14} /> : <Play size={14} />}
        </button>
        <button
          onClick={resetCamera}
          aria-label="Reset camera"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white/60 transition-colors hover:text-white cursor-pointer"
        >
          <RotateCcw size={14} />
        </button>
      </div>
    </div>
  );
}
