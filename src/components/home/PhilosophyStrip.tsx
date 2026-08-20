import { Reveal, RevealLines } from "@/components/ui/Reveal";

const PILLARS = [
  {
    index: "01",
    title: "Explore",
    body: "Rotate, zoom, and inspect every silhouette in real time — exploded, wireframe, or fully transparent.",
  },
  {
    index: "02",
    title: "Customize",
    body: "Recolor and re-material six independent sections, from the sole to the laces, with realistic finishes.",
  },
  {
    index: "03",
    title: "Generate",
    body: "Describe a feeling, a place, a machine. The engine writes the name, the story, and the palette.",
  },
];

const MARQUEE_WORDS = [
  "LEATHER",
  "SUEDE",
  "CARBON FIBER",
  "KNIT",
  "REFLECTIVE",
  "MESH",
  "VELVET",
  "RUBBER",
  "CANVAS",
];

export function PhilosophyStrip() {
  return (
    <section className="relative border-t border-white/[0.06] py-28 px-6 lg:px-10">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <p className="max-w-3xl font-display text-[7vw] leading-[0.95] text-balance md:text-[4.2vw]">
            <RevealLines text="Every pixel has a purpose. Every material tells a story." />
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.index} delay={i * 0.1}>
              <div className="border-t border-white/10 pt-6">
                <span className="text-xs tracking-[0.2em] text-white/30">{pillar.index}</span>
                <h3 className="mt-4 font-display text-2xl tracking-wide">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/45">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-24 overflow-hidden border-y border-white/[0.06] py-6">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, i) => (
            <span key={i} className="font-display text-3xl text-white/15 md:text-5xl">
              {word} <span className="text-white/5">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
