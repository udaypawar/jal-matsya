import type { Metadata, Viewport } from "next"
import { Geist_Mono, Poppins } from "next/font/google"

import "@jal-matsya/ui/globals.css"
import { site } from "@/components/home/content"
import { Providers } from "@/components/providers"
import { basePath, defaultDescription, defaultShareImage, siteUrl } from "@/lib/seo"

// Poppins for both body and headings (the storefront uses one family throughout).
const fontSans = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
})
const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

const defaultTitle = `${site.name} · Fresh fish delivered in Thane`

export const metadata: Metadata = {
  // Trailing slash so relative URLs resolve under the base path (e.g. /jal-matsya/).
  metadataBase: new URL(`${siteUrl}/`),
  title: { default: defaultTitle, template: `%s · ${site.name}` },
  description: defaultDescription,
  applicationName: site.name,
  authors: [{ name: site.founder }],
  creator: site.name,
  publisher: site.name,
  category: "food",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultShareImage()],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultShareImage()],
  },
  // Icon hrefs aren't resolved against metadataBase, so the base path is added here.
  icons: { apple: { url: `${basePath}/apple-touch-icon.png`, sizes: "180x180" } },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#074961",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body className={`${fontSans.variable} ${fontMono.variable} font-sans`}>
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-background px-4 py-2 text-sm font-medium focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
