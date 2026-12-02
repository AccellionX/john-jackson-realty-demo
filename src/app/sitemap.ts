import type { MetadataRoute } from "next";
import { demoProperties } from "@/data/properties";
import { communities } from "@/data/communities";
import { blogPosts } from "@/data/blog";

const base = "https://john-jackson-realty-demo.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/properties",
    "/communities",
    "/relocation",
    "/buyers",
    "/sellers",
    "/mortgage-calculator",
    "/videos",
    "/testimonials",
    "/blog",
    "/valuation",
    "/contact",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const propertyRoutes = demoProperties.map((p) => ({
    url: `${base}/properties/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const communityRoutes = communities.map((c) => ({
    url: `${base}/communities/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const blogRoutes = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...propertyRoutes, ...communityRoutes, ...blogRoutes];
}
