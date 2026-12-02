import type { Metadata } from "next";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata: Metadata = {
  title: "Seller Resources",
  description:
    "Seller preparation, pricing discipline, and premium presentation guidance for El Dorado Hills, Folsom, and Sacramento homes.",
};

const pillars = [
  {
    title: "Positioning",
    body: "Lead with the lifestyle story—foothill light, lake access, walkable East Sac—then support it with comps.",
  },
  {
    title: "Presentation",
    body: "Photography, decluttering, and outdoor staging that photograph honestly and convert private showings.",
  },
  {
    title: "Pricing",
    body: "Pocket-level pricing discipline. The goal is momentum, not months of silent price reductions.",
  },
  {
    title: "Negotiation",
    body: "Clear communication when multiple parties engage—terms, timelines, and inspection strategy.",
  },
];

export default function SellersPage() {
  return (
    <div className="bg-ivory pt-28">
      <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <FadeIn>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Seller resources
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl text-charcoal md:text-6xl">
            List with editorial polish and market discipline.
          </h1>
          <p className="mt-5 max-w-2xl text-muted">
            A seller pathway designed for premium presentation—without template
            marketing language.
          </p>
          <div className="mt-8">
            <Button href="/valuation">Request a home valuation</Button>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-px bg-border md:grid-cols-2">
          {pillars.map((item, index) => (
            <FadeIn key={item.title} delay={0.05 * index}>
              <article className="bg-parchment p-8 md:p-10">
                <h2 className="font-display text-3xl text-charcoal">{item.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            </FadeIn>
          ))}
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl text-charcoal">Seller consultation</h2>
            <p className="mt-4 text-muted">
              Share timing, address, and goals. Demo submissions appear in the
              lead dashboard.
            </p>
          </div>
          <LeadForm
            type="contact"
            sourcePage="/sellers"
            showAddress
            submitLabel="Request seller consult"
          />
        </div>
      </div>
    </div>
  );
}
