import { Suspense } from "react";
import type { Metadata } from "next";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { PropertyFilters } from "@/components/properties/PropertyFilters";
import { PropertyMap } from "@/components/properties/PropertyMap";
import { getIdxDisclaimer, getListings } from "@/lib/idx/client";
import { parseFiniteNumber } from "@/lib/utils";
import type {
  PropertyFilters as Filters,
  PropertyStatus,
  PropertyType,
} from "@/lib/idx/types";

export const metadata: Metadata = {
  title: "Property Search",
  description:
    "Search demo listings across El Dorado Hills, Folsom, and Sacramento with filters and map view. IDX-ready architecture — demo data only.",
};

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function buildViewHref(
  params: Record<string, string | string[] | undefined>,
  view: "grid" | "map"
) {
  const next = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (key === "view") continue;
    const v = first(value);
    if (v) next.set(key, v);
  }
  if (view === "map") next.set("view", "map");
  const qs = next.toString();
  return qs ? `/properties?${qs}` : "/properties";
}

export default async function PropertiesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const filters: Filters = {
    query: first(params.query),
    community: (first(params.community) as Filters["community"]) || "all",
    propertyType: (first(params.type) as PropertyType | "all") || "all",
    status: (first(params.status) as PropertyStatus | "all") || "all",
    minPrice: parseFiniteNumber(params.minPrice),
    maxPrice: parseFiniteNumber(params.maxPrice),
    minBeds: parseFiniteNumber(params.minBeds),
    minBaths: parseFiniteNumber(params.minBaths),
    sort: (first(params.sort) as Filters["sort"]) || "newest",
  };

  const view = first(params.view) === "map" ? "map" : "grid";
  const listings = await getListings(filters);

  return (
    <div className="editorial-grain pt-28">
      <div className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <div className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Property search
          </p>
          <h1 className="mt-4 font-display text-5xl text-charcoal md:text-6xl">
            Find the home that fits the life you want.
          </h1>
          <p className="mt-5 text-muted">{getIdxDisclaimer()}</p>
        </div>

        <div className="mt-10">
          <Suspense
            fallback={
              <div className="h-40 border border-border bg-ivory-deep/40" />
            }
          >
            <PropertyFilters />
          </Suspense>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-ink">
            {listings.length} demo listing{listings.length === 1 ? "" : "s"}
          </p>
          <div className="flex gap-2" role="tablist" aria-label="Results view">
            <a
              href={buildViewHref(params, "grid")}
              className={`px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] focus-ring ${
                view === "grid"
                  ? "bg-charcoal text-ivory"
                  : "border border-border text-ink"
              }`}
              role="tab"
              aria-selected={view === "grid"}
            >
              Grid
            </a>
            <a
              href={buildViewHref(params, "map")}
              className={`px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] focus-ring ${
                view === "map"
                  ? "bg-charcoal text-ivory"
                  : "border border-border text-ink"
              }`}
              role="tab"
              aria-selected={view === "map"}
            >
              Map
            </a>
          </div>
        </div>

        <div className="mt-8">
          {view === "map" ? (
            <PropertyMap properties={listings} />
          ) : listings.length ? (
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {listings.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="border border-border bg-parchment p-10 text-muted">
              No demo listings match these filters. Clear a filter or broaden
              your price range.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
