#!/usr/bin/env node
/**
 * Writes resized WebP copies of public/images/* to public/_img/<name>-<width>.webp for
 * every width in lib/image-widths.mjs. next/image picks one per screen through the
 * custom loader (lib/image-loader.ts); the static export has no image server of its own.
 *
 * Runs before `next dev` and `next build`. Incremental: files newer than their source are
 * skipped. Widths above a photo's own width are capped (never upscaled).
 *
 *   node scripts/optimize-images.mjs          # generate missing / stale files
 *   node scripts/optimize-images.mjs --force  # regenerate everything
 */
import { existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs"
import { dirname, join, parse } from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

import { imageWidths, optimizedDir } from "../lib/image-widths.mjs"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const srcDir = join(root, "public/images")
const outDir = join(root, "public", optimizedDir)
const force = process.argv.includes("--force")
const QUALITY = 72

mkdirSync(outDir, { recursive: true })

const sources = readdirSync(srcDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
const expected = new Set()
let written = 0

for (const file of sources) {
  const src = join(srcDir, file)
  const srcTime = statSync(src).mtimeMs
  const { name } = parse(file)
  for (const width of imageWidths) {
    const out = join(outDir, `${name}-${width}.webp`)
    expected.add(out)
    if (!force && existsSync(out) && statSync(out).mtimeMs >= srcTime) continue
    await sharp(src)
      .rotate() // respect EXIF orientation
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(out)
    written++
  }
}

// Remove outputs whose source photo was deleted or renamed.
let removed = 0
for (const file of readdirSync(outDir)) {
  const path = join(outDir, file)
  if (!expected.has(path)) {
    rmSync(path)
    removed++
  }
}

console.log(
  `optimize-images: ${sources.length} photos, ${written} file(s) written, ${removed} removed`
)
