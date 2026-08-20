import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-6 py-14 lg:px-10">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl tracking-[0.08em]">AI SNEAKER LAB</p>
          <p className="mt-3 max-w-sm text-sm text-white/40">
            An experimental studio for AI-designed footwear. Every silhouette is generated,
            customized, and rendered in real time.
          </p>
        </div>

        <div className="flex gap-16 text-sm">
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.2em] text-white/30">Explore</span>
            <Link href="/lab" className="text-white/60 hover:text-white transition-colors">
              Lab
            </Link>
            <Link href="/gallery" className="text-white/60 hover:text-white transition-colors">
              Gallery
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.2em] text-white/30">Studio</span>
            <span className="text-white/60">Press</span>
            <span className="text-white/60">Careers</span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1600px] items-center justify-between text-xs text-white/25">
        <span>© {new Date().getFullYear()} AI Sneaker Lab. All rights reserved.</span>
        <span>Designed with intelligence.</span>
      </div>
    </footer>
  );
}
