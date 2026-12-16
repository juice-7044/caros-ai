import type { Point, PriceTier } from "./types"

/**
 * The CAROS side of every comparison page: the parts that do not change when the
 * competitor does. Anything that varies per competitor lives in that competitor's own
 * module (lib/compare/<competitor>.ts).
 *
 * These strings are the translation keys, so they must match the source text exactly.
 */

/** The eight areas CAROS covers, shown as chips in the "where CAROS goes further" block. */
export const PLATFORM_AREAS: string[] = [
  "Marketing & social media",
  "Sales",
  "Customer outreach & communication",
  "Customer reactivation",
  "Workflows & automation",
  "Customer service & success",
  "Reputation management",
  "Community building",
]

/** How an incoming call is handled. The middle step is the highlighted one. */
export const CALL_FLOW: Point[] = [
  {
    title: "AI receptionist",
    body: "Answers, qualifies and schedules routine calls.",
  },
  {
    title: "Client-branded human answering",
    body: "Real people represent your business for judgment calls, escalations and relationships.",
  },
  {
    title: "Workflows",
    body: "Follow-up, reminders and records update in one place.",
  },
]

/** CAROS's published tiers. Identical on every comparison page; sourced from /pricing. */
export const CAROS_TIERS: PriceTier[] = [
  { name: "CAROS Core", price: "$997/month", implementation: "$2,500 one-time implementation" },
  { name: "CAROS Medical", price: "$2,999/month", implementation: "$7,499 one-time implementation" },
  { name: "CAROS Finance, up to 10 seats", price: "From $3,997/month", implementation: "$5,997 implementation" },
  { name: "Nonprofits", price: "Custom", implementation: "Arranged through a consultation" },
]

/** The three CAROS-side panels in the "where CAROS goes further" section. */
export const CAROS_DASHBOARD: Point = {
  title: "One dashboard for the whole revenue operation",
  body: "Marketing and social, sales pipeline, customer communication, reactivation, workflows, customer service, reputation and community sit in one system. Your team works from one record per customer instead of jumping between logins.",
}

export const CAROS_PRICING: Point = {
  title: "You see the price before the sales call",
  body: "CAROS publishes its starting prices, so you can weigh the investment before booking a conversation. When scope changes the price, CAROS tells you why before you sign.",
}

export const CAROS_AI: Point = {
  title: "AI where it fits, people where they matter",
  body: "CAROS automates predictable work and keeps people on relationships, judgment calls and exceptions. It also offers a client-branded human answering option, so a real person can represent your business.",
}

/** In-page anchors, shared so every comparison page navigates the same way. */
export const SECTION_LINKS: { label: string; id: string }[] = [
  { label: "Comparison", id: "comparison" },
  { label: "Pricing", id: "pricing" },
  { label: "Who should pick which", id: "fit" },
  { label: "FAQ", id: "faq" },
]
