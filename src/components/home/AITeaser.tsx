"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { generateFromPrompt, PROMPT_SUGGESTIONS } from "@/lib/ai-designer";
import { useSneakerStore } from "@/lib/store";

export function AITeaser() {
  const [prompt, setPrompt] = useState("");
  const router = useRouter();
  const applyFullConfig = useSneakerStore((s) => s.applyFullConfig);
  const setStory = useSneakerStore((s) => s.setStory);

  const runPrompt = (value: string) => {
    const query = value.trim();
    if (!query) return;
    const result = generateFromPrompt(query);
    applyFullConfig({ parts: result.parts, environment: result.environment });
    setStory(result.story);
    router.push("/lab?ai=1");
  };

  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] px-6 py-28 lg:px-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #3c6dff, transparent 65%)" }}
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/50">
            <Sparkles size={13} />
            AI Sneaker Designer
          </div>
          <h2 className="font-display text-5xl leading-[0.95] tracking-wide md:text-7xl">
            Describe it. Watch it appear.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm text-white/45 md:text-base">
            Type a mood, a place, a machine — the engine translates it into color, material, and a
            complete design story.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              runPrompt(prompt);
            }}
            className="glass-panel mx-auto mt-10 flex max-w-xl items-center gap-2 rounded-full p-2 pl-6"
          >
            <input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Design a sneaker for astronauts…"
              className="w-full bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none"
            />
            <MagneticButton type="submit" variant="solid" className="shrink-0 px-5 py-2.5">
              Generate
              <ArrowRight size={14} />
            </MagneticButton>
          </form>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {PROMPT_SUGGESTIONS.slice(0, 4).map((s) => (
              <button
                key={s}
                onClick={() => runPrompt(s)}
                className="cursor-pointer rounded-full border border-white/10 px-4 py-2 text-xs text-white/50 transition-colors hover:border-white/30 hover:text-white"
              >
                {s}
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
