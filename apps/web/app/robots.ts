import type { MetadataRoute } from "next"

import { absoluteUrl, basePath } from "@/lib/seo"

// Static export: generate robots.txt at build time.
export const dynamic = "force-static"

/*
 * Crawlers only read robots.txt from a domain's root. On a GitHub Pages project site
 * (udaypawar.github.io/jal-matsya) this file is served under the base path and ignored,
 * so submit the sitemap in Google Search Console instead. With a custom domain it applies.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: `${basePath}/component/` },
    sitemap: absoluteUrl("/sitemap.xml"),
  }
}
