import { Reveal, RevealLines } from "@/components/ui/Reveal";

const PRINCIPLES = [
  {
    n: "01",
    title: "Restraint is a material.",
    body: "We treat empty space, matte black, and a single held color the same way we treat leather or carbon fiber — as a deliberate choice, not an absence.",
  },
  {
    n: "02",
    title: "Generative, not automated.",
    body: "The AI Designer proposes a direction — color, material, story. A person always makes the final call, part by part.",
  },
  {
    n: "03",
    title: "Every part is honest.",
    body: "Ten independently editable parts, real material physics, and lighting studios that don't flatter — they reveal.",
  },
];

export default function AboutPage() {
  return (
    <div className="px-6 pb-28 pt-40 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-white/35">Philosophy</p>
          <h1 className="mt-4 font-display text-[13vw] leading-[0.9] md:text-8xl">
            <RevealLines text="Designed with intelligence, finished by hand." />
          </h1>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-white/50">
            AI Sneaker Lab is an experiment in what a product configurator could feel like if it
            were built with the patience of an atelier and the responsiveness of software. Nothing
            here is a template — every material, light, and word is generated for the piece in
            front of you.
          </p>
        </Reveal>

        <div className="mt-24 flex flex-col gap-16">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1}>
              <div className="flex flex-col gap-3 border-t border-white/10 pt-8 md:flex-row md:gap-10">
                <span className="font-display text-3xl text-white/25 md:w-24">{p.n}</span>
                <div>
                  <h2 className="font-display text-3xl tracking-wide md:text-4xl">{p.title}</h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/45 md:text-base">
                    {p.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
