import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { site } from "@/components/home/content"

import { ogImage } from "./seo"

/**
 * Renders a 1200×630 social share card (brand panel + photo) to PNG at build time.
 * Used by app/og.png (site card) and app/og/[file] (one per category).
 */
export async function renderShareCard({
  title,
  subtitle,
  photo,
}: {
  title: string
  subtitle: string
  /** File in public/images, e.g. "hero-boat.jpg" (JPEG or PNG; Satori can't read WebP). */
  photo: string
}) {
  const bytes = await readFile(join(process.cwd(), "public/images", photo))
  const mime = photo.endsWith(".png") ? "image/png" : "image/jpeg"
  const photoSrc = `data:${mime};base64,${bytes.toString("base64")}`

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
        <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
        <div style={{ fontSize: 26, color: "rgba(255,255,255,0.85)" }}>{subtitle}</div>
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
    { width: ogImage.width, height: ogImage.height }
  )
}
