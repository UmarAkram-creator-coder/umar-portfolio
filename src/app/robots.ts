import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

// Served at /robots.txt. Everything is public; point crawlers at the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
