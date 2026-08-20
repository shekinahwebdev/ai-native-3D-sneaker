<div align="center">

# AI Sneaker Lab

### Design the future of footwear in real time.

An AI-native 3D sneaker studio for exploring materials, color, lighting, and design stories.

![AI Sneaker Lab hero](public/hero.png)

</div>

## What it does

AI Sneaker Lab turns a sneaker concept into an interactive product study. Start with the shared 3D model, customize each part, change the lighting environment, or describe a direction and let the local design engine generate a complete configuration.

- **3D Lab** - Rotate and inspect the sneaker while editing its upper, tongue, heel, laces, sole, and logo.
- **Material and color controls** - Apply materials such as leather, carbon, mesh, velvet, knit, suede, canvas, rubber, and reflective fabric.
- **AI Designer** - Translate prompts such as “a sneaker for astronauts” into palette, materials, environment, and a generated design story.
- **Lighting studios** - Preview designs in cinematic, neon, cyberpunk, boutique, sunset, daylight, and other environments.
- **Collection archive** - Browse generated concepts and open a piece in the Lab as a starting point.
- **Design philosophy** - Read the principles behind the project: restraint, human judgment, and honest materials.

## Getting started

### Requirements

- Node.js 20 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
npm run start
```

## Routes

| Route      | Purpose                                                    |
| ---------- | ---------------------------------------------------------- |
| `/`        | Interactive hero, collection preview, and AI prompt teaser |
| `/lab`     | Full sneaker customizer and 3D viewer                      |
| `/gallery` | Browse the generated sneaker collection                    |
| `/about`   | Project philosophy and design principles                   |

## Tech stack

- [Next.js](https://nextjs.org/) 16 with the App Router
- [React](https://react.dev/) 19 and TypeScript
- [React Three Fiber](https://r3f.docs.pmnd.rs/) and [Three.js](https://threejs.org/) for the 3D viewer
- [Drei](https://github.com/pmndrs/drei) for scene helpers, environments, controls, and shadows
- [Framer Motion](https://motion.dev/) for transitions and scroll interactions
- [Zustand](https://zustand.docs.pmnd.rs/) for shared sneaker configuration state
- Tailwind CSS 4 for styling

## Project structure

```text
public/models/       3D sneaker assets
src/app/             App Router pages and global styles
src/components/      UI, home, gallery, customizer, and Three.js components
src/data/             Colors, materials, parts, environments, and gallery data
src/lib/              Store, default configuration, AI designer, and Three.js helpers
src/types/            Shared sneaker domain types
```

## Available scripts

```bash
npm run dev    # Start the development server
npm run lint   # Run ESLint
npm run build  # Create a production build
npm run start  # Serve the production build
```

## Notes

The AI Designer currently runs locally from the theme and prompt definitions in `src/lib/ai-designer.ts`; no external AI API key is required. The 3D experience uses the sneaker model in `public/models/` and renders client-side because WebGL is not available during server rendering.
