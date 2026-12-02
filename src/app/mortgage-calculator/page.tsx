import type { Metadata } from "next";
import { MortgageCalculator } from "@/components/mortgage/MortgageCalculator";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Mortgage Calculator",
  description:
    "Interactive mortgage payment calculator for Sacramento-area home shoppers. Illustrative estimates only.",
};

export default function MortgageCalculatorPage() {
  return (
    <div className="editorial-grain pt-28">
      <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <FadeIn>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Tools
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl text-charcoal md:text-6xl">
            Translate list price into a monthly picture.
          </h1>
          <p className="mt-5 max-w-2xl text-muted">
            Adjust price, down payment, rate, taxes, insurance, and HOA. Figures
            are educational estimates—not lender quotes or pre-approvals.
          </p>
        </FadeIn>

        <div className="mt-12">
          <MortgageCalculator />
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Button href="/properties">Apply to property search</Button>
          <Button href="/contact" variant="secondary">
            Talk with John
          </Button>
        </div>
      </div>
    </div>
  );
}
