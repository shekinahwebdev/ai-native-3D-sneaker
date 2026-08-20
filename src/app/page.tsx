import { Hero } from "@/components/home/Hero";
import { PhilosophyStrip } from "@/components/home/PhilosophyStrip";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { AITeaser } from "@/components/home/AITeaser";

export default function Home() {
  return (
    <>
      <Hero />
      <PhilosophyStrip />
      <GalleryPreview />
      <AITeaser />
    </>
  );
}
