import { useMemo, useState } from "react";
import type { Navigate } from "@/types";
import { CATEGORIES, CATEGORY_LABELS, MENU } from "@/data/content";
import { cn } from "@/utils/cn";
import Reveal from "@/components/Reveal";
import { Btn, Eyebrow } from "@/components/ui";
import { ArrowRight } from "@/components/icons";

type Filter = (typeof CATEGORIES)[number]["id"];

const STEPS = [
  {
    title: "Browse & choose",
    text: "Everything is baked in small batches. Prices shown as [price] are placeholders until the menu is published.",
  },
  {
    title: "Order or inquire",
    text: "Custom items start with the inquiry form; everyday items can be ordered online — [Toast ordering URL in content.ts].",
  },
  {
    title: "Pick up in San Marcos",
    text: "[Pickup address & window] — or [delivery details, e.g. local delivery on Fridays].",
  },
];

export default function MenuPage({ onNavigate }: { onNavigate: Navigate }) {
  const [filter, setFilter] = useState<Filter>("all");

  const items = useMemo(
    () =>
      filter === "all"
        ? MENU
        : filter === "seasonal"
          ? MENU.filter((p) => p.seasonal)
          : MENU.filter((p) => p.category === filter),
    [filter],
  );

  return (
    <div className="pb-24 pt-28 md:pt-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <Eyebrow>The menu</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl md:text-7xl">
            Baked fresh, <em className="italic text-caramel-deep">priced honestly</em>.
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cocoa">
            The menu rotates with the seasons — last updated [date]. Seasonal items are easy to add,
            remove or swap in <code className="rounded bg-sand px-1.5 py-0.5 text-sm">content.ts</code>.
            Prices shown as <span className="font-bold text-caramel-deep">[price]</span> are placeholders.
          </p>
        </Reveal>

        {/* Category filter */}
        <Reveal delay={260} className="mt-10 flex flex-wrap gap-2.5">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setFilter(c.id)}
              className={cn(
                "rounded-full border px-5 py-2.5 text-sm font-bold transition-all duration-300",
                filter === c.id
                  ? "border-ink bg-ink text-cream"
                  : "border-ink/20 bg-transparent text-ink hover:border-ink",
              )}
            >
              {c.label}
            </button>
          ))}
        </Reveal>

        {/* Product grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(43,32,22,0.28)]">
                <div className="relative overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {p.seasonal && (
                    <span className="absolute left-4 top-4 rounded-full bg-sage px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-cream">
                      Seasonal
                    </span>
                  )}
                  {!p.seasonal && p.tag && (
                    <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink">
                      {p.tag}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-cocoa">
                    {CATEGORY_LABELS[p.category]}
                  </p>
                  <h2 className="mt-2 font-display text-2xl text-ink">{p.name}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa">{p.desc}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
                    <span className="font-display text-xl text-caramel-deep">{p.price}</span>
                    {/* INTEGRATION POINT — Toast Systems: when SITE.ordering.connected is true,
                        replace this button with a link to SITE.ordering.toastUrl (Toast checkout)
                        or add this item to the Toast cart instead of the inquiry form. */}
                    <button
                      onClick={() => onNavigate("order", null, p.name)}
                      className="group/btn inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-caramel-deep"
                    >
                      Order this
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* How ordering works */}
        <Reveal delay={100}>
          <div className="mt-20 grid gap-8 rounded-[2rem] bg-sand p-8 md:grid-cols-3 md:p-12">
            {STEPS.map((s, i) => (
              <div key={s.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-caramel-deep font-display text-sm italic text-cream">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cocoa">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Custom order banner */}
        <Reveal delay={150}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-[2rem] bg-ink p-8 text-cream md:p-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl">Planning something special?</h2>
              <p className="mt-2 max-w-md text-cream/70">
                Custom cakes, platters and event orders start with a quick inquiry.
              </p>
            </div>
            <Btn variant="cream" onClick={() => onNavigate("order")}>
              Place a custom order
            </Btn>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
