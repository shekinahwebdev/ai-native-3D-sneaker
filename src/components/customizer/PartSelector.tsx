"use client";

import { cn } from "@/lib/utils";
import { useSneakerStore } from "@/lib/store";
import { PARTS } from "@/data/parts";

export function PartSelector() {
  const activePart = useSneakerStore((s) => s.activePart);
  const setActivePart = useSneakerStore((s) => s.setActivePart);
  const parts = useSneakerStore((s) => s.parts);

  return (
    <div className="grid grid-cols-2 gap-2">
      {PARTS.map((part) => {
        const active = activePart === part.id;
        return (
          <button
            key={part.id}
            onClick={() => setActivePart(active ? null : part.id)}
            className={cn(
              "flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-left transition-all cursor-pointer hover:border-white/20 hover:bg-white/[0.05]",
              active && "border-white/40 bg-white/[0.08]"
            )}
          >
            <span
              className="h-4 w-4 shrink-0 rounded-full border border-white/20"
              style={{ background: parts[part.id].color }}
            />
            <span className="truncate text-xs font-medium tracking-wide text-white/75">{part.label}</span>
          </button>
        );
      })}
    </div>
  );
}
