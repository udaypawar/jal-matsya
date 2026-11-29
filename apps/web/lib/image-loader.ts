import type { ImageLoaderProps } from "next/image"

import { optimizedDir } from "./image-widths.mjs"

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

/**
 * next/image loader for the static export: maps /images/<name>.<ext> at a requested width
 * to the pre-generated /_img/<name>-<width>.webp (see scripts/optimize-images.mjs) and
 * adds the deploy base path. Other sources are returned unchanged.
 */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  const match = /^\/images\/(.+)\.(?:jpe?g|png|webp)$/i.exec(src)
  if (!match) return src
  return `${basePath}/${optimizedDir}/${match[1]}-${width}.webp`
}
