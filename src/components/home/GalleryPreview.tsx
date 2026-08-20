import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GALLERY } from "@/data/gallery";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Reveal } from "@/components/ui/Reveal";

export function GalleryPreview() {
  return (
    <section className="relative border-t border-white/[0.06] px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <h2 className="font-display text-5xl tracking-wide md:text-6xl">The Collection</h2>
            <p className="mt-3 max-w-md text-sm text-white/45">
              A rotating archive of AI-generated one-of-ones. Open any piece in the Lab to make it
              yours.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors"
            >
              View all
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14">
          <GalleryGrid sneakers={GALLERY.slice(0, 3)} />
        </div>
      </div>
    </section>
  );
}
