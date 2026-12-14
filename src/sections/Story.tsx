import type { ComponentType, SVGProps } from "react";
import { IMG } from "@/assets/images";
import { SITE, VALUES } from "@/data/content";
import type { Navigate } from "@/types";
import Reveal from "@/components/Reveal";
import { SectionHead, Eyebrow } from "@/components/ui";
import { ArrowRight, Clock, Heart, Leaf, Wheat } from "@/components/icons";

/** Brand introduction with an asymmetric photo collage. */
export function Intro({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <section id="story" className="relative overflow-hidden py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Our kitchen</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-[3.4rem]">
              A cottage kitchen, <em className="italic text-caramel-deep">warm</em> by design.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-cocoa sm:text-lg">
              <p>{SITE.storySnippet}</p>
              <p>
                Everything at {SITE.shortName} is mixed, shaped and baked by hand in small batches — never
                rushed, never mass-produced. [Add what makes your bakery special here.]
              </p>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-8 font-display text-2xl italic text-caramel-deep">
              — Mira, [founder's full name]
            </p>
            <button
              onClick={() => onNavigate("about")}
              className="group mt-6 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.18em] text-ink transition-colors hover:text-caramel-deep"
            >
              Read our full story
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <Reveal delay={150}>
            <div className="relative">
              <div className="overflow-hidden rounded-[1.75rem]">
                <img
                  src={IMG.interior}
                  alt="Inside the bakery — wooden shelves filled with fresh bread and pastries"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-8 -left-4 hidden w-52 overflow-hidden rounded-2xl border-8 border-cream shadow-2xl sm:block md:-left-10 md:w-64">
                <img
                  src={IMG.kneading}
                  alt="Hands kneading dough, dusted with flour"
                  className="aspect-square w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -top-5 right-6 rounded-2xl bg-ink px-5 py-4 text-cream shadow-xl">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-apricot">
                  Est. {SITE.founded}
                </p>
                <p className="mt-1 font-display text-lg italic">{SITE.city}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** "Why customers choose us" — values, not unverified claims. */
export function Values() {
  const icons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
    wheat: Wheat,
    clock: Clock,
    heart: Heart,
    leaf: Leaf,
  };
  return (
    <section id="why" className="border-t border-ink/10 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHead
            eyebrow="Why Mira's"
            title={
              <>
                Good baking, <em className="italic text-caramel-deep">done slowly</em>
              </>
            }
            sub="Four simple things we never compromise on."
          />
        </Reveal>
        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => {
            const Icon = icons[v.icon];
            return (
              <Reveal key={v.title} delay={i * 100}>
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-caramel/40 text-caramel-deep">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cocoa">{v.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
