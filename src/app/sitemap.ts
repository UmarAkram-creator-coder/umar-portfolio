import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

// Served at /sitemap.xml. One page today; add entries here if case-study
// pages are ever split out into their own routes.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
