import { Hero } from "@/components/home/hero"
import {
  About,
  BestSellers,
  Categories,
  CategoryShelves,
  Follow,
  Process,
  Stats,
  Terms,
  Testimonials,
  TrustStrip,
  Videos,
  WhyUs,
} from "@/components/home/sections"
import { JsonLd } from "@/components/json-ld"
import {
  defaultDescription,
  localBusinessJsonLd,
  pageMetadata,
  videosJsonLd,
  websiteJsonLd,
} from "@/lib/seo"

export const metadata = pageMetadata({ description: defaultDescription, path: "/" })

export default function Home() {
  return (
    <>
      <JsonLd data={[localBusinessJsonLd(), websiteJsonLd(), ...videosJsonLd()]} />
      <Hero />
      <TrustStrip />
      <BestSellers />
      <Categories />
      <CategoryShelves />
      <About />
      <WhyUs />
      <Stats />
      <Process />
      <Terms />
      <Videos />
      <Testimonials />
      <Follow />
    </>
  )
}
