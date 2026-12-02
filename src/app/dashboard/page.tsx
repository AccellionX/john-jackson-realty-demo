import type { Metadata } from "next";
import { LeadDashboard } from "@/components/dashboard/LeadDashboard";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Lead Dashboard",
  description:
    "Lightweight demo lead management dashboard for John Jackson Realty form submissions.",
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return (
    <div className="editorial-grain pt-28">
      <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <FadeIn>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Demo CRM
          </p>
          <h1 className="mt-4 font-display text-5xl text-charcoal md:text-6xl">
            Lead management
          </h1>
          <p className="mt-5 max-w-2xl text-muted">
            Review contact, valuation, viewing, and relocation inquiries captured
            through the site. Status updates are interactive for demo walkthroughs.
          </p>
        </FadeIn>
        <div className="mt-12">
          <LeadDashboard />
        </div>
      </div>
    </div>
  );
}
