import { MobileBar } from "@/components/home/mobile-bar"
import { SiteFooter } from "@/components/home/site-footer"
import { SiteHeader } from "@/components/home/site-header"

/** Storefront chrome shared by the home page and every content page. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <MobileBar />
    </>
  )
}
