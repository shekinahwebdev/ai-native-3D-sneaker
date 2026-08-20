"use client";

import { cn } from "@/lib/utils";
import { useSneakerStore } from "@/lib/store";
import { MATERIAL_LIST } from "@/data/materials";

export function MaterialPicker() {
  const activePart = useSneakerStore((s) => s.activePart);
  const parts = useSneakerStore((s) => s.parts);
  const setPartMaterial = useSneakerStore((s) => s.setPartMaterial);

  if (!activePart) {
    return (
      <p className="rounded-xl border border-dashed border-white/10 px-4 py-6 text-center text-xs text-white/30">
        Select a part above to change its material.
      </p>
    );
  }

  const current = parts[activePart].material;

  return (
    <div className="grid grid-cols-3 gap-2">
      {MATERIAL_LIST.map((m) => (
        <button
          key={m.id}
          onClick={() => setPartMaterial(activePart, m.id)}
          className={cn(
            "rounded-xl border px-2 py-3 text-center text-[11px] font-medium tracking-wide transition-all cursor-pointer",
            current === m.id
              ? "border-white/50 bg-white/[0.08] text-white"
              : "border-white/[0.06] bg-white/[0.02] text-white/55 hover:border-white/20 hover:text-white"
          )}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}
