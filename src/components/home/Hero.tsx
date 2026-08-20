"use client";

import { useMemo, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { useSneakerStore } from "@/lib/store";
import { atmosphereGradient } from "@/lib/three/atmosphere";

const SneakerHero = dynamic(() => import("@/components/three/SneakerHero").then((m) => m.SneakerHero), {
  ssr: false,
});

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const sceneOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  // The hero reads the same design state as the Lab/Gallery (no separate homepage
  // sneaker config) — the atmosphere behind it picks up a whisper of that design's
  // dominant color instead of sitting on a flat page background.
  const upperColor = useSneakerStore((s) => s.parts.upper.color);
  const atmosphere = useMemo(() => atmosphereGradient(upperColor), [upperColor]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col overflow-hidden"
      style={{ background: atmosphere }}
    >
      <div className="grain-vignette z-[5]" />
      <div className="noise-overlay z-[5]" />

      <motion.div
        style={{ y: textY }}
        className="hero-grid relative z-10 min-h-0 flex-1 px-6 pt-28 pb-16 lg:px-10 lg:pt-16 lg:pb-16"
      >
        <div className="[grid-area:heading] select-none">
          <h1
            className="font-display text-[13vw] leading-[0.86] tracking-[-0.025em] text-white sm:text-[10vw] lg:text-[clamp(4.75rem,7vw,7.5rem)]"
          >
            <span className="block">
              <RevealLines text="DESIGN THE" />
            </span>
            <span className="block text-white/25">
              <RevealLines text="FUTURE." delay={0.15} />
            </span>
          </h1>
        </div>

        <motion.div
          style={{ opacity: sceneOpacity }}
          className="[grid-area:canvas] relative h-[55vh] min-h-[420px] w-full sm:h-[60vh] lg:h-full"
        >
          <SneakerHero />
        </motion.div>

        <Reveal delay={0.5} className="[grid-area:desc] max-w-[34rem] lg:mt-8">
          <p className="text-sm leading-relaxed text-white/60 md:text-base">
            An AI-native design studio for footwear. Sculpt materials, tune lighting, and let a
            generative engine name, describe, and style your next icon — rendered in real time.
          </p>
        </Reveal>

        <Reveal delay={0.6} className="[grid-area:cta] mt-6 flex flex-wrap items-center gap-4 lg:mt-9">
          <Link href="/lab">
            <MagneticButton variant="solid">
              Enter the Lab
              <ArrowUpRight size={16} />
            </MagneticButton>
          </Link>
          <Link href="/gallery">
            <MagneticButton variant="outline">Explore Gallery</MagneticButton>
          </Link>
        </Reveal>
      </motion.div>

      <motion.div
        style={{ opacity: scrollHintOpacity }}
        className="pointer-events-none absolute bottom-6 right-6 z-10 flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white/35 lg:right-10"
      >
        Scroll
        <ArrowDownRight size={14} />
      </motion.div>
    </section>
  );
}
