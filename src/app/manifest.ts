import type { MetadataRoute } from "next";
import { hero, identity } from "@/lib/content";

// Served at /manifest.webmanifest. Controls the name, colours and icon used
// when the site is saved to a phone's home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${identity.name} — ${identity.role}`,
    short_name: identity.name,
    description: hero.supporting,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
