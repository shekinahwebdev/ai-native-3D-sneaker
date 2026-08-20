"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSneakerStore } from "@/lib/store";
import { PartSelector } from "./PartSelector";
import { ColorSwatchPicker } from "./ColorSwatchPicker";
import { MaterialPicker } from "./MaterialPicker";
import { LightingSwitcher } from "./LightingSwitcher";
import { StoryPanel } from "./StoryPanel";
import { AIDesignerPanel } from "@/components/ai/AIDesignerPanel";

const TABS = [
  { id: "customize", label: "Customize" },
  { id: "lighting", label: "Lighting" },
  { id: "ai", label: "AI Designer" },
  { id: "story", label: "Story" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function LabPanel({ initialTab = "customize" }: { initialTab?: TabId }) {
  const [tab, setTab] = useState<TabId>(initialTab);
  const reset = useSneakerStore((s) => s.reset);

  return (
    <div className="glass-panel flex h-full w-full flex-col rounded-3xl">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-5 pt-5 pb-4">
        <div className="flex gap-1 rounded-full bg-white/[0.03] p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "relative rounded-full px-3 py-1.5 text-[11px] font-medium tracking-wide text-white/50 transition-colors cursor-pointer hover:text-white",
                tab === t.id && "text-black"
              )}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="lab-tab-active"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
        <button
          onClick={reset}
          aria-label="Reset design"
          className="flex h-7 w-7 items-center justify-center rounded-full text-white/35 transition-colors hover:text-white cursor-pointer"
        >
          <RotateCcw size={13} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {tab === "customize" && (
              <div className="flex flex-col gap-6">
                <div>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-white/30">Parts</p>
                  <PartSelector />
                </div>
                <div>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-white/30">Color</p>
                  <ColorSwatchPicker />
                </div>
                <div>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-white/30">Material</p>
                  <MaterialPicker />
                </div>
              </div>
            )}
            {tab === "lighting" && (
              <div>
                <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-white/30">Environment</p>
                <LightingSwitcher />
              </div>
            )}
            {tab === "ai" && <AIDesignerPanel onGenerated={() => setTab("story")} />}
            {tab === "story" && <StoryPanel />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
