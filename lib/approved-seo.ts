import type { Metadata } from 'next'
import approved from './approved-seo.json'
import roundTwo from './approved-seo-round2.json'

type ApprovedCopy = { title?: string; description?: string }

/** Exact owner-approved copy, scoped to the listed locale/path only.
 * Absolute titles avoid appending a second brand suffix from the layout template.
 * Missing description means retain existing copy, never publish a review placeholder.
 */
export function withApprovedSeo(path: string, metadata: Metadata): Metadata {
  const second = (roundTwo as Record<string, ApprovedCopy>)[path]
  const first = (approved as Record<string, ApprovedCopy & { title: string }>)[path]
  if (second) {
    // Only override explicitly approved fields. Absent social objects must keep
    // inheriting layout images and other metadata, rather than being replaced.
    const copy = { ...first, ...second }
    const title = copy.title === undefined ? {} : { title: { absolute: copy.title } }
    const socialTitle = copy.title === undefined ? {} : { title: copy.title }
    const description = copy.description === undefined ? {} : { description: copy.description }
    return {
      ...metadata,
      ...title,
      ...description,
      ...(metadata.openGraph ? { openGraph: { ...metadata.openGraph, ...socialTitle, ...description } } : {}),
      ...(metadata.twitter ? { twitter: { ...metadata.twitter, ...socialTitle, ...description } } : {}),
    }
  }
  const copy = first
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
