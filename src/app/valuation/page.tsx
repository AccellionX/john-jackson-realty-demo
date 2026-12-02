import type { Metadata } from "next";
import { FadeIn } from "@/components/ui/FadeIn";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata: Metadata = {
  title: "Home Valuation",
  description:
    "Request a complimentary home valuation consultation for El Dorado Hills, Folsom, or Sacramento properties.",
};

export default function ValuationPage() {
  return (
    <div className="editorial-grain pt-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 lg:grid-cols-[1fr_1fr] md:px-8">
        <FadeIn>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Home valuation
          </p>
          <h1 className="mt-4 font-display text-5xl text-charcoal md:text-6xl">
            Understand your home’s position before you list.
          </h1>
          <p className="mt-5 text-muted">
            Share your address and timing. This demo form captures a valuation
            lead for the on-site dashboard—production would connect to CRM and
            CMA workflows.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-ink">
            <li className="border-l border-gold pl-4">
              Pocket-level comparable context
            </li>
            <li className="border-l border-gold pl-4">
              Presentation recommendations
            </li>
            <li className="border-l border-gold pl-4">
              Timing strategy for your goals
            </li>
          </ul>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="border border-border bg-parchment p-6 md:p-8">
            <LeadForm
              type="valuation"
              sourcePage="/valuation"
              showAddress
              submitLabel="Request valuation"
            />
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
