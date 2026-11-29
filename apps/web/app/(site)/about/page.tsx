import { site } from "@/components/home/content"
import { PageHeader } from "@/components/home/page-header"
import { About, Follow, Stats, Testimonials, WhyUs } from "@/components/home/sections"
import { JsonLd } from "@/components/json-ld"
import { localBusinessJsonLd, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "About us",
  description: `${site.name} is a Thane fish delivery service founded by ${site.founder} in January 2026: handpicked catch, cleaned and cut your way, honest weight and doorstep delivery.`,
  path: "/about/",
  image: { url: "/images/about.jpg", alt: "Fish sellers at a local market" },
})

export default function AboutPage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <PageHeader trail={[{ name: "About us", path: "/about/" }]} title={`About ${site.name}`}>
        <p>
          {site.motto}. A fish delivery service based in {site.area}, bringing the day&apos;s catch
          to homes across {site.serviceArea}.
        </p>
      </PageHeader>
      <About />
      <WhyUs />
      <Stats />
      <Testimonials />
      <Follow />
    </>
  )
}
