"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GallerySneaker } from "@/types/sneaker";
import { ENVIRONMENTS } from "@/data/environments";
import { MATERIALS } from "@/data/materials";
import { useSneakerStore } from "@/lib/store";

const SneakerPreview = dynamic(
  () => import("@/components/three/SneakerPreview").then((m) => m.SneakerPreview),
  { ssr: false }
);

export function SneakerCard({ sneaker, index = 0 }: { sneaker: GallerySneaker; index?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const router = useRouter();
  const applyFullConfig = useSneakerStore((s) => s.applyFullConfig);
  const setStory = useSneakerStore((s) => s.setStory);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 22 });
  const sry = useSpring(ry, { stiffness: 220, damping: 22 });
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const env = ENVIRONMENTS[sneaker.environment];
  const materials = Array.from(new Set(Object.values(sneaker.parts).map((p) => MATERIALS[p.material].label))).slice(
    0,
    3
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * 14);
    rx.set((0.5 - py) * 10);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
    setHovered(false);
  };

  const glow = useTransform([glowX, glowY], ([gx, gy]: number[]) => `radial-gradient(320px circle at ${gx}% ${gy}%, ${env.accent}22, transparent 70%)`);

  const openInLab = () => {
    applyFullConfig({ parts: sneaker.parts, environment: sneaker.environment });
    setStory(sneaker.story);
    router.push("/lab");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        onClick={openInLab}
        style={{ rotateX: srx, rotateY: sry }}
        whileHover={{ y: -8 }}
        className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0d0d0d] p-6 transition-colors duration-300 hover:border-white/20"
      >
        <motion.div style={{ backgroundImage: glow }} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div
          className="relative aspect-[4/3] overflow-hidden rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]"
          style={{ background: `radial-gradient(120% 100% at 50% 20%, ${env.accent}14, #050505 70%)` }}
        >
          <SneakerPreview
            parts={sneaker.parts}
            environment={sneaker.environment}
            hovered={hovered}
            className="h-full w-full"
          />
        </div>

        <div className="relative mt-6 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl tracking-wide">{sneaker.story.name}</h3>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/35">{materials.join(" · ")}</p>
          </div>
          <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all duration-300 group-hover:border-white/40 group-hover:text-white group-hover:rotate-45">
            <ArrowUpRight size={15} />
          </div>
        </div>

        <p className="relative mt-3 line-clamp-2 text-sm leading-relaxed text-white/40">
          {sneaker.story.inspiration}
        </p>

        <div className="relative mt-5 flex items-center gap-2">
          {(["upper", "sole", "logo"] as const).map((p) => (
            <span
              key={p}
              className="h-4 w-4 rounded-full border border-white/20"
              style={{ background: sneaker.parts[p].color }}
            />
          ))}
          <span className="ml-1 text-[11px] uppercase tracking-[0.16em] text-white/30">{env.label}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
