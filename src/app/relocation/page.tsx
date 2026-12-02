import Image from "next/image";
import type { Metadata } from "next";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { LeadForm } from "@/components/forms/LeadForm";
import { communities } from "@/data/communities";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bay Area to Sacramento Relocation",
  description:
    "Relocation hub for professionals and families moving from the Bay Area to El Dorado Hills, Folsom, and greater Sacramento.",
};

const steps = [
  {
    title: "Clarify the lifestyle trade",
    body: "Space, schools, commute tolerance, and weekend rhythm—define what “better” means before touring inventory.",
  },
  {
    title: "Shortlist micro-markets",
    body: "Compare El Dorado Hills estates, Folsom lake living, and Sacramento pocket neighborhoods against your must-haves.",
  },
  {
    title: "Synchronize sale & purchase",
    body: "Map Bay Area sale timing with Sacramento-area offer strategy, contingencies, and bridge scenarios.",
  },
  {
    title: "Arrive with a plan",
    body: "From inspection priorities to utility setup, keep the move sequence calm and documented.",
  },
];

export default function RelocationPage() {
  return (
    <div className="bg-ivory">
      <section className="relative min-h-[75vh]">
        <Image
          src="https://images.unsplash.com/photo-1477959858617-67f85b3b74cd?auto=format&fit=crop&w=2000&q=80"
          alt="City skyline at dusk representing a Bay Area to Sacramento move"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="relative mx-auto flex min-h-[75vh] max-w-7xl items-end px-5 pb-16 md:px-8">
          <FadeIn>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-soft">
              Relocation hub
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl text-ivory md:text-7xl">
              Bay Area energy. Sacramento-area ease.
            </h1>
            <p className="mt-5 max-w-2xl text-ivory/75">
              A dedicated pathway for relocators exploring El Dorado Hills,
              Folsom, and greater Sacramento—without rushing the housing
              decision.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <FadeIn key={step.title} delay={0.06 * index}>
              <div className="border-t border-gold pt-6">
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  Step {index + 1}
                </p>
                <h2 className="mt-3 font-display text-2xl text-charcoal">
                  {step.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-parchment px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-4xl text-charcoal md:text-5xl">
            Where relocators look first
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {communities.map((community) => (
              <Link
                key={community.slug}
                href={`/communities/${community.slug}`}
                className="border border-border bg-ivory p-6 transition hover:border-gold focus-ring"
              >
                <h3 className="font-display text-3xl text-charcoal">
                  {community.name}
                </h3>
                <p className="mt-3 text-sm text-muted">{community.tagline}</p>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/properties">Browse demo inventory</Button>
            <Button href="/mortgage-calculator" variant="secondary">
              Model payments
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 md:px-8">
        <div>
          <h2 className="font-display text-4xl text-charcoal">
            Start a relocation conversation
          </h2>
          <p className="mt-4 text-muted">
            Share your timeline, preferred communities, and Bay Area sale
            context. This demo form saves to the on-site lead dashboard.
          </p>
        </div>
        <LeadForm
          type="relocation"
          sourcePage="/relocation"
          submitLabel="Request relocation consult"
        />
      </section>
    </div>
  );
}
