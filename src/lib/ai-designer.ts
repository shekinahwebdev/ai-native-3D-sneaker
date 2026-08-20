import { EnvironmentId, MaterialId, PartId, SneakerParts, SneakerStory } from "@/types/sneaker";

type Palette = Record<PartId, string>;
type MaterialMap = Partial<Record<PartId, MaterialId>>;

interface Theme {
  id: string;
  keywords: string[];
  environment: EnvironmentId;
  palette: Palette;
  materials: MaterialMap;
  adjectives: string[];
  nouns: string[];
  inspiration: string;
  materialsText: string;
  colorPhilosophy: string;
  audience: string;
  outfit: string;
}

const BASE_MATERIALS: Record<PartId, MaterialId> = {
  upper: "leather",
  tongue: "mesh",
  heel: "leather",
  laces: "canvas",
  sole: "rubber",
  logo: "reflective",
};

const THEMES: Theme[] = [
  {
    id: "futuristic",
    keywords: ["futuristic", "future", "sci-fi", "scifi", "tech", "robot", "android"],
    environment: "cyberpunk",
    palette: {
      upper: "#101114",
      tongue: "#1c2028",
      heel: "#101114",
      laces: "#c9d3de",
      sole: "#e9edf2",
      logo: "#00e5ff",
    },
    materials: { upper: "carbon", tongue: "mesh", laces: "reflective", logo: "reflective" },
    adjectives: ["Nova", "Quantum", "Vector", "Photon", "Ionic", "Neuro"],
    nouns: ["Eclipse", "Circuit", "Pulse", "Drift", "Flux", "Protocol"],
    inspiration:
      "Drawn from near-future mobility concepts and cockpit design — sharp geometry, exposed structure, and a silhouette that reads as engineered rather than stitched.",
    materialsText:
      "A carbon-fiber shell paired with reflective lacing and a mesh tongue for a lightweight, technical build.",
    colorPhilosophy:
      "A near-black chassis punctuated by a single glowing cyan accent — restraint everywhere except the one detail meant to catch light.",
    audience: "Early adopters and designers who want their footwear to look like it shipped from tomorrow.",
    outfit: "Technical black outerwear, tapered trousers, and a single accent piece that echoes the cyan trim.",
  },
  {
    id: "luxury",
    keywords: ["luxury", "premium", "elegant", "boutique", "couture", "gala"],
    environment: "boutique",
    palette: {
      upper: "#171310",
      tongue: "#2a2118",
      heel: "#171310",
      laces: "#d4af7a",
      sole: "#efe6d8",
      logo: "#d4af7a",
    },
    materials: { upper: "leather", tongue: "velvet", laces: "leather", logo: "leather" },
    adjectives: ["Aurum", "Maison", "Regal", "Élan", "Noir", "Atelier"],
    nouns: ["Heritage", "Reserve", "Manor", "Cortez", "Legacy", "Privé"],
    inspiration:
      "Inspired by hand-finished leather goods and old-world ateliers — a sneaker built with the patience of a dress shoe.",
    materialsText: "Full-grain leather upper with a velvet tongue and gold-toned lace hardware.",
    colorPhilosophy: "Espresso and bone with warm gold accents — quiet wealth, not logos.",
    audience: "Collectors who treat sneakers as objects, not just footwear.",
    outfit: "Tailored wool trousers, a cashmere overcoat, and minimal gold jewelry.",
  },
  {
    id: "tokyo",
    keywords: ["tokyo", "japan", "japanese", "shibuya", "harajuku"],
    environment: "neon",
    palette: {
      upper: "#0d0d10",
      tongue: "#1b1b22",
      heel: "#0d0d10",
      laces: "#f2eee6",
      sole: "#f2eee6",
      logo: "#ff2d78",
    },
    materials: { upper: "leather", tongue: "mesh", laces: "canvas", logo: "reflective" },
    adjectives: ["Shinjuku", "Kaen", "Ronin", "Yugen", "Kuro", "Ame"],
    nouns: ["Nightfall", "Neon", "District", "Signal", "Lantern", "Transit"],
    inspiration:
      "Inspired by the layered neon and quiet alleyways of Tokyo at night — dense city energy against restrained monochrome.",
    materialsText: "Matte leather base with mesh ventilation panels and reflective piping.",
    colorPhilosophy: "Near-black base illuminated by a single magenta signal accent, like a shop sign in the rain.",
    audience: "Design-forward urban explorers who move through cities after dark.",
    outfit: "Oversized black techwear jacket, tapered cargo pants, and a crossbody bag.",
  },
  {
    id: "racing",
    keywords: ["ferrari", "racing", "race", "formula", "motorsport", "supercar", "speed"],
    environment: "sunset",
    palette: {
      upper: "#c8102e",
      tongue: "#141416",
      heel: "#141416",
      laces: "#f5f5f5",
      sole: "#f5f5f5",
      logo: "#f5c400",
    },
    materials: { upper: "leather", heel: "carbon", sole: "rubber", laces: "canvas" },
    adjectives: ["Velocity", "Corsa", "Apex", "Redline", "Circuit", "Podium"],
    nouns: ["GT", "Rosso", "Chicane", "Straightaway", "Grid", "Throttle"],
    inspiration:
      "Inspired by endurance racing liveries — high-gloss red, carbon detailing, and a stance built for speed.",
    materialsText: "Gloss leather upper with a carbon-fiber heel counter and a lightweight performance outsole.",
    colorPhilosophy: "Racing red against black and white, with a flash of yellow at the badge — motorsport, distilled.",
    audience: "Enthusiasts who want the energy of the track in a walkable object.",
    outfit: "A fitted bomber jacket, dark denim, and a chronograph watch.",
  },
  {
    id: "space",
    keywords: ["astronaut", "space", "nasa", "cosmos", "orbit", "moon", "mars"],
    environment: "night",
    palette: {
      upper: "#eef1f4",
      tongue: "#c7ced6",
      heel: "#eef1f4",
      laces: "#eef1f4",
      sole: "#101216",
      logo: "#ff6a3d",
    },
    materials: { upper: "reflective", heel: "carbon", tongue: "mesh", laces: "reflective" },
    adjectives: ["Orbital", "Lunar", "Zero-G", "Aphelion", "Capsule", "Ascent"],
    nouns: ["Voyager", "Horizon", "Module", "Tether", "Perigee", "Nebula"],
    inspiration:
      "Inspired by EVA suit engineering — insulated panels, exposed fasteners, and hardware built to survive extremes.",
    materialsText: "Reflective thermal fabric with a carbon heel shell and pressurized-look seaming.",
    colorPhilosophy: "Suit-white and visor-black with a high-visibility orange accent for identification at a distance.",
    audience: "Explorers and engineers who want gear that looks mission-rated.",
    outfit: "A minimal white technical jacket, grey utility trousers, and matte black accessories.",
  },
  {
    id: "apple",
    keywords: ["apple", "minimal", "minimalist", "clean", "iphone", "product design"],
    environment: "minimalWhite",
    palette: {
      upper: "#f2f2f0",
      tongue: "#e8e8e6",
      heel: "#f2f2f0",
      laces: "#ffffff",
      sole: "#ffffff",
      logo: "#b9bdc4",
    },
    materials: { upper: "knit", tongue: "mesh", laces: "canvas", logo: "reflective" },
    adjectives: ["Pure", "Studio", "Form", "Silo", "Grain", "Axis"],
    nouns: ["One", "Air", "Mono", "Line", "Edition", "Sequence"],
    inspiration:
      "Inspired by unibody product design — a single continuous surface with no visible seams or excess ornament.",
    materialsText: "Seamless knit upper on a bright, injection-molded sole unit.",
    colorPhilosophy: "Almost entirely off-white and silver — color removed until only form remains.",
    audience: "People who read release notes and own one of everything in white.",
    outfit: "A plain white tee, light grey trousers, and nothing else competing for attention.",
  },
  {
    id: "nature",
    keywords: ["nature", "earth", "forest", "organic", "eco", "sustainable", "green"],
    environment: "daylight",
    palette: {
      upper: "#4a5d43",
      tongue: "#6b7a5e",
      heel: "#3c4a36",
      laces: "#d8cdb0",
      sole: "#efe9da",
      logo: "#efe9da",
    },
    materials: { upper: "suede", tongue: "knit", laces: "canvas", heel: "suede" },
    adjectives: ["Terra", "Grove", "Moss", "Fern", "Canopy", "Root"],
    nouns: ["Trail", "Bloom", "Reserve", "Wildwood", "Basin", "Thicket"],
    inspiration: "Inspired by forest canopies and undyed natural fiber — a sneaker that looks grown, not manufactured.",
    materialsText: "Suede and canvas from low-impact tanning processes, finished with a knit tongue.",
    colorPhilosophy: "Moss, bark, and bone — a palette lifted directly from a forest floor.",
    audience: "People who care where their materials come from as much as how they look.",
    outfit: "Raw denim, an undyed linen shirt, and a canvas tote.",
  },
  {
    id: "stealth",
    keywords: ["stealth", "black", "monochrome", "tactical", "military", "blackout"],
    environment: "night",
    palette: {
      upper: "#0a0a0b",
      tongue: "#0a0a0b",
      heel: "#0a0a0b",
      laces: "#0a0a0b",
      sole: "#121214",
      logo: "#1c1c1f",
    },
    materials: { upper: "leather", sole: "rubber", tongue: "mesh", laces: "canvas" },
    adjectives: ["Shadow", "Recon", "Onyx", "Blackout", "Umbra", "Void"],
    nouns: ["Phantom", "Ops", "Silhouette", "Nightwalk", "Ghost", "Umbra"],
    inspiration: "Inspired by tactical gear — every panel tonal, texture doing the work color usually does.",
    materialsText: "Matte leather and rubber in a single tone, differentiated only by finish and texture.",
    colorPhilosophy: "Total blackout. Depth comes from matte-versus-gloss contrast, not hue.",
    audience: "Anyone who wants presence without a single loud color.",
    outfit: "All-black technical layers with no visible branding.",
  },
  {
    id: "ocean",
    keywords: ["ocean", "sea", "wave", "aqua", "marine", "coastal"],
    environment: "daylight",
    palette: {
      upper: "#12384a",
      tongue: "#1c5670",
      heel: "#0d2c3a",
      laces: "#eef6f6",
      sole: "#eef6f6",
      logo: "#5fd0e0",
    },
    materials: { upper: "mesh", tongue: "mesh", laces: "canvas", heel: "knit" },
    adjectives: ["Tidal", "Cobalt", "Marina", "Current", "Reef", "Fathom"],
    nouns: ["Wave", "Drift", "Horizon", "Shoreline", "Depth", "Swell"],
    inspiration: "Inspired by deep-water gradients — dark teal at the base fading toward foam white at the sole.",
    materialsText: "Breathable mesh and recycled knit built for warm-weather wear near the water.",
    colorPhilosophy: "Deep cobalt to sea-foam white, with a single bright aqua accent like light through water.",
    audience: "Coastal dwellers and warm-weather travelers.",
    outfit: "Linen shorts, a lightweight popover shirt, and sunglasses.",
  },
  {
    id: "signature",
    keywords: [],
    environment: "studio",
    palette: {
      upper: "#111113",
      tongue: "#3a3d42",
      heel: "#111113",
      laces: "#eae6dd",
      sole: "#eae6dd",
      logo: "#3c6dff",
    },
    materials: {},
    adjectives: ["Nova", "Midnight", "Velocity", "Solace", "Cadence", "Axis"],
    nouns: ["Eclipse", "Phantom", "Pulse", "Reverie", "Vantage", "Meridian"],
    inspiration: "A balanced studio design — engineered proportions with no single loud gesture.",
    materialsText: "Leather upper, rubber sole unit, and a mesh tongue for everyday comfort.",
    colorPhilosophy: "Onyx and bone with a single electric-blue signal accent.",
    audience: "Anyone who wants a considered, wearable default.",
    outfit: "Tailored black trousers and a crisp white shirt.",
  },
];

