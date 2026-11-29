import type { MetadataRoute } from "next"

import { absoluteUrl } from "@/lib/seo"

// Static export: generate robots.txt at build time.
export const dynamic = "force-static"

/*
 * Crawlers only read robots.txt from a domain's root. On a GitHub Pages project site
 * (udaypawar.github.io/jal-matsya) this file is served under the base path and ignored,
 * so submit the sitemap in Google Search Console instead. With a custom domain it applies.
 *
 * Policy: every crawler is welcome, including AI search, assistant and training bots, so
 * the shop can be found and cited in AI answers. They're listed by name to make that
 * choice explicit (a bot with its own group ignores the `*` group).
 *
 * /component/ (the design-system showcase) is deliberately NOT disallowed: it carries a
 * `noindex` meta tag, and a disallowed page can't be crawled for crawlers to see it.
 */
const aiCrawlers = [
  // OpenAI
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google (Gemini / AI training) and Apple (Apple Intelligence)
  "Google-Extended",
  "Applebot-Extended",
  // Common Crawl (used by many AI datasets), Meta, Amazon, Mistral, DuckDuckGo
  "CCBot",
  "meta-externalagent",
  "Amazonbot",
  "MistralAI-User",
  "DuckAssistBot",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  }
}
