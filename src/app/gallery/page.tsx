import { GALLERY } from "@/data/gallery";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Reveal } from "@/components/ui/Reveal";

export default function GalleryPage() {
  return (
    <div className="px-6 pb-28 pt-36 lg:px-10">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-white/35">Archive</p>
          <h1 className="mt-3 font-display text-6xl tracking-wide md:text-8xl">The Collection</h1>
          <p className="mt-5 max-w-xl text-sm text-white/45 md:text-base">
            Every silhouette here began as a prompt. Open any piece to inspect it in the Lab, or
            use it as a starting point for your own.
          </p>
        </Reveal>

        <div className="mt-16">
          <GalleryGrid sneakers={GALLERY} />
        </div>
      </div>
    </div>
  );
}
