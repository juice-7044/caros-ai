import type { Metadata } from 'next'
import approved from './approved-seo.json'

type ApprovedCopy = { title: string; description?: string }

/** Exact owner-approved copy, scoped to the listed locale/path only.
 * Absolute titles avoid appending a second brand suffix from the layout template.
 * Missing description means retain existing copy, never publish a review placeholder.
 */
export function withApprovedSeo(path: string, metadata: Metadata): Metadata {
  const copy = (approved as Record<string, ApprovedCopy>)[path]
  if (!copy) return metadata
  const description = copy.description === undefined ? {} : { description: copy.description }
  return {
    ...metadata,
    title: { absolute: copy.title },
    ...description,
    openGraph: { ...metadata.openGraph, title: copy.title, ...description },
    ...(metadata.twitter ? { twitter: { ...metadata.twitter, title: copy.title, ...description } } : {}),
  }
}
