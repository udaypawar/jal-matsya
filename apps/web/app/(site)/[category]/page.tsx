import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRight, MessageCircle } from "lucide-react"

import { Art } from "@/components/home/art"
import { categories, priceUnit, productsIn, site } from "@/components/home/content"
import { EnquireLink } from "@/components/home/enquiry"
import { formatPrice } from "@/components/home/format"
import { PageHeader } from "@/components/home/page-header"
import { Container, ProductGrid, SectionHeading } from "@/components/home/sections"
import { JsonLd } from "@/components/json-ld"
import { categoryJsonLd, categoryOgImagePath, categoryPath, pageMetadata, ogImage } from "@/lib/seo"

// One static page per category (/pomfret/, /sea-fish/, …); anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }))
}

function findCategory(slug: string) {
  return categories.find((c) => c.slug === slug)
}

export async function generateMetadata({ params }: PageProps<"/[category]">): Promise<Metadata> {
  const category = findCategory((await params).category)
  if (!category) return {}
  return pageMetadata({
    title: category.seoTitle,
    description: category.description,
    path: categoryPath(category.slug),
    image: {
      url: categoryOgImagePath(category.slug),
      alt: `Fresh ${category.name.toLowerCase()} delivered in Thane by ${site.name}`,
      width: ogImage.width,
      height: ogImage.height,
    },
  })
}

export default async function CategoryPage({ params }: PageProps<"/[category]">) {
  const category = findCategory((await params).category)
  if (!category) notFound()

  const items = productsIn(category.slug)
  const fromPrice = Math.min(...items.map((p) => p.price))
  const others = categories.filter((c) => c.slug !== category.slug)
  const name = category.name.toLowerCase()

  return (
    <>
      <JsonLd data={categoryJsonLd(category, items)} />
      <PageHeader
        trail={[{ name: category.name, path: categoryPath(category.slug) }]}
        eyebrow={category.blurb}
        title={`Fresh ${name} delivered in ${site.serviceArea}`}
      >
        <p>{category.intro}</p>
        <p className="text-sm">
          From <strong className="text-foreground">{formatPrice(fromPrice)}</strong> {priceUnit} ·
          priced on gross weight · home delivery {site.delivery.daysShort}, {site.delivery.hours}
        </p>
        <EnquireLink
          message={`Hi ${site.name}, I'd like to order ${name}. What's available for tomorrow?`}
          className="mt-2 inline-flex h-11 items-center gap-2 rounded-full bg-success px-6 text-sm font-semibold text-success-foreground hover:bg-success/90"
        >
          <MessageCircle className="size-4" /> Enquire about {name}
        </EnquireLink>
      </PageHeader>

      <Container>
        <SectionHeading
          title={`${category.name} prices ${priceUnit}`}
          more={{ href: "/how-to-order/", label: "How to order" }}
        />
        <ProductGrid items={items} />
        <p className="mt-6 text-sm text-muted-foreground">
          Availability depends on the day&apos;s catch; we confirm the price and weight with you on
          WhatsApp before delivery. Minimum 1 kg per fish.
        </p>
      </Container>

      <Container band>
        <SectionHeading title="More fresh seafood" />
        <ul className="grid gap-4 sm:grid-cols-3">
          {others.map((c) => (
            <li key={c.slug}>
              <Link
                href={categoryPath(c.slug)}
                className="group flex items-center gap-4 rounded-xl border bg-card p-3 transition-shadow hover:shadow-md"
              >
                <Art
                  image={c.image}
                  alt=""
                  sizes="64px"
                  tone={c.tone}
                  icon={c.icon}
                  className="size-16 shrink-0 rounded-full"
                />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-foreground group-hover:text-primary">
                    {c.name}
                  </span>
                  <span className="block text-xs text-muted-foreground">{c.blurb}</span>
                </span>
                <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  )
}
