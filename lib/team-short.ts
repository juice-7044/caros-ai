// Public short links for the CAROS sales team. The dashboard copies getcaros.com/en/go/<16-hex code> (the revenue audit)
// or /en/go/<code>/<page-key> (another form page), and /en/go/<code>?to=<path> for a pasted getcaros.com page. The site
// redirects to that page with the code as `team` and as a UTM; the site forms then send it to CAROS as `_caros_member`.
// The code is a public identifier, not a secret. No cookie, storage, account read or database read happens here.
export const TEAM_SHORT_CODE = /^[0-9a-f]{16}$/
export const TEAM_SHORT_BASE = "https://getcaros.com"

// Keep these keys in step with lib/caros/team-links.ts in juice-7044/ask-caros.
export const TEAM_SHORT_PAGES = {
  audit: "/en/revenue-audit",
  "guide-hvac": "/en/free/hvac-maintenance-agreements",
  "guide-plumbing": "/en/free/plumbing-after-hours-revenue",
  "guide-realtors": "/en/free/real-estate-5-minute-rule",
  "guide-roofing": "/en/free/roofing-storm-surge",
  "compare-podium": "/en/caros-vs-podium",
  "compare-gohighlevel": "/en/caros-vs-gohighlevel",
  "compare-leadtruffle": "/en/caros-vs-leadtruffle",
  nonprofit: "/en/industries/nonprofits",
} as const

/** The getcaros.com URL a short link redirects to, or null for a bad code, page key or off-site path. */
export function teamShortTarget(code: string, pageKey?: string | null, to?: string | null): string | null {
  if (!TEAM_SHORT_CODE.test(code)) return null
  const custom = to?.trim()
  let path: string
  if (custom) {
    if (!custom.startsWith("/") || custom.startsWith("//")) return null
    path = custom
  } else if (pageKey) {
    const known = (TEAM_SHORT_PAGES as Record<string, string>)[pageKey]
    if (!known) return null
    path = known
  } else {
    path = TEAM_SHORT_PAGES.audit
  }
  let url: URL
  try { url = new URL(path, TEAM_SHORT_BASE) } catch { return null }
  if (url.origin !== TEAM_SHORT_BASE) return null
  url.searchParams.set("utm_source", "sales_team")
  url.searchParams.set("utm_medium", "referral")
  url.searchParams.set("utm_campaign", code)
  url.searchParams.set("team", code)
  return url.toString()
}
