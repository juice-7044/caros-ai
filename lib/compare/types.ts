/**
 * Types for the CAROS competitor comparison pages (/caros-vs-<competitor>).
 *
 * Every one of these pages renders from a single `CompetitorComparison` object, so a
 * new competitor is a new data file plus a six-line page — not another copy of the
 * layout. The renderer lives in components/caros/compare/competitor-comparison-page.tsx.
 *
 * House rule, enforced by review rather than by code: every claim about a competitor
 * must trace to something that competitor publishes, and the wording may say only what
 * they publish. That is why `Criterion`, `Strength` and the pricing block all carry
 * sources, and why the renderer prints them.
 */

/** A link to a published page. Same-site hrefs are locale-relative ("/pricing"). */
export type SourcedLink = { label: string; href: string }

/** A short titled paragraph, used for the "pick which" signals and the call flow. */
export type Point = { title: string; body: string }

/** An honest competitor strength. Always carries the source it came from. */
export type Strength = { title: string; body: string; source: SourcedLink }

/** A published price tier. */
export type PriceTier = { name: string; price: string; implementation: string }

/** One row of the side-by-side table. `them` is the competitor's answer. */
export type Criterion = { criterion: string; caros: string; them: string; sources: SourcedLink[] }

export type CompetitorComparison = {
  /** Route segment, e.g. "caros-vs-podium". Drives the URL and the sitemap entry. */
  slug: string
  /** Display name, as the company writes it. Interpolated into shared labels and used as the table header. */
  name: string
  /** Legal entity for the trademark attribution line, e.g. "Podium Corp., Inc.". */
  legalName: string
  title: string
  description: string

  /** The hero paragraph: the honest one-sentence verdict on who each platform suits. */
  heroLead: string

  overlap: {
    lead: string
    /** Caption under the competitor's column, e.g. "In-person and text payments". */
    themSubtitle: string
    /** Caption under the CAROS column, e.g. "The rest of the revenue operation". */
    carosSubtitle: string
    themFurther: string[]
    carosFurther: string[]
    sharedGround: string[]
    sources: SourcedLink[]
  }

  criteria: {
    lead: string
    rows: Criterion[]
  }

  strengths: {
    lead: string
    /** The italic gold half of the heading, e.g. "two things." */
    headlineTail: string
    items: Strength[]
  }

  carosFurther: {
    lead: string
    /** The competitor half of the heading, e.g. "Podium connects the conversation." */
    headlineThem: string
    /** The CAROS half of the heading, e.g. "CAROS connects the work around it." */
    headlineCaros: string
  }

  pricing: {
    lead: string
    /** Published tiers, or null when the competitor does not publish prices (renders a "Custom quote" card). */
    themTiers: PriceTier[] | null
    themProse: string
    themReviewerHeading: string
    themReviewerBody: string
    sources: SourcedLink[]
  }

  /** Optional lead under the "Who should pick which" heading; defaults to the shared line. */
  fit: { lead?: string; them: Point[]; caros: Point[] }

  /**
   * Render "Who should pick which" straight after the hero, ahead of the screenshot and
   * the comparison, so a visitor sees which product fits them before any feature list.
   */
  fitFirst?: boolean

  faqs: { q: string; a: string }[]

  sourceGroups: { name: string; links: SourcedLink[] }[]

  /** Self-hosted screenshots under /public. */
  images: { commandCenter: string; owner: string; team: string }

  /** The three "checked on" notes, kept per competitor so the wording stays exact. */
  heroChecked: string
  pricingChecked: string
  sourcesChecked: string
}
