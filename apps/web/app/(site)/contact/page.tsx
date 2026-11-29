import type { LucideIcon } from "lucide-react"
import { BadgeIndianRupee, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react"

import { site, socials } from "@/components/home/content"
import { EnquireLink } from "@/components/home/enquiry"
import { PageHeader } from "@/components/home/page-header"
import { Container } from "@/components/home/sections"
import { JsonLd } from "@/components/json-ld"
import { localBusinessJsonLd, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Contact us",
  description: `Contact ${site.name}, ${site.area}: call or WhatsApp ${site.phone}, or email us. Fresh fish delivery in ${site.serviceArea}, ${site.delivery.daysShort}, ${site.delivery.hours}.`,
  path: "/contact/",
})

const cardClass = "flex gap-4 rounded-xl border bg-card p-5"

function Detail({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon
  title: string
  children: React.ReactNode
}) {
  return (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary-subtle text-primary">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-foreground">{title}</span>
        <span className="block text-sm break-words text-muted-foreground">{children}</span>
      </span>
    </>
  )
}

export default function ContactPage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <PageHeader trail={[{ name: "Contact", path: "/contact/" }]} title={`Contact ${site.name}`}>
        <p>
          The quickest way to reach us is WhatsApp. Message us the fish, size and quantity, and
          we&apos;ll confirm availability and price for tomorrow&apos;s delivery.
        </p>
      </PageHeader>

      <Container>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li>
            <EnquireLink className={`${cardClass} hover:border-primary`}>
              <Detail icon={MessageCircle} title="WhatsApp">
                {site.phone}
              </Detail>
            </EnquireLink>
          </li>
          <li>
            <a href={site.phoneHref} className={`${cardClass} hover:border-primary`}>
              <Detail icon={Phone} title="Call">
                {site.phone}
              </Detail>
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className={`${cardClass} hover:border-primary`}>
              <Detail icon={Mail} title="Email">
                {site.email}
              </Detail>
            </a>
          </li>
          <li>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${cardClass} hover:border-primary`}
            >
              <Detail icon={MapPin} title="Location · Google Maps">
                {site.area} {site.postalCode} · delivery in {site.serviceArea} only
              </Detail>
            </a>
          </li>
          <li className={cardClass}>
            <Detail icon={Clock} title="Delivery days & hours">
              {site.delivery.days}, {site.delivery.hours} · order a day in advance, cancel before
              10:00 pm
            </Detail>
          </li>
          <li className={cardClass}>
            <Detail icon={BadgeIndianRupee} title="Payment">
              {site.upi.app}: {site.upi.number} ({site.upi.name}), or scan the QR on your container
            </Detail>
          </li>
        </ul>

        <div className="mt-10">
          <h2 className="text-lg font-semibold text-foreground">Follow us</h2>
          <ul className="mt-3 flex flex-wrap gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full border-2 border-primary px-5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </>
  )
}
