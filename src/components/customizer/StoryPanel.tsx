"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { useSneakerStore } from "@/lib/store";

const FIELDS: { key: "inspiration" | "materials" | "colorPhilosophy" | "audience" | "outfit"; label: string }[] = [
  { key: "inspiration", label: "Design Inspiration" },
  { key: "materials", label: "Materials" },
  { key: "colorPhilosophy", label: "Color Philosophy" },
  { key: "audience", label: "Target Audience" },
  { key: "outfit", label: "Recommended Outfit" },
];

export function StoryPanel() {
  const story = useSneakerStore((s) => s.story);

  if (!story) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-white/10 px-4 py-10 text-center">
        <BookOpen size={20} className="text-white/25" />
        <p className="text-xs text-white/35">
          Generate a design with the AI Designer to reveal its name and story.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      key={story.name}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-5"
    >
      <div>
        <span className="text-[10px] uppercase tracking-[0.22em] text-white/30">One of one</span>
        <h3 className="font-display text-3xl tracking-wide">{story.name}</h3>
      </div>

      <div className="flex flex-col gap-4">
        {FIELDS.map((field) => (
          <div key={field.key}>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">{field.label}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/65">{story[field.key]}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
