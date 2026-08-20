"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Loader2 } from "lucide-react";
import { generateFromPrompt, PROMPT_SUGGESTIONS } from "@/lib/ai-designer";
import { useSneakerStore } from "@/lib/store";

export function AIDesignerPanel({ onGenerated }: { onGenerated?: () => void }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const applyFullConfig = useSneakerStore((s) => s.applyFullConfig);
  const setStory = useSneakerStore((s) => s.setStory);

  const runPrompt = (value: string) => {
    const query = value.trim();
    if (!query || loading) return;
    setLoading(true);
    setPrompt(query);
    window.setTimeout(() => {
      const result = generateFromPrompt(query);
      applyFullConfig({ parts: result.parts, environment: result.environment });
      setStory(result.story);
      setLoading(false);
      onGenerated?.();
    }, 900);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-white/50">
        <Sparkles size={14} />
        <p className="text-xs leading-relaxed">
          Describe a mood, place, or reference. The engine will restyle every part and write the
          story.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runPrompt(prompt);
        }}
        className="relative"
      >
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. Design a sneaker for astronauts."
          rows={3}
          className="w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:border-white/30 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-opacity disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
        >
          <AnimatePresence mode="wait" initial={false}>
            {loading ? (
              <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Loader2 size={14} className="animate-spin" />
              </motion.span>
            ) : (
              <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ArrowRight size={14} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        {PROMPT_SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => runPrompt(s)}
            disabled={loading}
            className="cursor-pointer rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-white/45 transition-colors hover:border-white/30 hover:text-white disabled:opacity-40"
          >
            {s}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3"
          >
            <div className="flex items-center gap-2 text-xs text-white/50">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3c6dff] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3c6dff]" />
              </span>
              Synthesizing colorways, materials, and design story…
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
