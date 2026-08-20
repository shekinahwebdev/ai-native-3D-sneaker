import { GallerySneaker } from "@/types/sneaker";
import { SneakerCard } from "./SneakerCard";

export function GalleryGrid({ sneakers }: { sneakers: GallerySneaker[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {sneakers.map((s, i) => (
        <SneakerCard key={s.id} sneaker={s} index={i} />
      ))}
    </div>
  );
}
