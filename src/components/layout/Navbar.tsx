"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Heart, User, ShoppingBag, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/lab", label: "Lab" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "Philosophy" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#090909]/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-6 lg:px-10">
        <Link href="/" onClick={() => setMenuOpen(false)} className="font-display text-xl tracking-[0.08em]">
          AI SNEAKER LAB
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-[13px] uppercase tracking-[0.18em] text-white/60 transition-colors hover:text-white",
                  active && "text-white"
                )}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-2 left-0 h-px w-full bg-white"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-5 text-white/70">
          <button aria-label="Search" className="hidden transition-colors hover:text-white cursor-pointer sm:inline-flex">
            <Search size={17} strokeWidth={1.5} />
          </button>
          <button aria-label="Wishlist" className="hidden transition-colors hover:text-white cursor-pointer sm:inline-flex">
            <Heart size={17} strokeWidth={1.5} />
          </button>
          <button aria-label="Profile" className="hidden transition-colors hover:text-white cursor-pointer sm:inline-flex">
            <User size={17} strokeWidth={1.5} />
          </button>
          <button aria-label="Cart" className="hidden transition-colors hover:text-white cursor-pointer sm:inline-flex">
            <ShoppingBag size={17} strokeWidth={1.5} />
          </button>
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
            className="cursor-pointer transition-colors hover:text-white md:hidden"
          >
            {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-b border-white/[0.06] bg-[#090909] md:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 py-6">
              {LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.1, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "block py-3 font-display text-3xl tracking-wide text-white/60 transition-colors",
                      pathname === link.href && "text-white"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="flex items-center gap-6 border-t border-white/[0.06] px-6 py-5 text-white/50">
              <Search size={18} strokeWidth={1.5} />
              <Heart size={18} strokeWidth={1.5} />
              <User size={18} strokeWidth={1.5} />
              <ShoppingBag size={18} strokeWidth={1.5} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
