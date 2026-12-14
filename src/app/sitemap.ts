import type { MetadataRoute } from "next";
import { insightArticles } from "@/lib/insights";
import { SITE_URL } from "@/lib/seo";

const publicPaths = [
  "",
  "/about",
  "/services",
  "/approach",
  "/booking",
  "/contact",
  "/safety",
  "/insights",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...publicPaths.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...insightArticles.map(({ slug }) => ({
      url: `${SITE_URL}/insights/${slug}`,
    })),
  ];
}
