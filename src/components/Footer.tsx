import type { Navigate } from "@/types";
import { SITE } from "@/data/content";
import { ArrowUp, Clock, Facebook, Instagram, Mail, MapPin, Phone, Wheat } from "./icons";

export default function Footer({ onNavigate }: { onNavigate: Navigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <span className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-caramel-deep text-cream">
                <Wheat className="h-5 w-5" />
              </span>
              <span className="leading-none">
                <span className="block font-display text-2xl italic">{SITE.shortName}</span>
                <span className="mt-1 block text-[9px] font-extrabold uppercase tracking-[0.32em] text-cream/70">
                  Cottage Bakery
                </span>
              </span>
            </span>
            <p className="mt-6 max-w-sm leading-relaxed text-cream/70">
              {SITE.tagline} {SITE.storySnippet}
            </p>
            <div className="mt-7 flex gap-3">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-all duration-300 hover:border-cream hover:bg-cream hover:text-ink"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-all duration-300 hover:border-cream hover:bg-cream hover:text-ink"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-2">
            <h3 className="footer-h">Explore</h3>
            <ul className="space-y-2.5 text-sm font-semibold text-cream/75">
              {(
                [
                  ["home", "Home"],
                  ["menu", "Menu"],
                  ["about", "Our Story"],
                  ["order", "Custom Orders"],
                ] as const
              ).map(([id, label]) => (
                <li key={id}>
                  <button onClick={() => onNavigate(id)} className="transition-colors hover:text-apricot">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div className="md:col-span-2">
            <h3 className="footer-h">Visit</h3>
            <ul className="space-y-3 text-sm leading-relaxed text-cream/75">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-apricot" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-apricot" />
                <span>{SITE.hours}</span>
              </li>
            </ul>
          </div>

          {/* Order & connect */}
          <div className="md:col-span-3">
            <h3 className="footer-h">Order & connect</h3>
            <ul className="space-y-3 text-sm text-cream/75">
              <li>
                <a href={`tel:${SITE.phone}`} className="flex gap-2.5 transition-colors hover:text-apricot">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-apricot" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex gap-2.5 transition-colors hover:text-apricot">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-apricot" />
                  {SITE.email}
                </a>
              </li>
            </ul>
            <button
              onClick={() => onNavigate("order")}
              className="mt-6 rounded-full bg-cream px-6 py-3 text-sm font-bold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-apricot"
            >
              Place a Custom Order
            </button>
            <p className="mt-4 text-xs leading-relaxed text-cream/45">
              Ordering &amp; menu management: Toast Systems [integration placeholder — set URL in
              content.ts].
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/50 sm:flex-row">
          <p>
            © {year} {SITE.name} · {SITE.city}
          </p>
          <p className="italic">Fresh from the oven, made with care. [Content placeholders — edit in content.ts]</p>
          <button
            onClick={() => onNavigate("home")}
            className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.16em] transition-colors hover:text-apricot"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
