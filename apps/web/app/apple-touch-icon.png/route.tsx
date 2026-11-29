import { ImageResponse } from "next/og"

/*
 * iOS home-screen icon (the "JM" monogram on brand teal), written to
 * out/apple-touch-icon.png at build time. A route handler, not the apple-icon convention,
 * so the file keeps its .png extension and its link gets the deploy base path.
 */
export const dynamic = "force-static"

const size = { width: 180, height: 180 }

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#074961",
        color: "white",
        fontSize: 76,
        fontWeight: 700,
        letterSpacing: -2,
      }}
    >
      JM
    </div>,
    size
  )
}
