import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/lib/idx/types";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { DemoBadge } from "@/components/ui/DemoBadge";

export function PropertyCard({ property }: { property: Property }) {
  const image = property.media.find((m) => m.isPrimary) ?? property.media[0];

  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/properties/${property.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-stone focus-ring"
      >
        {image ? (
          <Image
            src={image.url}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <DemoBadge />
          <span className="border border-ivory/30 bg-charcoal/55 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-ivory backdrop-blur">
            {property.status}
          </span>
        </div>
        <p className="absolute bottom-4 left-4 font-display text-3xl text-ivory">
          {formatCurrency(property.listPrice, true)}
        </p>
      </Link>

      <div className="flex flex-1 flex-col border border-t-0 border-border bg-parchment px-5 py-5">
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
          {property.address.city} · {property.propertyType}
        </p>
        <h3 className="mt-2 font-display text-2xl leading-tight text-charcoal">
          <Link href={`/properties/${property.slug}`} className="focus-ring">
            {property.address.street}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">
          {property.address.city}, {property.address.state} {property.address.zip}
        </p>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink">
          {property.propertyType !== "Land" ? (
            <>
              <span>{property.beds} bd</span>
              <span>{property.baths} ba</span>
              <span>{formatNumber(property.sqft)} sqft</span>
            </>
          ) : (
            <span>
              {property.lotSizeSqft
                ? `${formatNumber(property.lotSizeSqft)} sqft lot`
                : "Land parcel"}
            </span>
          )}
        </div>
        <p className="mt-4 text-xs text-muted">MLS# {property.mlsNumber}</p>
      </div>
    </article>
  );
}
