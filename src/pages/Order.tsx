import { useState, type FormEvent } from "react";
import type { Navigate } from "@/types";
import { SITE } from "@/data/content";
import Reveal from "@/components/Reveal";
import { Eyebrow } from "@/components/ui";
import { Check, Close, Mail, MapPin, Phone, Send } from "@/components/icons";

const OCCASIONS = [
  "Birthday",
  "Wedding",
  "Anniversary",
  "Corporate event",
  "Holiday gathering",
  "Graduation",
  "Just because",
  "Other",
];

const BUDGETS = ["[Budget range]", "Under $[amount]", "$[amount] – $[amount]", "$[amount]+", "Not sure yet"];

const CAN_MAKE = [
  "Custom celebration cakes — [flavors & tiers]",
  "Cupcake & cookie boxes",
  "Pastry and bread platters",
  "Dessert tables for events",
  "[Add your own specialty]",
];

const GOOD_TO_KNOW = [
  ["Lead time", "[X] days notice appreciated — [rush options]"],
  ["Pickup", `${SITE.address} · [pickup window]`],
  ["Pricing", "Confirmed after we chat — [pricing placeholder]"],
  ["Tastings", "[e.g. cake tastings for weddings — details]"],
];

export default function OrderPage({
  onNavigate,
  prefill,
  onClearPrefill,
}: {
  onNavigate: Navigate;
  prefill: string | null;
  onClearPrefill: () => void;
}) {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const minDate = new Date().toISOString().split("T")[0];

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    /* INTEGRATION POINT — wire this handler to your backend of choice:
       - Toast Systems: create the order/inquiry via the Toast API or link to SITE.ordering.toastUrl
       - or forward to email / your CRM.
       Payload: all form fields below + the optional `prefill` item. */
    setSent(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reset = () => {
    setSent(false);
    setName("");
    setEmail("");
  };

  return (
    <div className="pb-24 pt-28 md:pt-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <Eyebrow>Custom orders &amp; inquiries</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-ink sm:text-6xl md:text-7xl">
            Tell us what you're <em className="italic text-caramel-deep">celebrating</em>.
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cocoa">
            Fill this in and Mira will reply personally within [X] business days with ideas, availability
            and pricing. No obligation — just a conversation about cake (or bread, or cookies).
          </p>
        </Reveal>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-5">
          {/* Info panel */}
          <Reveal className="lg:col-span-2">
            <aside className="rounded-[2rem] bg-ink p-8 text-cream md:p-10 lg:sticky lg:top-28">
              <h2 className="font-display text-2xl md:text-3xl">
                What we can <em className="italic text-apricot">bake for you</em>
              </h2>
              <ul className="mt-6 space-y-3.5">
                {CAN_MAKE.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-cream/85">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-apricot" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="my-8 border-t border-cream/15" />
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-apricot">
                Good to know
              </h3>
              <dl className="mt-4 space-y-4">
                {GOOD_TO_KNOW.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs font-bold uppercase tracking-[0.16em] text-cream/50">{k}</dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-cream/85">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="my-8 border-t border-cream/15" />
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cream/50">Prefer to talk?</p>
              <ul className="mt-3 space-y-2.5 text-[15px]">
                <li>
                  <a href={`tel:${SITE.phone}`} className="flex items-center gap-2.5 hover:text-apricot">
                    <Phone className="h-4 w-4 text-apricot" /> {SITE.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 hover:text-apricot">
                    <Mail className="h-4 w-4 text-apricot" /> {SITE.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-cream/70">
                  <MapPin className="h-4 w-4 shrink-0 text-apricot" /> {SITE.address}
                </li>
              </ul>
            </aside>
          </Reveal>

          {/* Form / success */}
          <Reveal delay={120} className="lg:col-span-3">
            <div className="rounded-[2rem] border border-ink/10 bg-paper p-6 sm:p-10">
              {sent ? (
                <div className="flex min-h-[28rem] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-sage/15 text-sage">
                    <Check className="h-8 w-8" />
                  </span>
                  <h2 className="mt-6 font-display text-3xl text-ink md:text-4xl">
                    Thank you{name ? `, ${name.split(" ")[0]}` : ""}!
                  </h2>
                  <p className="mt-4 max-w-md leading-relaxed text-cocoa">
                    Your inquiry is in{prefill ? ` about the ${prefill}` : ""}. Mira will get back to you
                    at <span className="font-bold text-ink">{email || "your email"}</span> within [X]
                    business days with ideas, availability and pricing.
                  </p>
                  <p className="mt-3 text-sm text-cocoa/80">
                    In a hurry? Call {SITE.phone} — {SITE.city}.
                  </p>
                  <button
                    onClick={reset}
                    className="mt-8 rounded-full border border-ink/25 px-6 py-3 text-sm font-bold text-ink transition-all hover:bg-ink hover:text-cream"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-6">
                  {prefill && (
                    <div className="flex items-center justify-between gap-3 rounded-full border border-caramel/30 bg-caramel/10 px-4 py-2.5">
                      <p className="text-sm font-semibold text-ink">
                        Regarding: <span className="font-extrabold text-caramel-deep">{prefill}</span>
                      </p>
                      <button
                        type="button"
                        onClick={onClearPrefill}
                        aria-label="Remove item"
                        className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-caramel/20"
                      >
                        <Close className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="field-label">
                        Your name *
                      </label>
                      <input
                        id="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="field"
                        placeholder="[Jane Doe]"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="field-label">
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="field"
                        placeholder="[you@example.com]"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="field-label">
                        Phone
                      </label>
                      <input id="phone" type="tel" className="field" placeholder="[optional]" />
                    </div>
                    <div>
                      <label htmlFor="occasion" className="field-label">
                        Occasion
                      </label>
                      <select id="occasion" className="field" defaultValue={OCCASIONS[0]}>
                        {OCCASIONS.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="date" className="field-label">
                        Preferred date
                      </label>
                      <input id="date" type="date" min={minDate} className="field" />
                    </div>
                    <div>
                      <label htmlFor="servings" className="field-label">
                        Servings / guests
                      </label>
                      <input id="servings" type="number" min={1} className="field" placeholder="[e.g. 12]" />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="budget" className="field-label">
                        Budget
                      </label>
                      <select id="budget" className="field" defaultValue={BUDGETS[0]}>
                        {BUDGETS.map((b) => (
                          <option key={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="details" className="field-label">
                        Tell us what you're dreaming up *
                      </label>
                      <textarea
                        id="details"
                        required
                        rows={5}
                        className="field resize-y"
                        placeholder="[Describe your cake / platter / event — flavors, colors, theme, inspiration photos you can share…]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="dietary" className="field-label">
                        Allergies & dietary needs
                      </label>
                      <textarea
                        id="dietary"
                        rows={2}
                        className="field resize-y"
                        placeholder="[e.g. nut-free, gluten-free options, vegan…]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="referral" className="field-label">
                        How did you hear about us?
                      </label>
                      <input id="referral" className="field" placeholder="[Instagram, a friend, …]" />
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-relaxed text-cocoa/80">
                      We reply personally — no bots, no spam. [Privacy note — edit me.]
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-caramel-deep px-8 py-4 text-sm font-bold tracking-wide text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink"
                    >
                      Send inquiry
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
            <p className="mt-4 text-center text-xs text-cocoa/70">
              Everyday menu items? <button onClick={() => onNavigate("menu")} className="font-bold underline underline-offset-4 hover:text-caramel-deep">Browse the menu →</button>
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
