import type { Metadata } from 'next'
import { headers } from 'next/headers'

export const SOCIAL_PREVIEW = {
  url: '/caros-social-preview.png',
  width: 1200,
  height: 630,
  alt: 'CAROS — One Dashboard. One Unified System. Everything That Drives Revenue.',
}

/** Complete each page's shallow social override without changing its approved copy. */
export function withSocialPreview(path: string, metadata: Metadata): Metadata {
  const og = metadata.openGraph
  const twitter = metadata.twitter
  const title = metadata.title
  const socialTitle = typeof title === 'string' ? title : title && 'absolute' in title ? title.absolute : title && 'default' in title ? title.default : undefined
  const description = metadata.description ?? og?.description ?? undefined
  return {
    ...metadata,
    openGraph: {
      ...og,
      type: 'website',
      siteName: 'CAROS',
      title: og?.title ?? socialTitle,
      description: og?.description ?? description,
      url: new URL(path, 'https://getcaros.com').href,
      locale: path.startsWith('/es') ? 'es_419' : 'en_US',
      images: [SOCIAL_PREVIEW],
    },
    twitter: {
      ...twitter,
      card: 'summary_large_image',
      title: twitter?.title ?? og?.title ?? socialTitle,
      description: twitter?.description ?? og?.description ?? description,
      images: [SOCIAL_PREVIEW.url],
    },
  }
}

/** Middleware supplies the actual localized URL, including dynamic route segments. */
export async function withRequestSocialPreview(metadata: Metadata): Promise<Metadata> {
  const requestHeaders = await headers()
  const canonical = metadata.alternates?.canonical
  const path = requestHeaders.get('x-caros-pathname') ?? (typeof canonical === 'string' ? canonical : '/en')
  return withSocialPreview(path, metadata)
}
