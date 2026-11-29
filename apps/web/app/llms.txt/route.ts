import {
  categories,
  faqs,
  priceUnit,
  process,
  productsIn,
  site,
  socials,
  terms,
} from "@/components/home/content"
import { formatPrice } from "@/components/home/format"
import { absoluteUrl, categoryPath, defaultDescription } from "@/lib/seo"

/*
 * /llms.txt (https://llmstxt.org): a plain-Markdown summary of the business for AI
 * assistants and answer engines. Generated from content.ts at build time, so prices,
 * terms and contact details always match the site.
 */
export const dynamic = "force-static"

function link(label: string, path: string, note?: string) {
  return `- [${label}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`
}

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${defaultDescription}`,
    "",
    `${site.name} ("${site.tagline}") is a fresh fish and seafood home delivery service based in ${site.area}, India, founded by ${site.founder} in January 2026. There is no online checkout: customers order on WhatsApp and pay by ${site.upi.app} or the QR code on the container.`,
    "",
    "## Key facts",
    "",
    `- Location: ${site.area}, Maharashtra ${site.postalCode}, India ([Google Maps](${site.mapsUrl}))`,
    `- Delivery area: ${site.serviceArea} only`,
    `- Delivery days and time: ${site.delivery.days}, ${site.delivery.hours} (no deliveries Monday or Tuesday)`,
    "- Orders: on WhatsApp, confirmed one day in advance",
    "- Minimum: 1 kg per fish; ₹400 per order",
    `- Prices: in INR ${priceUnit}, on gross weight`,
    `- Phone / WhatsApp: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Payment: ${site.upi.app} ${site.upi.number} (${site.upi.name}) or QR code on the container`,
    "",
    "## Products and prices",
    "",
    ...categories.flatMap((c) => [
      link(c.name, categoryPath(c.slug), c.intro),
      ...productsIn(c.slug).map(
        (p) =>
          `  - ${p.name}, ${p.pack.toLowerCase()}: ${formatPrice(p.price)} ${priceUnit}${p.note ? ` (${p.note.toLowerCase()})` : ""}${p.soldOut ? " (sold out)" : ""}`
      ),
    ]),
    "",
    "## How to order",
    "",
    ...process.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`),
    "",
    "## Terms",
    "",
    ...terms.flatMap((t) => [`### ${t.title}`, "", ...t.items.map((item) => `- ${item}`), ""]),
    "## FAQ",
    "",
    ...faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    "## Pages",
    "",
    link("Home", "/"),
    link("How to order", "/how-to-order/", "steps, terms and FAQ"),
    link("About us", "/about/"),
    link("Contact", "/contact/"),
    "",
    "## Optional",
    "",
    ...socials.map((s) => `- [${s.label}](${s.href})`),
    "",
  ]

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
