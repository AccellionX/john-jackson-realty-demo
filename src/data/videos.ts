/**
 * YouTube showcase entries.
 * Uses well-known public sample video IDs for demo embedding only.
 * Replace with John Jackson Realty channel content for production.
 */
export interface ShowcaseVideo {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  category: "Market" | "Neighborhood" | "Seller Tips" | "Buyer Tips";
}

export const showcaseVideos: ShowcaseVideo[] = [
  {
    id: "vid-1",
    youtubeId: "ScMzIvxBSi4",
    title: "How to Tour Homes with Intention",
    description:
      "Demo placeholder video. Swap for a local market or property tour from the brokerage YouTube channel.",
    category: "Buyer Tips",
  },
  {
    id: "vid-2",
    youtubeId: "aqz-KE-bpKQ",
    title: "Preparing Your Home for Photography Day",
    description:
      "Demo placeholder. Replace with seller preparation content featuring Sacramento-area homes.",
    category: "Seller Tips",
  },
  {
    id: "vid-3",
    youtubeId: "dQw4w9WgXcQ",
    title: "Weekend in Folsom: Lifestyle Cut",
    description:
      "Demo placeholder. Intended slot for a Folsom lifestyle highlight reel.",
    category: "Neighborhood",
  },
  {
    id: "vid-4",
    youtubeId: "ysz5S6PUM-U",
    title: "Reading a CMA Without the Jargon",
    description:
      "Demo placeholder for market education content aimed at first-time Sacramento sellers.",
    category: "Market",
  },
];
