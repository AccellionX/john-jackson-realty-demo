"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Property } from "@/lib/idx/types";
import { formatCurrency } from "@/lib/utils";

/**
 * Stylized interactive map for the Sacramento foothills corridor.
 * Demo-only visualization — not a live mapping provider.
 */
export function PropertyMap({ properties }: { properties: Property[] }) {
  const [activeId, setActiveId] = useState<string | null>(
    properties[0]?.id ?? null
  );

  const bounds = useMemo(() => {
    if (!properties.length) {
      return { minLat: 38.5, maxLat: 38.75, minLng: -121.55, maxLng: -121.04 };
    }
    const lats = properties.map((p) => p.coordinates.lat);
    const lngs = properties.map((p) => p.coordinates.lng);
    return {
      minLat: Math.min(...lats) - 0.02,
      maxLat: Math.max(...lats) + 0.02,
      minLng: Math.min(...lngs) - 0.03,
      maxLng: Math.max(...lngs) + 0.03,
    };
  }, [properties]);

  const active = properties.find((p) => p.id === activeId) ?? properties[0];

  const toPosition = (lat: number, lng: number) => {
    const x =
      ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
    const y =
      ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * 100;
    return {
      left: `${Math.min(96, Math.max(4, x))}%`,
      top: `${Math.min(92, Math.max(8, y))}%`,
    };
  };

  const preview =
    active && active.description.length > 160
      ? `${active.description.slice(0, 160)}…`
      : active?.description;

  return (
    <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
      <div
        className="map-canvas relative min-h-[420px] overflow-hidden border border-border"
        role="region"
        aria-label="Interactive demo map of Sacramento area listings"
      >
        <div className="pointer-events-none absolute inset-8 border border-dashed border-charcoal/10" />
        <p className="absolute left-4 top-4 text-[10px] uppercase tracking-[0.24em] text-charcoal/50">
          Demo map · Sacramento corridor
        </p>
        <p className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.18em] text-charcoal/40">
          Folsom Lake · Hwy 50 · Foothills
        </p>

        {properties.map((property) => {
          const pos = toPosition(
            property.coordinates.lat,
            property.coordinates.lng
          );
          const isActive = property.id === active?.id;
          return (
            <button
              key={property.id}
              type="button"
              onClick={() => setActiveId(property.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2 focus-ring"
              style={pos}
              aria-pressed={isActive}
              aria-label={`${property.address.street}, ${formatCurrency(property.listPrice)}`}
            >
              <span
                className={`block whitespace-nowrap px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] shadow-sm transition ${
                  isActive
                    ? "bg-charcoal text-ivory"
                    : "bg-ivory/95 text-charcoal hover:bg-gold-deep hover:text-ivory"
                }`}
              >
                {formatCurrency(property.listPrice, true)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="border border-border bg-parchment p-6">
        {active ? (
          <>
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
              Selected listing
            </p>
            <h3 className="mt-3 font-display text-3xl text-charcoal">
              {active.address.street}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {active.address.city}, {active.address.state} {active.address.zip}
            </p>
            <p className="mt-4 font-display text-4xl text-charcoal">
              {formatCurrency(active.listPrice)}
            </p>
            <p className="mt-3 text-sm text-ink">
              {active.propertyType !== "Land"
                ? `${active.beds} bd · ${active.baths} ba · ${active.sqft.toLocaleString()} sqft`
                : "Land parcel"}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{preview}</p>
            <Link
              href={`/properties/${active.slug}`}
              className="mt-6 inline-flex text-[11px] uppercase tracking-[0.22em] text-gold-deep underline-offset-4 hover:underline focus-ring"
            >
              View property details
            </Link>
          </>
        ) : (
          <p className="text-muted">No properties match the current filters.</p>
        )}
      </div>
    </div>
  );
}
