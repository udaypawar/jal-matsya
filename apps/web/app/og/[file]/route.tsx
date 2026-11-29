import { categories, priceUnit, productsIn, site } from "@/components/home/content"
import { formatPrice } from "@/components/home/format"
import { renderShareCard } from "@/lib/og-card"
import { categoryOgImagePath } from "@/lib/seo"

/*
 * Landscape share card per category, written to out/og/<slug>.png at build time (the
 * product photos are portrait and crop badly in link previews).
 */
export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return categories.map((c) => ({ file: categoryOgImagePath(c.slug).split("/").pop()! }))
}

export async function GET(_request: Request, { params }: RouteContext<"/og/[file]">) {
  const { file } = await params
  const category = categories.find((c) => categoryOgImagePath(c.slug).endsWith(`/${file}`))
  if (!category?.image) return new Response("Not found", { status: 404 })

  const fromPrice = Math.min(...productsIn(category.slug).map((p) => p.price))
  return renderShareCard({
    title: `Fresh ${category.name.toLowerCase()} delivered in ${site.serviceArea}`,
    subtitle: `${category.blurb} — from ${formatPrice(fromPrice)} ${priceUnit}`,
    photo: category.image.replace(/^\/images\//, ""),
  })
}
