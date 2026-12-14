import { IMG } from "@/assets/images";
import { SITE } from "@/data/content";
import type { Navigate } from "@/types";
import Reveal from "@/components/Reveal";
import { Btn, Eyebrow } from "@/components/ui";
import { Clock, Facebook, Instagram, Mail, MapPin, Phone } from "@/components/icons";

export default function AboutPage({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <div className="pb-24 pt-28 md:pt-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <Reveal>
          <Eyebrow>Our story</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl md:text-7xl">
            Hi, I'm <em className="italic text-caramel-deep">Mira</em> — [one-line intro, e.g. "your
            neighbor with a flour-dusted apron"].
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cocoa">
            {SITE.name} is a cottage bakery in {SITE.city} — one oven, two hands, and a lot of heart. [Edit
            this intro in content.ts.]
          </p>
        </Reveal>

        {/* Story */}
        <div className="mt-16 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-[1.75rem]">
              <img
                src={IMG.baker}
                alt="[Mira in the bakery kitchen with fresh bread — replace with your own photo]"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs italic text-cocoa/70">
              [Photo of Mira at work — replace with your own photograph]
            </p>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="space-y-5 text-base leading-relaxed text-cocoa sm:text-lg">
                {SITE.storyLong.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={200}>
              <blockquote className="mt-10 border-l-4 border-caramel pl-6">
                <p className="font-display text-2xl italic leading-snug text-ink sm:text-3xl">
                  {SITE.pullQuote}
                </p>
                <cite className="mt-3 block text-sm font-bold uppercase not-italic tracking-[0.18em] text-caramel-deep">
                  — Mira, [founder's name]
                </cite>
              </blockquote>
            </Reveal>
          </div>
        </div>

        {/* In the kitchen — photo trio */}
        <div className="mt-20 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {[
            { img: IMG.kneading, alt: "Kneading dough by hand on a floured table" },
            { img: IMG.oven, alt: "Breads and pastries baking in the oven" },
            { img: IMG.cafe, alt: "The warm wooden interior of the bakery" },
          ].map((g, i) => (
            <Reveal key={i} delay={i * 110}>
              <div className="group overflow-hidden rounded-3xl">
                <img
                  src={g.img}
                  alt={g.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Visit card */}
        <Reveal delay={100}>
          <div className="mt-20 grid gap-10 rounded-[2rem] bg-sand p-8 md:grid-cols-2 md:p-12">
            <div>
              <h2 className="font-display text-3xl text-ink md:text-4xl">
                Come say <em className="italic text-caramel-deep">hi</em>.
              </h2>
              <ul className="mt-7 space-y-4 text-[15px] leading-relaxed text-cocoa">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-caramel-deep" />
                  <span>{SITE.address}</span>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-caramel-deep" />
                  <span>{SITE.hours}</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-caramel-deep" />
                  <a href={`tel:${SITE.phone}`} className="font-semibold text-ink hover:text-caramel-deep">
                    {SITE.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-caramel-deep" />
                  <a href={`mailto:${SITE.email}`} className="font-semibold text-ink hover:text-caramel-deep">
                    {SITE.email}
                  </a>
                </li>
              </ul>
              <div className="mt-7 flex gap-3">
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-all hover:border-ink hover:bg-ink hover:text-cream"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href={SITE.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-all hover:border-ink hover:bg-ink hover:text-cream"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
              <Btn variant="caramel" className="mt-8" onClick={() => onNavigate("order")}>
                Place an order
              </Btn>
            </div>
            <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border-2 border-dashed border-ink/20 bg-cream/60 p-8 text-center">
              <MapPin className="h-8 w-8 text-caramel-deep" />
              <p className="mt-4 font-display text-xl italic text-ink">Find us in {SITE.city}</p>
              <p className="mt-2 text-sm text-cocoa">
                [Map embed placeholder — drop a Google Maps iframe for {SITE.address} here]
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
