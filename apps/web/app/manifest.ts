import type { MetadataRoute } from "next"

import { site } from "@/components/home/content"
import { basePath, defaultDescription } from "@/lib/seo"

// Static export: generate manifest.webmanifest at build time.
export const dynamic = "force-static"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · Fresh fish delivered in Thane`,
    short_name: site.name,
    description: defaultDescription,
    start_url: `${basePath}/`,
    scope: `${basePath}/`,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#074961",
    lang: "en-IN",
    categories: ["food", "shopping"],
    icons: [
      { src: `${basePath}/icon.svg`, sizes: "any", type: "image/svg+xml" },
      { src: `${basePath}/apple-touch-icon.png`, sizes: "180x180", type: "image/png" },
    ],
  }
}
