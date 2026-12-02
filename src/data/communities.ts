import type { CommunitySlug } from "@/lib/idx/types";

export interface CommunityGuide {
  slug: CommunitySlug;
  name: string;
  tagline: string;
  summary: string;
  heroImage: string;
  highlights: string[];
  lifestyle: string[];
  marketNote: string;
  medianDemoPrice: number;
  schoolNote: string;
  commuteNote: string;
  seoTitle: string;
  seoDescription: string;
}

export const communities: CommunityGuide[] = [
  {
    slug: "el-dorado-hills",
    name: "El Dorado Hills",
    tagline: "Foothill estates, master-planned calm, and evening light.",
    summary:
      "El Dorado Hills pairs elevated living with master-planned amenities—think Serrano, Blackstone, and hillside custom homes with space to breathe.",
    heroImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=80",
    highlights: [
      "Master-planned communities with trails & clubs",
      "Luxury and family estates with view lots",
      "Strong appeal for Bay Area relocators",
    ],
    lifestyle: [
      "Weekend mornings on open space trails",
      "Golf, tennis, and clubhouse living",
      "Quiet evenings with foothill silhouettes",
    ],
    marketNote:
      "Demo market narrative only. Live median pricing and inventory velocity should be sourced from current MLS reports at launch.",
    medianDemoPrice: 1125000,
    schoolNote:
      "Families often prioritize proximity to highly regarded local campuses—verify current district boundaries and ratings during your search.",
    commuteNote:
      "Convenient access toward Folsom, Highway 50 corridors, and Sacramento employment centers.",
    seoTitle: "El Dorado Hills Real Estate | John Jackson Realty",
    seoDescription:
      "Explore El Dorado Hills homes, neighborhoods, and relocation guidance with John Jackson Realty—luxury estates to family residences.",
  },
  {
    slug: "folsom",
    name: "Folsom",
    tagline: "Lake days, historic streets, and polished suburban ease.",
    summary:
      "Folsom blends Historic District charm with Empires Ranch polish—an energetic city lifestyle anchored by Folsom Lake and an evolving dining scene.",
    heroImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80",
    highlights: [
      "Folsom Lake recreation & trail network",
      "Historic Sutter Street dining & shops",
      "Family neighborhoods with strong amenities",
    ],
    lifestyle: [
      "Bike the American River trail network",
      "Saturday coffee in Historic Folsom",
      "Evenings on the lake or at local festivals",
    ],
    marketNote:
      "Demo content. Folsom’s product mix spans condos near the Historic District to golf-course estates—filter inventory to match lifestyle goals.",
    medianDemoPrice: 825000,
    schoolNote:
      "Many buyers weigh Folsom Cordova Unified options; school assignment should always be confirmed with the district.",
    commuteNote:
      "Strong Highway 50 connectivity to Sacramento and growing local employment nodes.",
    seoTitle: "Folsom CA Real Estate | John Jackson Realty",
    seoDescription:
      "Discover Folsom homes near Folsom Lake, Empire Ranch, and Historic Folsom with local guidance from John Jackson Realty.",
  },
  {
    slug: "sacramento",
    name: "Greater Sacramento",
    tagline: "Tree-lined neighborhoods, capital energy, and riverfront living.",
    summary:
      "From Land Park and East Sacramento to Natomas and downtown towers, Sacramento offers architectural variety and urban convenience with California ease.",
    heroImage:
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1800&q=80",
    highlights: [
      "Distinctive pocket neighborhoods",
      "Walkable dining & cultural districts",
      "Housing diversity from bungalows to high-rises",
    ],
    lifestyle: [
      "Farmers markets and park-centered weekends",
      "Riverfront runs and bike trails",
      "Capitol-city dining and arts calendar",
    ],
    marketNote:
      "Demo narrative. Sacramento’s micro-markets move differently—strategy should match pocket-level comps, not citywide averages alone.",
    medianDemoPrice: 625000,
    schoolNote:
      "Neighborhood-by-neighborhood school research is essential; we help clients compare options without relying on generalizations.",
    commuteNote:
      "Central access for state employment, healthcare, and regional freeways—including Bay Area connectors.",
    seoTitle: "Sacramento Real Estate | John Jackson Realty",
    seoDescription:
      "Browse Sacramento area homes and neighborhood guides with John Jackson Realty—East Sac, Land Park, downtown, and beyond.",
  },
];

export function getCommunity(slug: string) {
  return communities.find((c) => c.slug === slug);
}
