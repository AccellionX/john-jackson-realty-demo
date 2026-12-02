import type { Metadata } from "next";
import { agent } from "@/data/agent";
import { FadeIn } from "@/components/ui/FadeIn";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact John Jackson Realty for buying, selling, or relocating to El Dorado Hills, Folsom, or Sacramento.",
};

export default function ContactPage() {
  return (
    <div className="bg-ivory pt-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 lg:grid-cols-[0.9fr_1.1fr] md:px-8">
        <FadeIn>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Contact
          </p>
          <h1 className="mt-4 font-display text-5xl text-charcoal md:text-6xl">
            Let’s talk about what’s next.
          </h1>
          <p className="mt-5 text-muted">{agent.shortBio}</p>
          <div className="mt-8 space-y-3 text-sm text-ink">
            <p>
              <span className="text-muted">Phone · </span>
              <a
                href={`tel:${agent.phone.replace(/[^\d+]/g, "")}`}
                className="focus-ring"
              >
                {agent.phone}
              </a>
            </p>
            <p>
              <span className="text-muted">Email · </span>
              <a href={`mailto:${agent.email}`} className="focus-ring">
                {agent.email}
              </a>
            </p>
            <p>
              <span className="text-muted">Office · </span>
              {agent.office.address} ({agent.office.label})
            </p>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="border border-border bg-parchment p-6 md:p-8">
            <LeadForm type="contact" sourcePage="/contact" submitLabel="Send message" />
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
