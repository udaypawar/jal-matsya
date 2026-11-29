/**
 * Widths (px) generated for every photo in public/images, shared by the image build
 * step (scripts/optimize-images.mjs), next.config.ts and the image loader.
 */
export const imageSizes = [160]
export const deviceSizes = [320, 480, 640, 960, 1280, 1600]
export const imageWidths = [...imageSizes, ...deviceSizes]

/** Generated files live here (under public/, so they're served and exported). */
export const optimizedDir = "_img"
