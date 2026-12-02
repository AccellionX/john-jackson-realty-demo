import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { communities, getCommunity } from "@/data/communities";
import { getListingsByCommunity } from "@/lib/idx/client";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";
import { FadeIn } from "@/components/ui/FadeIn";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return communities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const community = getCommunity(slug);
  if (!community) return { title: "Community" };
  return {
    title: community.seoTitle,
    description: community.seoDescription,
  };
}

export default async function CommunityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const community = getCommunity(slug);
  if (!community) notFound();

  const listings = await getListingsByCommunity(community.slug);

  return (
    <div className="bg-ivory">
      <section className="relative min-h-[70vh]">
        <Image
          src={community.heroImage}
          alt={`${community.name} community hero — demo photography`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-charcoal/25" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-14 md:px-8">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold-soft">
            Community guide
          </p>
          <h1 className="mt-4 font-display text-5xl text-ivory md:text-7xl">
            {community.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ivory/75">{community.tagline}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.2fr_0.8fr] md:px-8">
        <FadeIn>
          <h2 className="font-display text-4xl text-charcoal">Overview</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{community.summary}</p>
          <ul className="mt-8 space-y-3">
            {community.highlights.map((item) => (
              <li key={item} className="border-l border-gold pl-4 text-ink">
                {item}
              </li>
            ))}
          </ul>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="border border-border bg-parchment p-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
              Demo market snapshot
            </p>
            <p className="mt-4 font-display text-4xl text-charcoal">
              {formatCurrency(community.medianDemoPrice)}
            </p>
            <p className="mt-2 text-sm text-muted">Illustrative median list price</p>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              {community.marketNote}
            </p>
            <Button href={`/properties?community=${community.slug}`} className="mt-8">
              Search this area
            </Button>
          </div>
        </FadeIn>
      </section>

      <section className="border-y border-border bg-parchment px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          {[
            { title: "Lifestyle", body: community.lifestyle },
            { title: "Schools", body: [community.schoolNote] },
            { title: "Commute", body: [community.commuteNote] },
          ].map((block) => (
            <div key={block.title}>
              <h3 className="font-display text-3xl text-charcoal">{block.title}</h3>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                {block.body.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
              Local demo listings
            </p>
            <h2 className="mt-3 font-display text-4xl text-charcoal">
              Homes in {community.name}
            </h2>
          </div>
          <Button href={`/properties?community=${community.slug}`} variant="secondary">
            Open filtered search
          </Button>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {listings.slice(0, 3).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
    </div>
  );
}
