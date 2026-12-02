import type { Property, PropertyFilters } from "./types";

export function filterProperties(
  properties: Property[],
  filters: PropertyFilters
): Property[] {
  let results = [...properties];

  if (filters.query) {
    const q = filters.query.toLowerCase().trim();
    results = results.filter((p) => {
      const haystack = [
        p.address.street,
        p.address.city,
        p.address.zip,
        p.address.neighborhood ?? "",
        p.community,
        p.mlsNumber,
        p.propertyType,
        p.description,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  if (filters.community && filters.community !== "all") {
    results = results.filter((p) => p.community === filters.community);
  }

  if (filters.propertyType && filters.propertyType !== "all") {
    results = results.filter((p) => p.propertyType === filters.propertyType);
  }

  if (filters.status && filters.status !== "all") {
    results = results.filter((p) => p.status === filters.status);
  }

  if (typeof filters.minPrice === "number" && Number.isFinite(filters.minPrice)) {
    results = results.filter((p) => p.listPrice >= filters.minPrice!);
  }

  if (typeof filters.maxPrice === "number" && Number.isFinite(filters.maxPrice)) {
    results = results.filter((p) => p.listPrice <= filters.maxPrice!);
  }

  if (typeof filters.minBeds === "number" && Number.isFinite(filters.minBeds)) {
    results = results.filter((p) => p.beds >= filters.minBeds!);
  }

  if (typeof filters.minBaths === "number" && Number.isFinite(filters.minBaths)) {
    results = results.filter((p) => p.baths >= filters.minBaths!);
  }

  if (typeof filters.minSqft === "number" && Number.isFinite(filters.minSqft)) {
    results = results.filter((p) => p.sqft >= filters.minSqft!);
  }

  switch (filters.sort) {
    case "price-asc":
      results.sort((a, b) => a.listPrice - b.listPrice);
      break;
    case "price-desc":
      results.sort((a, b) => b.listPrice - a.listPrice);
      break;
    case "sqft-desc":
      results.sort((a, b) => b.sqft - a.sqft);
      break;
    case "newest":
    default:
      results.sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
      break;
  }

  return results;
}
