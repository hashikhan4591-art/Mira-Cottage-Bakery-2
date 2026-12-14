import { GALLERY, SITE, TESTIMONIALS } from "@/data/content";
import type { Navigate } from "@/types";
import Reveal from "@/components/Reveal";
import { Btn, SectionHead, Eyebrow } from "@/components/ui";
import { Instagram, Wheat } from "@/components/icons";

/** Testimonials — placeholders only, never fabricated reviews. */
export function Testimonials() {
  return (
    <section id="love" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHead
            align="center"
            eyebrow="Kind words"
            title={
              <>
                Loved around <em className="italic text-caramel-deep">the table</em>
              </>
            }
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i * 120} className="h-full">
              <figure className="flex h-full flex-col rounded-3xl border border-ink/10 bg-paper p-8">
                <span className="font-display text-6xl leading-[0.6] text-caramel" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-ink">{t.quote}</blockquote>
                <figcaption className="mt-6 border-t border-ink/10 pt-4">
                  <p className="font-bold text-ink">{t.name}</p>
                  <p className="text-sm text-cocoa">{t.detail}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <Reveal delay={150}>
          <p className="mt-8 text-center text-xs italic text-cocoa/70">
            Quotes above are placeholders — replace them with real customer reviews in content.ts.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** Instagram-style gallery. */
export function Gallery() {
  return (
    <section id="gallery" className="border-t border-ink/10 bg-sand py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHead
              eyebrow="Follow along"
              title={
                <>
                  Fresh from <em className="italic text-caramel-deep">@{SITE.instagramHandle}</em>
                </>
              }
              sub="Daily bakes, behind-the-scenes and seasonal firsts on Instagram."
            />
          </Reveal>
          <Reveal delay={120}>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 border-b border-ink/20 pb-1.5 text-sm font-extrabold uppercase tracking-[0.18em] text-ink transition-colors hover:border-caramel-deep hover:text-caramel-deep"
            >
              Follow us <Instagram className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {GALLERY.map((g, i) => (
            <Reveal key={i} delay={(i % 3) * 100}>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative block overflow-hidden rounded-2xl"
                aria-label={g.alt}
              >
                <img
                  src={g.img}
                  alt={g.alt}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/45 group-hover:opacity-100">
                  <Instagram className="h-7 w-7 text-cream" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Final call to action. */
export function FinalCTA({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <section className="relative overflow-hidden bg-caramel-deep py-24 text-cream md:py-32">
      <Wheat className="absolute -left-8 -top-8 h-48 w-48 rotate-12 text-cream/10" aria-hidden="true" />
      <Wheat className="absolute -bottom-10 -right-10 h-56 w-56 -rotate-12 text-cream/10" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <Eyebrow dark className="justify-center">
            Hungry yet?
          </Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
            Let's bake something <em className="italic text-apricot">worth remembering</em>.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
            Browse this week's menu, or tell us about the celebration you're planning — we'll take it from
            there.
          </p>
        </Reveal>
        <Reveal delay={300} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Btn variant="cream" onClick={() => onNavigate("menu")}>
            Explore the Menu
          </Btn>
          <Btn variant="outlineLight" onClick={() => onNavigate("order")}>
            Place a Custom Order
          </Btn>
        </Reveal>
        <Reveal delay={400}>
          <p className="mt-10 text-sm font-semibold tracking-wide text-cream/70">
            {SITE.city} · {SITE.phone} · {SITE.email}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
