import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { FeaturedProperties } from "@/components/home/FeaturedProperties";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { getFeaturedListings } from "@/lib/idx/client";
import { communities } from "@/data/communities";
import { sampleTestimonials } from "@/data/testimonials";
import { agent } from "@/data/agent";
import { formatCurrency } from "@/lib/utils";

export default async function HomePage() {
  const featured = await getFeaturedListings(3);

  return (
    <>
      <Hero />

      <section className="border-y border-border bg-parchment px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <FadeIn>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
              Personal brand
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-charcoal md:text-5xl">
              Strategy with presence. Representation that feels bespoke.
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-base leading-relaxed text-muted md:text-lg">
              {agent.longBio}
            </p>
            <p className="mt-4 text-sm text-gold-deep">{agent.credentialsNote}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact">Work with John</Button>
              <Button href="/relocation" variant="secondary">
                Relocation hub
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <FeaturedProperties properties={featured} />

      <section className="bg-charcoal px-5 py-24 text-ivory md:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <SectionHeading
              eyebrow="Communities"
              title="Three markets. One elevated standard of care."
              description="Editorial neighborhood guides for the places clients ask about most."
              light
            />
          </FadeIn>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {communities.map((community, index) => (
              <FadeIn key={community.slug} delay={0.08 * index}>
                <Link
                  href={`/communities/${community.slug}`}
                  className="group relative block overflow-hidden focus-ring"
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={community.heroImage}
                      alt={`${community.name} lifestyle photography — demo`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/35 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-gold-soft">
                      Demo median {formatCurrency(community.medianDemoPrice, true)}
                    </p>
                    <h3 className="mt-2 font-display text-3xl">{community.name}</h3>
                    <p className="mt-2 text-sm text-ivory/70">{community.tagline}</p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-grain px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <FadeIn>
            <SectionHeading
              eyebrow="Bay Area relocators"
              title="Trade coastal intensity for foothill clarity."
              description="A dedicated relocation pathway covering commute realities, school considerations, and neighborhood shortlists across El Dorado Hills, Folsom, and Sacramento."
            />
            <div className="mt-8">
              <Button href="/relocation">Explore relocation hub</Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.12}>
            <div className="relative aspect-[5/4] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1600&q=80"
                alt="Tree-lined residential street representing Sacramento-area living"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-y border-border bg-parchment px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <SectionHeading
              eyebrow="Sample testimonials"
              title="The tone of a white-glove client experience."
              description="These quotes are sample personas for demo presentation only—not real client reviews."
              align="center"
            />
          </FadeIn>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {sampleTestimonials.map((item, index) => (
              <FadeIn key={item.id} delay={0.08 * index}>
                <blockquote className="flex h-full flex-col border border-border bg-ivory px-6 py-8">
                  <p className="font-display text-2xl leading-snug text-charcoal">
                    “{item.quote}”
                  </p>
                  <footer className="mt-8 border-t border-border pt-5 text-sm">
                    <p className="text-ink">{item.persona}</p>
                    <p className="mt-1 text-muted">{item.context}</p>
                    <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-gold">
                      Sample content
                    </p>
                  </footer>
                </blockquote>
              </FadeIn>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/testimonials" variant="secondary">
              View testimonials page
            </Button>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-5 py-28 md:px-8">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=2000&q=80"
            alt="Warm interior living space — call to action backdrop"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        <div className="relative mx-auto max-w-3xl text-center text-ivory">
          <FadeIn>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-soft">
              Next conversation
            </p>
            <h2 className="mt-5 font-display text-4xl md:text-6xl">
              Ready when you are.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-ivory/75">
              Request a home valuation, schedule a viewing, or start a
              relocation consultation through the demo lead forms.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button href="/valuation" variant="gold">
                Home valuation
              </Button>
              <Button
                href="/contact"
                variant="secondary"
                className="border-ivory/35 text-ivory hover:border-ivory"
              >
                Contact
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
