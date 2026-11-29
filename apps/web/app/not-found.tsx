import type { Metadata } from "next"
import Link from "next/link"
import { MessageCircle } from "lucide-react"

import { categories } from "@/components/home/content"
import { EnquireLink } from "@/components/home/enquiry"
import { MobileBar } from "@/components/home/mobile-bar"
import { SiteFooter } from "@/components/home/site-footer"
import { SiteHeader } from "@/components/home/site-header"

// Next adds `noindex` to the 404 page itself.
export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-4 py-16 text-center sm:py-24">
        <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          This page swam away
        </h1>
        <p className="mt-3 text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist. Try one of these instead:
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          <li>
            <Link
              href="/"
              className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              Home
            </Link>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/${c.slug}/`}
                className="inline-flex h-10 items-center rounded-full border-2 border-primary px-5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
        <EnquireLink className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
          <MessageCircle className="size-4" /> Or ask us on WhatsApp
        </EnquireLink>
      </main>
      <SiteFooter />
      <MobileBar />
    </>
  )
}
