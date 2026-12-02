/**
 * IDX client abstraction.
 * Today: serves clearly labeled demo inventory.
 * Tomorrow: swap `getListings` implementation for a live IDX/MLS provider.
 */

import { demoProperties } from "@/data/properties";
import { filterProperties } from "./filters";
import type { Property, PropertyFilters } from "./types";

export const IDX_MODE = "demo" as const;

export async function getListings(
  filters: PropertyFilters = {}
): Promise<Property[]> {
  // Simulate network latency for realistic UX demos
  await Promise.resolve();
  return filterProperties(demoProperties, filters);
}

export async function getPropertyBySlug(
  slug: string
): Promise<Property | undefined> {
  await Promise.resolve();
  return demoProperties.find((p) => p.slug === slug);
}

export async function getFeaturedListings(limit = 3): Promise<Property[]> {
  await Promise.resolve();
  return demoProperties.filter((p) => p.featured).slice(0, limit);
}

export async function getListingsByCommunity(
  community: Property["community"]
): Promise<Property[]> {
  return getListings({ community, status: "Active" });
}

export function getIdxDisclaimer(): string {
  return "Demo inventory only. Listings are sample data for presentation purposes and are not live MLS/IDX feeds.";
}
