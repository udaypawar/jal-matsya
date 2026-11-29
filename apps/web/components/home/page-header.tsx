import { Fragment } from "react"
import Link from "next/link"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@jal-matsya/ui/components/breadcrumb"

import { JsonLd } from "@/components/json-ld"
import { breadcrumbJsonLd } from "@/lib/seo"

import { Eyebrow } from "./sections"

type Crumb = { name: string; path: string }

/**
 * Title block for content pages: visible breadcrumbs (mirrored as BreadcrumbList
 * structured data), the page's single <h1>, and an optional intro paragraph.
 */
export function PageHeader({
  trail,
  eyebrow,
  title,
  children,
}: {
  /** Pages after Home; the last one is the current page. */
  trail: Crumb[]
  eyebrow?: string
  title: string
  children?: React.ReactNode
}) {
  const crumbs: Crumb[] = [{ name: "Home", path: "/" }, ...trail]
  return (
    <div className="border-b bg-primary-subtle">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
        <Breadcrumb>
          <BreadcrumbList>
            {crumbs.map((crumb, i) =>
              i === crumbs.length - 1 ? (
                <BreadcrumbItem key={crumb.path}>
                  <BreadcrumbPage>{crumb.name}</BreadcrumbPage>
                </BreadcrumbItem>
              ) : (
                <Fragment key={crumb.path}>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link href={crumb.path}>{crumb.name}</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                </Fragment>
              )
            )}
          </BreadcrumbList>
        </Breadcrumb>
        <div className="mt-5 max-w-3xl space-y-3">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h1>
          <span className="block h-1 w-12 rounded-full bg-emphasis" />
          {children && <div className="space-y-3 pt-1 text-muted-foreground">{children}</div>}
        </div>
      </div>
    </div>
  )
}
