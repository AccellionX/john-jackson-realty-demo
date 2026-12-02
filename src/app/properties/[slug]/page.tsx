import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPropertyBySlug, getIdxDisclaimer } from "@/lib/idx/client";
import { demoProperties } from "@/data/properties";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { LeadForm } from "@/components/forms/LeadForm";
import { MortgageCalculator } from "@/components/mortgage/MortgageCalculator";
import { Button } from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return demoProperties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return { title: "Property not found" };
  return {
    title: `${property.address.street}, ${property.address.city}`,
    description: property.description.slice(0, 155),
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();

  const primary = property.media.find((m) => m.isPrimary) ?? property.media[0];

  return (
    <article className="bg-ivory pt-24">
      <div className="relative min-h-[70vh]">
        <Image
          src={primary.url}
          alt={primary.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-charcoal/20" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-12 md:px-8">
          <div className="flex flex-wrap gap-2">
            <DemoBadge />
            <span className="border border-ivory/30 bg-charcoal/50 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-ivory">
              {property.status}
            </span>
          </div>
          <h1 className="mt-4 font-display text-4xl text-ivory md:text-6xl">
            {property.address.street}
          </h1>
          <p className="mt-2 text-ivory/75">
            {property.address.city}, {property.address.state}{" "}
            {property.address.zip}
            {property.address.neighborhood
              ? ` · ${property.address.neighborhood}`
              : ""}
          </p>
          <p className="mt-5 font-display text-4xl text-ivory md:text-5xl">
            {formatCurrency(property.listPrice)}
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.4fr_0.8fr] md:px-8">
        <div>
          <p className="text-sm text-muted">{getIdxDisclaimer()}</p>
          <div className="mt-8 flex flex-wrap gap-6 border-y border-border py-6 text-sm text-ink">
            {property.propertyType !== "Land" ? (
              <>
                <span>{property.beds} bedrooms</span>
                <span>{property.baths} bathrooms</span>
                <span>{formatNumber(property.sqft)} sqft</span>
              </>
            ) : null}
            {property.lotSizeSqft ? (
              <span>{formatNumber(property.lotSizeSqft)} lot sqft</span>
            ) : null}
            {property.yearBuilt ? <span>Built {property.yearBuilt}</span> : null}
            <span>{property.propertyType}</span>
            <span>MLS# {property.mlsNumber}</span>
          </div>

          <h2 className="mt-10 font-display text-3xl text-charcoal">About this home</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {property.description}
          </p>

          <h3 className="mt-10 font-display text-2xl text-charcoal">Highlights</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {property.highlights.map((item) => (
              <li key={item} className="border-l border-gold pl-4 text-sm text-ink">
                {item}
              </li>
            ))}
          </ul>

          <h3 className="mt-10 font-display text-2xl text-charcoal">Amenities</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {property.amenities.map((item) => (
              <li
                key={item}
                className="border border-border bg-parchment px-3 py-2 text-sm text-ink"
              >
                {item}
              </li>
            ))}
          </ul>

          {property.media.length > 1 ? (
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {property.media.slice(1).map((media) => (
                <div key={media.url} className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={media.url}
                    alt={media.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-16">
            <h3 className="font-display text-3xl text-charcoal">Payment scenario</h3>
            <p className="mt-3 mb-8 text-sm text-muted">
              Model an illustrative monthly payment for this list price.
            </p>
            <MortgageCalculator defaultPrice={property.listPrice} />
          </div>
        </div>

        <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          <div className="border border-border bg-parchment p-6">
            <h2 className="font-display text-3xl text-charcoal">Request a viewing</h2>
            <p className="mt-2 text-sm text-muted">
              Demo lead capture for this property.
            </p>
            <div className="mt-6">
              <LeadForm
                type="viewing"
                sourcePage={`/properties/${property.slug}`}
                propertyId={property.id}
                propertyAddress={`${property.address.street}, ${property.address.city}`}
                showDate
                submitLabel="Request viewing"
              />
            </div>
          </div>
          <div className="border border-border bg-ivory-deep/60 p-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
              Community guide
            </p>
            <p className="mt-3 text-sm text-muted">
              Learn more about living in this market.
            </p>
            <Button
              href={`/communities/${property.community}`}
              variant="secondary"
              className="mt-5"
            >
              View community
            </Button>
            <Link
              href="/properties"
              className="mt-4 block text-[11px] uppercase tracking-[0.18em] text-muted hover:text-charcoal focus-ring"
            >
              Back to search
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
