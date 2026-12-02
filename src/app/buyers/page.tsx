import type { Metadata } from "next";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata: Metadata = {
  title: "Buyer Resources",
  description:
    "Buyer guidance for El Dorado Hills, Folsom, and Sacramento—search strategy, offer prep, and relocation considerations.",
};

const resources = [
  {
    title: "Define constraints before romance",
    body: "Budget ceiling, commute outer bound, school priorities, and outdoor living needs—clarify these before the first open house.",
  },
  {
    title: "Read micro-markets, not headlines",
    body: "East Sacramento, Folsom lake neighborhoods, and El Dorado Hills master plans can move differently in the same week.",
  },
  {
    title: "Tour with a scorecard",
    body: "Rate light, layout, outdoor utility, and renovation risk the same way each time so emotion doesn’t erase pattern recognition.",
  },
  {
    title: "Model the monthly number",
    body: "Use the mortgage calculator to translate list prices into payment ranges before you fall for architecture.",
  },
];

export default function BuyersPage() {
  return (
    <div className="editorial-grain pt-28">
      <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <FadeIn>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Buyer resources
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl text-charcoal md:text-6xl">
            Buy with clarity in a competitive corridor.
          </h1>
          <p className="mt-5 max-w-2xl text-muted">
            Practical guidance for first-time buyers, upsizers, and Bay Area
            relocators evaluating Sacramento-area homes.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/properties">Start property search</Button>
            <Button href="/mortgage-calculator" variant="secondary">
              Mortgage calculator
            </Button>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {resources.map((item, index) => (
            <FadeIn key={item.title} delay={0.05 * index}>
              <article className="border border-border bg-parchment p-8">
                <h2 className="font-display text-3xl text-charcoal">{item.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            </FadeIn>
          ))}
        </div>

        <div className="mt-20 grid gap-10 border border-border bg-ivory p-8 lg:grid-cols-2 md:p-12">
          <div>
            <h2 className="font-display text-4xl text-charcoal">
              Tell us what you’re shopping for
            </h2>
            <p className="mt-4 text-muted">
              Demo intake form for buyer consultations.
            </p>
          </div>
          <LeadForm type="contact" sourcePage="/buyers" submitLabel="Send buyer inquiry" />
        </div>
      </div>
    </div>
  );
}
