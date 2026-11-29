import { MessageCircle, Phone } from "lucide-react"

import { site } from "@/components/home/content"
import { EnquireLink } from "@/components/home/enquiry"
import { PageHeader } from "@/components/home/page-header"
import { Follow, Process, Terms } from "@/components/home/sections"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "How to order fresh fish in Thane",
  description:
    "Order fresh fish on WhatsApp a day in advance. Minimum 1 kg per fish and ₹400 per order, priced on gross weight, delivered across Thane 8 am – 12 pm. Pay by Google Pay.",
  path: "/how-to-order/",
})

export default function HowToOrderPage() {
  return (
    <>
      <PageHeader
        trail={[{ name: "How to order", path: "/how-to-order/" }]}
        title="How to order fresh fish in Thane"
      >
        <p>
          There&apos;s no online checkout: message us on WhatsApp with the fish, size and quantity
          you want, and we confirm your order a day in advance based on the fresh catch available.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <EnquireLink className="inline-flex h-11 items-center gap-2 rounded-full bg-success px-6 text-sm font-semibold text-success-foreground hover:bg-success/90">
            <MessageCircle className="size-4" /> Order on WhatsApp
          </EnquireLink>
          <a
            href={site.phoneHref}
            className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-primary px-6 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Phone className="size-4" /> Call {site.phone}
          </a>
        </div>
      </PageHeader>
      <Process />
      <Terms />
      <Follow />
    </>
  )
}
