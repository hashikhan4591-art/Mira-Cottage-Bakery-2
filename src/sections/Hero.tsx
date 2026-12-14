import { IMG } from "@/assets/images";
import { SITE } from "@/data/content";
import type { Navigate } from "@/types";
import Reveal from "@/components/Reveal";
import { Btn, Eyebrow } from "@/components/ui";
import { ArrowDown, Asterisk, Wheat } from "@/components/icons";

export function Hero({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <section className="relative flex min-h-svh items-end overflow-hidden bg-ink text-cream">
      <img
        src={IMG.hero}
        alt="Fresh artisan sourdough loaves on a rustic wooden counter in the bakery"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/40 to-ink/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />

      {/* Rotating stamp */}
      <div className="absolute right-8 top-28 z-10 hidden text-cream/90 lg:block xl:right-16 xl:top-32">
        <div className="relative h-36 w-36">
          <svg viewBox="0 0 200 200" className="spin-slow h-full w-full">
            <defs>
              <path
                id="stamp-circle"
                d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
                fill="none"
              />
            </defs>
            <text fill="currentColor" fontSize="14.5" letterSpacing="4.5">
              <textPath href="#stamp-circle">
                FRESH FROM THE OVEN · SAN MARCOS TX · EST. {SITE.founded} ·
              </textPath>
            </text>
          </svg>
          <Wheat className="absolute inset-0 m-auto h-8 w-8 text-apricot" />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-40 sm:px-8 md:pb-20">
        <Reveal>
          <Eyebrow dark>
            {SITE.name} — {SITE.city}
          </Eyebrow>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(3.4rem,9vw,7.5rem)] font-light leading-[0.98] tracking-tight">
            Good things <em className="italic text-apricot">rise</em> with time.
          </h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
            Small-batch breads, buttery pastries and celebration cakes — baked by hand in our San Marcos
            cottage kitchen, and made to be shared around your table.
          </p>
        </Reveal>
        <Reveal delay={360} className="mt-9 flex flex-wrap items-center gap-4">
          <Btn variant="cream" onClick={() => onNavigate("menu")}>
            Explore the Menu
          </Btn>
          <Btn variant="outlineLight" onClick={() => onNavigate("order")}>
            Place a Custom Order
          </Btn>
        </Reveal>
        <Reveal delay={480}>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cream/20 pt-6 text-[13px] font-semibold tracking-wide text-cream/75">
            <span>{SITE.hours}</span>
            <span className="hidden md:inline">{SITE.address}</span>
            <span className="flex items-center gap-2">
              Scroll <ArrowDown className="h-4 w-4 animate-bounce" />
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const MARQUEE_ITEMS = [
  "Small-batch breads",
  "Butter pastries",
  "Celebration cakes",
  "Custom orders",
  "Seasonal specials",
  "Made in San Marcos, Texas",
];

export function Marquee() {
  const Row = () => (
    <div className="flex items-center gap-10 pr-10">
      {MARQUEE_ITEMS.map((t) => (
        <span key={t} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-display text-xl italic text-ink/75 md:text-2xl">{t}</span>
          <Asterisk className="h-4 w-4 shrink-0 text-caramel" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee overflow-hidden border-y border-ink/10 bg-sand py-5" aria-hidden="true">
      <div className="marquee-track flex w-max">
        <Row />
        <Row />
      </div>
    </div>
  );
}
