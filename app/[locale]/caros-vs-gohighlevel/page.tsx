import { withRequestSocialPreview } from "@/lib/social-preview"
import { withApprovedSeo } from "@/lib/approved-seo"
import { spanishTranslator } from "@/lib/spanish"
import { positioningSocialMetadata } from "@/lib/positioning-metadata"
import type { Metadata } from "next"

import { CompetitorComparisonPage } from "@/components/caros/compare/competitor-comparison-page"
import { GOHIGHLEVEL } from "@/lib/compare/gohighlevel"
import catalog from "@/messages/full/caros-vs-gohighlevel.es.json"

/** The page is entirely driven by this object plus the catalogue — see lib/compare/types.ts. */
const comparison = GOHIGHLEVEL

async function pageMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const tr = spanishTranslator(locale, catalog)
  const title = tr(comparison.title)
  const description = tr(comparison.description)
  // Both editions exist, so the locale layout's own per-locale canonical plus en/es/x-default alternates are correct.
  return withApprovedSeo(`/${locale}/${comparison.slug}`, {
    title,
    description,
    ...positioningSocialMetadata(description, locale, title),
  })
}

export default function CarosVsGoHighLevelPage() {
  return <CompetitorComparisonPage comparison={comparison} catalog={catalog} />
}

export async function generateMetadata(...args: Parameters<typeof pageMetadata>): Promise<Metadata> {
  return withRequestSocialPreview(await pageMetadata(...args))
}
