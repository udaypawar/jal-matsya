import { renderShareCard } from "@/lib/og-card"

/*
 * Default social share card (Open Graph / Twitter), written to out/og.png at build time.
 * A route handler rather than the opengraph-image convention, because a static export
 * saves those without a .png extension, so GitHub Pages serves them as untyped files.
 */
export const dynamic = "force-static"

export function GET() {
  return renderShareCard({
    title: "Fresh fish delivered to your doorstep in Thane",
    subtitle: "Surmai · Pomfret · Prawns · Crabs — cleaned & cut your way",
    photo: "hero-boat.jpg",
  })
}