const COLOR_WORDS: Record<string, string> = {
  red: "#c8102e",
  crimson: "#c22b3a",
  blue: "#3c6dff",
  navy: "#1b2a5e",
  green: "#1f8f5f",
  emerald: "#1f8f5f",
  black: "#0d0d0f",
  white: "#f2f2f0",
  gold: "#c9a24b",
  silver: "#b9bdc4",
  chrome: "#dfe3e6",
  purple: "#6f4bd1",
  violet: "#6f4bd1",
  pink: "#e2a1b0",
  magenta: "#e01e8f",
  orange: "#e08a2c",
  yellow: "#f5c400",
  cyan: "#22d1e0",
  teal: "#1c5670",
  brown: "#5a3f2d",
  beige: "#e7d9bd",
  grey: "#3a3d42",
  gray: "#3a3d42",
};

const MATERIAL_WORDS: MaterialId[] = [
  "leather",
  "suede",
  "mesh",
  "canvas",
  "knit",
  "carbon",
  "reflective",
  "rubber",
  "velvet",
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function hasWord(text: string, word: string): boolean {
  // Leading boundary only, so plurals/suffixes still match ("astronaut" in
  // "astronauts") while a word embedded mid-token doesn't ("red" in "inspired").
  return new RegExp(`\\b${word}`, "i").test(text);
}

function scoreTheme(theme: Theme, prompt: string): number {
  return theme.keywords.reduce((score, kw) => (hasWord(prompt, kw) ? score + 1 : score), 0);
}

export function generateFromPrompt(prompt: string): {
  parts: SneakerParts;
  environment: EnvironmentId;
  story: SneakerStory;
} {
  const clean = prompt.toLowerCase();
  let best = THEMES[THEMES.length - 1];
  let bestScore = 0;
  for (const theme of THEMES) {
    const s = scoreTheme(theme, clean);
    if (s > bestScore) {
      bestScore = s;
      best = theme;
    }
  }

  const overrideColor = Object.keys(COLOR_WORDS).find((word) => hasWord(clean, word));
  const overrideMaterial = MATERIAL_WORDS.find((m) => hasWord(clean, m));

  const parts = {} as SneakerParts;
  (Object.keys(BASE_MATERIALS) as PartId[]).forEach((partId) => {
    const color = best.palette[partId];
    const material = best.materials[partId] ?? BASE_MATERIALS[partId];
    parts[partId] = { color, material };
  });

  if (overrideColor) {
    const hex = COLOR_WORDS[overrideColor];
    parts.upper = { ...parts.upper, color: hex };
    parts.heel = { ...parts.heel, color: hex };
  }
  if (overrideMaterial) {
    parts.upper = { ...parts.upper, material: overrideMaterial };
  }

  const name = `${pick(best.adjectives)} ${pick(best.nouns)}`;

  const story: SneakerStory = {
    name,
    inspiration: best.inspiration,
    materials: best.materialsText,
    colorPhilosophy: best.colorPhilosophy,
    audience: best.audience,
    outfit: best.outfit,
  };

  return { parts, environment: best.environment, story };
}

export const PROMPT_SUGGESTIONS = [
  "Make it futuristic.",
  "Create a luxury sneaker inspired by Tokyo.",
  "Make it look like Ferrari.",
  "Design a sneaker for astronauts.",
  "Create something Apple would release.",
  "Give me a stealth blackout colorway.",
  "Inspired by the ocean at dawn.",
];
