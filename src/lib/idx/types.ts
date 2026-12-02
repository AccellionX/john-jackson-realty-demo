/**
 * IDX-ready property schema.
 * Demo data mirrors common MLS field shapes so a live feed can map in later.
 * This demo does NOT connect to live MLS/IDX services.
 */

export type PropertyStatus = "Active" | "Pending" | "Sold" | "Coming Soon";
export type PropertyType =
  | "Single Family"
  | "Condo"
  | "Townhome"
  | "Luxury Estate"
  | "Land";

export type CommunitySlug = "el-dorado-hills" | "folsom" | "sacramento";

export interface PropertyCoordinates {
  lat: number;
  lng: number;
}

export interface PropertyMedia {
  url: string;
  alt: string;
  isPrimary?: boolean;
}

export interface Property {
  /** Demo listing ID — replace with MLS number in production IDX mapping */
  id: string;
  mlsNumber: string;
  slug: string;
  status: PropertyStatus;
  listPrice: number;
  address: {
    street: string;
    city: string;
    state: "CA";
    zip: string;
    neighborhood?: string;
  };
  community: CommunitySlug;
  propertyType: PropertyType;
  beds: number;
  baths: number;
  sqft: number;
  lotSizeSqft?: number;
  yearBuilt: number;
  garageSpaces?: number;
  description: string;
  highlights: string[];
  amenities: string[];
  media: PropertyMedia[];
  coordinates: PropertyCoordinates;
  daysOnMarket: number;
  featured?: boolean;
  isDemo: true;
  updatedAt: string;
}

export interface PropertyFilters {
  query?: string;
  community?: CommunitySlug | "all";
  propertyType?: PropertyType | "all";
  status?: PropertyStatus | "all";
  minPrice?: number;
  maxPrice?: number;
  minBeds?: number;
  minBaths?: number;
  minSqft?: number;
  sort?: "price-asc" | "price-desc" | "newest" | "sqft-desc";
}

export interface LeadPayload {
  id?: string;
  type: "contact" | "valuation" | "viewing" | "newsletter" | "relocation";
  name: string;
  email: string;
  phone?: string;
  message?: string;
  propertyId?: string;
  propertyAddress?: string;
  preferredDate?: string;
  sourcePage: string;
  createdAt?: string;
  status?: "new" | "contacted" | "qualified" | "closed";
}
