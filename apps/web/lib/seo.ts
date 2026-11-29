import type { Metadata } from "next"

import {
  categories,
  faqs,
  products,
  site,
  socials,
  videos,
  type Category,
  type Product,
} from "@/components/home/content"

/*
 * SEO helpers. Server-only: SITE_URL is read at build time, never shipped to the browser.
 *
 * SITE_URL is the public URL of the site including any base path. CI sets it from
 * actions/configure-pages (the repo's Pages custom domain); the fallback covers local and
 * PR builds.
 */
export const siteUrl = (process.env.SITE_URL || "https://www.jalmatsya.com").replace(/\/+$/, "")

/** Deploy base path ("" on the custom domain), for root-relative paths such as manifest icons. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

/** Absolute URL for a site path such as "/about/" or "/images/about.jpg". */
export function absoluteUrl(path = "/") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`
}

/** Site-wide share card, rendered by app/og.png/route.tsx. */
export const ogImage = {
  path: "/og.png",
  width: 1200,
  height: 630,
  alt: "Jal Matsya · Fresh fish delivered to your doorstep in Thane",
}

/** Open Graph / Twitter image entry for the site-wide card. */
export function defaultShareImage() {
  return {
    url: absoluteUrl(ogImage.path),
    width: ogImage.width,
    height: ogImage.height,
    alt: ogImage.alt,
    type: "image/png",
  }
}

export const defaultDescription =
  "Fresh surmai, pomfret, prawns and crabs, cleaned and cut your way and delivered to your door in Thane, Wed–Sun, 8 am – 12 pm. WhatsApp: +91 98332 08788."

/**
 * Per-page metadata with a canonical URL and matching Open Graph / Twitter tags.
 * (A page's `openGraph` replaces the layout's rather than merging, so it is built here.)
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  /** Page title; the root layout appends " · Jal Matsya". Omit on the home page. */
  title?: string
  description: string
  /** Site path with trailing slash, e.g. "/pomfret/". */
  path: string
  /** Optional page-specific share image (a site path); defaults to the site card. */
  image?: { url: string; alt: string; width?: number; height?: number }
}): Metadata {
  const url = absoluteUrl(path)
  const fullTitle = title ? `${title} · ${site.name}` : undefined
  const images = [image ? { ...image, url: absoluteUrl(image.url) } : defaultShareImage()]
  return {
    ...(title && { title }),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      url,
      description,
      ...(fullTitle && { title: fullTitle }),
      images,
    },
    twitter: {
      card: "summary_large_image",
      description,
      ...(fullTitle && { title: fullTitle }),
      images,
    },
  }
}

/* ---------- Routes ---------- */

export const categoryPath = (slug: string) => `/${slug}/`

/** Landscape share card for a category, rendered by app/og/[file]/route.tsx. */
export const categoryOgImagePath = (slug: string) => `/og/${slug}.png`

/** Every indexable page, used by the sitemap. */
export const sitePages = [
  { path: "/", priority: 1 },
  ...categories.map((c) => ({ path: categoryPath(c.slug), priority: 0.9 })),
  { path: "/how-to-order/", priority: 0.8 },
  { path: "/about/", priority: 0.6 },
  { path: "/contact/", priority: 0.6 },
]

/* ---------- Structured data (schema.org JSON-LD) ---------- */

const businessId = absoluteUrl("/#business")

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessId,
    name: site.name,
    slogan: site.motto,
    description: defaultDescription,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/apple-touch-icon.png"),
    image: absoluteUrl("/images/hero-boat.jpg"),
    telephone: site.phone.replace(/\s/g, ""),
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Majiwada",
      addressLocality: "Thane",
      addressRegion: "Maharashtra",
      postalCode: site.postalCode,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", ...site.geo },
    hasMap: site.mapsCidUrl,
    areaServed: { "@type": "City", name: site.serviceArea },
    founder: { "@type": "Person", name: site.founder },
    foundingDate: "2026-01-09",
    currenciesAccepted: "INR",
    paymentAccepted: "Google Pay, UPI",
    priceRange: priceRange(),
    sameAs: [site.mapsCidUrl, ...socials.map((s) => s.href)],
  }
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl("/"),
    inLanguage: "en-IN",
    publisher: { "@id": businessId },
  }
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  }
}

function productJsonLd(product: Product) {
  return {
    "@type": "Product",
    name: `${product.name} (${product.pack})`,
    ...(product.note && { description: product.note }),
    ...(product.image && { image: absoluteUrl(product.image) }),
    category: categories.find((c) => c.slug === product.category)?.name,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "INR",
      availability: product.soldOut
        ? "https://schema.org/OutOfStock"
        : "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: product.price,
        priceCurrency: "INR",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "KGM" },
      },
      areaServed: { "@type": "City", name: site.serviceArea },
      seller: { "@id": businessId },
    },
  }
}

export function categoryJsonLd(category: Category, items: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${category.name} in ${site.serviceArea}`,
    url: absoluteUrl(categoryPath(category.slug)),
    numberOfItems: items.length,
    itemListElement: items.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: productJsonLd(p),
    })),
  }
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  }
}

export function videosJsonLd() {
  return videos.items.map((v) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: `${v.title}. ${site.name}: fresh fish home delivery in ${site.serviceArea}. Order on WhatsApp ${site.phone}.`,
    thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
    uploadDate: v.uploadDate,
    duration: v.duration,
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    publisher: { "@id": businessId },
  }))
}

function priceRange() {
  const prices = products.map((p) => p.price)
  return `₹${Math.min(...prices)}–₹${Math.max(...prices)} per kg`
}
