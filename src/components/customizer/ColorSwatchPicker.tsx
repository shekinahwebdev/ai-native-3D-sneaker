"use client";

import { cn } from "@/lib/utils";
import { useSneakerStore } from "@/lib/store";
import { SWATCHES } from "@/data/colors";

export function ColorSwatchPicker() {
  const activePart = useSneakerStore((s) => s.activePart);
  const parts = useSneakerStore((s) => s.parts);
  const setPartColor = useSneakerStore((s) => s.setPartColor);

  if (!activePart) {
    return (
      <p className="rounded-xl border border-dashed border-white/10 px-4 py-6 text-center text-xs text-white/30">
        Select a part above to edit its color.
      </p>
    );
  }

  const current = parts[activePart].color;

  return (
    <div>
      <div className="grid grid-cols-8 gap-2">
        {SWATCHES.map((swatch) => (
          <button
            key={swatch.hex}
            aria-label={swatch.label}
            onClick={() => setPartColor(activePart, swatch.hex)}
            className={cn(
              "aspect-square cursor-pointer rounded-full border transition-transform hover:scale-110",
              current.toLowerCase() === swatch.hex.toLowerCase()
                ? "border-white ring-2 ring-white/40 ring-offset-2 ring-offset-[#0d0d0d]"
                : "border-white/15"
            )}
            style={{ background: swatch.hex }}
          />
        ))}
      </div>

      <label className="mt-3 flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
        <span className="relative h-6 w-6 overflow-hidden rounded-full border border-white/20">
          <input
            type="color"
            value={current}
            onChange={(e) => setPartColor(activePart, e.target.value)}
            className="absolute -inset-2 cursor-pointer"
          />
        </span>
        <span className="text-xs uppercase tracking-wide text-white/50">{current}</span>
        <span className="ml-auto text-[11px] text-white/30">Custom</span>
      </label>
    </div>
  );
}
