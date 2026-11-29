import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { site } from "@/components/home/content"

import { ogImage } from "@/lib/seo"

/*
 * Default social share card (Open Graph / Twitter), written to out/og.png at build time.
 * A route handler rather than the opengraph-image convention, because a static export
 * saves those without a .png extension, so GitHub Pages serves them as untyped files.
 */
export const dynamic = "force-static"

const size = { width: ogImage.width, height: ogImage.height }

export async function GET() {
  const photo = await readFile(join(process.cwd(), "public/images/hero-boat.jpg"))
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "linear-gradient(135deg, #053445 0%, #074961 55%, #0b6a8a 100%)",
        color: "white",
      }}
    >
      <div
        style={{
          width: 680,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 64px",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 999,
              background: "white",
              color: "#074961",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            JM
          </div>
          <div style={{ fontSize: 44, fontWeight: 700 }}>{site.name}</div>
        </div>
        <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.1 }}>
          Fresh fish delivered to your doorstep in Thane
        </div>
        <div style={{ fontSize: 26, color: "rgba(255,255,255,0.85)" }}>
          Surmai · Pomfret · Prawns · Crabs — cleaned & cut your way
        </div>
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            background: "#fbbc34",
            color: "#242424",
            borderRadius: 999,
            padding: "12px 28px",
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          Order on WhatsApp · {site.phone}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- rendered by Satori into a PNG, not by the browser */}
      <img
        src={photoSrc}
        alt=""
        width={520}
        height={630}
        style={{ width: 520, height: 630, objectFit: "cover" }}
      />
    </div>,
    size
  )
}
