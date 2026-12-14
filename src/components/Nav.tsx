import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import type { Navigate, View } from "@/types";
import { SITE } from "@/data/content";
import { Close, Menu as MenuIcon, Wheat } from "./icons";

const LINKS: { id: View; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Menu" },
  { id: "about", label: "Our Story" },
  { id: "order", label: "Custom Orders" },
];

export default function Nav({ view, onNavigate }: { view: View; onNavigate: Navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [view]);

  // Solid bar once scrolled, or on any page other than the dark-image homepage hero
  const solid = scrolled || view !== "home";
  const go = (v: View, h?: string | null) => {
    setOpen(false);
    onNavigate(v, h);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          solid
            ? "border-b border-ink/10 bg-cream/85 text-ink backdrop-blur-md"
            : "bg-transparent text-cream",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
          <button
            onClick={() => go("home")}
            className="flex items-center gap-2.5"
            aria-label="Mira's Cottage Bakery — back to home"
          >
            <span
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
                solid ? "bg-caramel-deep text-cream" : "bg-cream/15 text-cream backdrop-blur-sm",
              )}
            >
              <Wheat className="h-5 w-5" />
            </span>
            <span className="text-left leading-none">
              <span className="block font-display text-xl italic sm:text-2xl">{SITE.shortName}</span>
              <span className="mt-1 block text-[9px] font-extrabold uppercase tracking-[0.32em] opacity-80">
                Cottage Bakery
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={cn("nav-link text-sm font-bold tracking-wide", view === l.id && "active")}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => go("order")}
              className={cn(
                "hidden rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 sm:inline-flex",
                solid ? "bg-caramel-deep text-cream hover:bg-ink" : "bg-cream text-ink hover:bg-apricot",
              )}
            >
              Place an Order
            </button>
            <button
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full md:hidden"
              aria-label="Open menu"
            >
              <MenuIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      {open && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-ink text-cream">
          <div className="flex h-16 items-center justify-between px-5 sm:h-20 sm:px-8">
            <span className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-caramel-deep text-cream">
                <Wheat className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl italic">{SITE.shortName}</span>
            </span>
            <button
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20"
              aria-label="Close menu"
            >
              <Close className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center px-8" aria-label="Mobile">
            {LINKS.map((l, i) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="group flex items-baseline gap-4 border-b border-cream/10 py-4 text-left"
              >
                <span className="font-display text-sm italic text-apricot">0{i + 1}</span>
                <span className="font-display text-4xl transition-colors group-hover:text-apricot sm:text-5xl">
                  {l.label}
                </span>
              </button>
            ))}
          </nav>
          <div className="px-8 pb-10 text-sm leading-relaxed text-cream/60">
            {SITE.address}
            <br />
            {SITE.hours} · {SITE.phone}
          </div>
        </div>
      )}
    </>
  );
}
