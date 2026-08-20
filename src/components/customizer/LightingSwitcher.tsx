"use client";

import { cn } from "@/lib/utils";
import { useSneakerStore } from "@/lib/store";
import { ENVIRONMENT_LIST } from "@/data/environments";

export function LightingSwitcher() {
  const environment = useSneakerStore((s) => s.environment);
  const setEnvironment = useSneakerStore((s) => s.setEnvironment);

  return (
    <div className="grid grid-cols-2 gap-2.5">
      {ENVIRONMENT_LIST.map((env) => {
        const active = environment === env.id;
        return (
          <button
            key={env.id}
            onClick={() => setEnvironment(env.id)}
            className={cn(
              "group relative overflow-hidden rounded-xl border px-3 py-4 text-left transition-all cursor-pointer",
              active ? "border-white/50" : "border-white/[0.06] hover:border-white/25"
            )}
            style={{ background: `linear-gradient(135deg, ${env.background}, #050505)` }}
          >
            <span
              className="absolute -right-4 -top-4 h-14 w-14 rounded-full opacity-40 blur-xl transition-opacity group-hover:opacity-70"
              style={{ background: env.accent }}
            />
            <span className="relative block text-xs font-medium tracking-wide text-white">{env.label}</span>
            <span
              className="relative mt-2 block h-1.5 w-8 rounded-full"
              style={{ background: env.accent }}
            />
          </button>
        );
      })}
    </div>
  );
}
