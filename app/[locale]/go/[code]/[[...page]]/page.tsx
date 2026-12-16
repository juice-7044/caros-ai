import { notFound, redirect } from "next/navigation"
import { teamShortTarget } from "@/lib/team-short"

// A member's short link. It renders no content and reads no account data: it only redirects to an approved
// getcaros.com page with the team code and UTMs. The site form then carries that code to CAROS.
export const metadata = { robots: { index: false, follow: false } }

export default async function TeamShortLinkPage({ params, searchParams }: {
  params: Promise<{ locale: string; code: string; page?: string[] }>
  searchParams: Promise<{ to?: string | string[] }>
}) {
  const { code, page } = await params
  const { to } = await searchParams
  if (page && page.length > 1) notFound()
  const target = teamShortTarget(code, page?.[0], Array.isArray(to) ? to[0] : to)
  if (!target) notFound()
  redirect(target)
}
