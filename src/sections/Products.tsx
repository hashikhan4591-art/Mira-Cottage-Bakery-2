import { IMG } from "@/assets/images";
import { FEATURED, SEASONAL } from "@/data/content";
import type { Navigate } from "@/types";
import { cn } from "@/utils/cn";
import Reveal from "@/components/Reveal";
import { Btn, Eyebrow, SectionHead } from "@/components/ui";
import { ArrowRight } from "@/components/icons";

/** Featured products — large editorial alternating rows. Edit via `featured: true` in content.ts. */
export function Featured({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <section id="featured" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHead
              eyebrow="Featured"
              title={
                <>
                  This week at <em className="italic text-caramel-deep">the counter</em>
                </>
              }
              sub="A few things we can't stop baking — [choose featured items in content.ts]."
            />
          </Reveal>
          <Reveal delay={150}>
            <button
              onClick={() => onNavigate("menu")}
              className="group inline-flex items-center gap-2 border-b border-ink/20 pb-1.5 text-sm font-extrabold uppercase tracking-[0.18em] text-ink transition-colors hover:border-caramel-deep hover:text-caramel-deep"
            >
              Full menu
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>

        <div className="mt-8">
          {FEATURED.map((p, i) => (
            <article
              key={p.id}
              className="grid items-center gap-8 border-t border-ink/10 py-10 md:py-14 lg:grid-cols-12 lg:gap-12"
            >
              <Reveal className={cn("lg:col-span-7", i % 2 === 1 && "lg:order-2")}>
                <div className="group relative overflow-hidden rounded-[1.75rem]">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {p.tag && (
                    <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink backdrop-blur">
                      {p.tag}
                    </span>
                  )}
                </div>
              </Reveal>
              <Reveal delay={120} className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-1")}>
                <p className="font-display text-lg italic text-caramel">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-3xl tracking-tight text-ink md:text-4xl">{p.name}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-cocoa">{p.desc}</p>
                <div className="mt-6 flex flex-wrap items-center gap-6">
                  <span className="font-display text-2xl text-caramel-deep">{p.price}</span>
                  <button
                    onClick={() => onNavigate("order", null, p.name)}
                    className="group inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.18em] text-ink transition-colors hover:text-caramel-deep"
                  >
                    Add to my order
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Seasonal favorites — dark horizontal rail. Update items via `seasonal: true` in content.ts. */
export function Seasonal({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <section id="seasonal" className="bg-ink py-24 text-cream md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHead
              dark
              eyebrow="Seasonal favorites"
              title={
                <>
                  Only for <em className="italic text-apricot">a little while</em>
                </>
              }
              sub="Our rotating seasonal menu — [current season, e.g. “Fall”]. Add, remove or swap items anytime in content.ts."
            />
          </Reveal>
          <Reveal delay={120}>
            <span className="hidden text-sm font-bold uppercase tracking-[0.2em] text-cream/50 md:inline">
              Scroll / drag →
            </span>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0">
            {SEASONAL.map((p) => (
              <article
                key={p.id}
                className="group w-[80%] shrink-0 snap-start overflow-hidden rounded-3xl border border-cream/10 bg-cream/[0.06] transition-colors duration-300 hover:border-apricot/40 sm:w-[46%] lg:w-[31.5%]"
              >
                <div className="overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="rounded-full bg-apricot/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-apricot">
                    Seasonal
                  </span>
                  <h3 className="mt-4 font-display text-2xl">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/65">{p.desc}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-display text-xl text-apricot">{p.price}</span>
                    <button
                      onClick={() => onNavigate("order", null, p.name)}
                      className="text-xs font-extrabold uppercase tracking-[0.16em] text-cream/80 underline-offset-4 transition-colors hover:text-apricot hover:underline"
                    >
                      Order →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal delay={220} className="mt-8">
          <Btn variant="outlineLight" onClick={() => onNavigate("menu")}>
            Browse the full menu
          </Btn>
        </Reveal>
      </div>
    </section>
  );
}

/** Custom orders — major conversion section. */
export function CustomCTA({ onNavigate }: { onNavigate: Navigate }) {
  const chips = [
    "Custom celebration cakes",
    "Cupcake & cookie boxes",
    "Pastry platters for events",
    "Breads for gatherings — [add more]",
  ];
  const steps = [
    "Tell us what you're dreaming up",
    "We confirm details, flavors & price",
    "Pick up in San Marcos — [pickup details]",
  ];
  return (
    <section id="custom" className="bg-sand py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-[1.75rem]">
            <img
              src={IMG.weddingCake}
              alt="A custom white celebration cake decorated with fresh flowers"
              loading="lazy"
              className="aspect-[4/4.4] w-full object-cover"
            />
          </div>
          <div className="absolute inset-x-5 bottom-5 flex flex-wrap gap-2 rounded-2xl bg-ink/85 p-4 backdrop-blur md:inset-x-8">
            {chips.map((t) => (
              <span
                key={t}
                className="rounded-full border border-cream/20 px-3 py-1 text-[11px] font-bold text-cream/90"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>Custom orders</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
              Tell us about <em className="italic text-caramel-deep">your moment</em>.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cocoa">
              Weddings, birthdays, office Fridays, “just because” — if it deserves cake (or a very good
              loaf), we'd love to bake it for you. Send an inquiry and Mira will reply personally with
              ideas and pricing.
            </p>
          </Reveal>
          <Reveal delay={280}>
            <ol className="mt-8 space-y-4">
              {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm italic text-cream">
                    {i + 1}
                  </span>
                  <span className="font-semibold text-ink">{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={360} className="mt-10 flex flex-wrap gap-4">
            <Btn variant="caramel" onClick={() => onNavigate("order")}>
              Start a custom order
            </Btn>
            <Btn variant="outline" arrow={false} onClick={() => onNavigate("menu")}>
              See the menu first
            </Btn>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
