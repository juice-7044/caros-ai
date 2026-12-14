// Content for the CAROS vs Podium comparison page (/caros-vs-podium), rebuilt from the owner's approved Ploy page.
// English source text is the translation key: wrap values with `localize()` for arrays and `tr()` for inline strings,
// so the Spanish version is a catalogue fill (messages/full/caros-vs-podium.es.json) and never a second edit here.
//
// Every claim on this page links to a public source, and the wording says only what each company publishes.

export type SourcedLink = { label: string; href: string }
export type Criterion = { criterion: string; caros: string; podium: string; sources: SourcedLink[] }
export type Point = { title: string; body: string }

// Internal addresses are locale-relative ("/pricing"); the page runs them through localeHref so /es keeps its language.
// External ones are the sources each company publishes.

// "Where they overlap": what each platform covers, from each company's own product pages.
export const PODIUM_FURTHER: string[] = ["Text to Pay", "Card readers", "Tap to pay", "Next-day payouts"]

export const SHARED_GROUND: string[] = [
  "AI call and lead handling",
  "Business phone",
  "One inbox for calls, texts and email",
  "Website chat",
  "Text campaigns",
  "Review requests and replies",
  "Past-customer reactivation",
  "Workflow automation",
]

export const CAROS_FURTHER: string[] = [
  "CRM and sales pipeline",
  "Email campaigns",
  "Social post scheduling",
  "Ticketing and customer service",
  "Member communities and courses",
  "Invoicing and e-signature",
  "Reporting and daily briefs",
  "Client-branded human answering",
  "Free public revenue audit",
]

export const OVERLAP_SOURCES: SourcedLink[] = [
  { label: "CAROS homepage", href: "/" },
  { label: "CAROS compare", href: "/compare" },
  { label: "Podium pricing", href: "https://www.podium.com/pricing" },
  { label: "Podium payments product page", href: "https://www.podium.com/product/payments" },
]

// "CAROS and Podium, side by side": the same twelve criteria, answered for both.
export const CRITERIA: Criterion[] = [
  {
    criterion: "What it is",
    caros: "A Revenue Operating System: one dashboard for marketing, sales, customer communication, operations and customer success.",
    podium: "An AI Employee and communication platform for local businesses, built around lead conversion, messaging and reviews.",
    sources: [
      { label: "CAROS homepage", href: "/" },
      { label: "Podium homepage", href: "https://www.podium.com/" },
      { label: "Podium pricing", href: "https://www.podium.com/pricing" },
    ],
  },
  {
    criterion: "Built for",
    caros: "Service businesses, startups and growing teams, with separate setups for healthcare (CAROS Medical) and financial services (CAROS Finance).",
    podium: "Local businesses, with a long history in auto dealerships (\u201c13 years with dealers led us here\u201d).",
    sources: [
      { label: "CAROS pricing", href: "/pricing" },
      { label: "Podium homepage", href: "https://www.podium.com/" },
    ],
  },
  {
    criterion: "Pricing",
    caros: "Published. CAROS Core is $997 a month plus $2,500 one-time implementation.",
    podium: "Not published. Podium\u2019s pricing page asks you to talk to sales for a quote.",
    sources: [
      { label: "CAROS pricing", href: "/pricing" },
      { label: "Podium pricing", href: "https://www.podium.com/pricing" },
    ],
  },
  {
    criterion: "AI and people",
    caros: "AI receptionist, plus an AI and human model with a client-branded human answering option.",
    podium: "AI Employee that sells, schedules and talks with customers day and night. Added on to any plan.",
    sources: [
      { label: "CAROS homepage", href: "/" },
      { label: "CAROS compare", href: "/compare" },
      { label: "Podium pricing", href: "https://www.podium.com/pricing" },
    ],
  },
  {
    criterion: "Phone and messaging",
    caros: "Business phone. Calls, texts and email in one inbox, with website chat and voice.",
    podium: "Phones on any device. One inbox for texts, calls, email, social media and website chat.",
    sources: [
      { label: "CAROS homepage", href: "/" },
      { label: "Podium pricing", href: "https://www.podium.com/pricing" },
    ],
  },
  {
    criterion: "Reviews",
    caros: "Google, Yelp, Facebook and website reviews, with monitoring, response and reputation workflows.",
    podium: "Automated review invites by text, AI-written replies and review reporting, with a focus on Google and Facebook.",
    sources: [
      { label: "CAROS homepage", href: "/" },
      { label: "Podium reviews product page", href: "https://www.podium.com/product/reviews" },
    ],
  },
  {
    criterion: "CRM and sales",
    caros: "Contacts and opportunities by pipeline stage, open pipeline value, and flags for leads waiting too long.",
    podium: "All lead channels in a single inbox, with contact profiles that sync with reviews.",
    sources: [
      { label: "CAROS homepage", href: "/" },
      { label: "Podium pricing", href: "https://www.podium.com/pricing" },
      { label: "Podium reviews product page", href: "https://www.podium.com/product/reviews" },
    ],
  },
  {
    criterion: "Marketing",
    caros: "Email and SMS campaigns, reactivation, and social posts drafted, approved and scheduled to connected accounts.",
    podium: "AI-written text marketing campaigns.",
    sources: [
      { label: "CAROS homepage", href: "/" },
      { label: "Podium pricing", href: "https://www.podium.com/pricing" },
    ],
  },
  {
    criterion: "Payments",
    caros: "Invoicing and e-signature, plus integrations with payment tools you already use.",
    podium: "Text to Pay, card readers, tap to pay, recurring payments and next-day payouts.",
    sources: [
      { label: "CAROS homepage", href: "/" },
      { label: "Podium payments product page", href: "https://www.podium.com/product/payments" },
    ],
  },
  {
    criterion: "Service and community",
    caros: "Ticketing with one record per customer, plus member communities with discussions, courses, webinars and paid memberships.",
    podium: "AI can automate customer service conversations in the inbox.",
    sources: [
      { label: "CAROS homepage", href: "/" },
      { label: "Podium pricing", href: "https://www.podium.com/pricing" },
    ],
  },
  {
    criterion: "Integrations",
    caros: "Works with your phone, email, SMS, calendars, payments and other supported tools. Availability depends on your setup.",
    podium: "Automations that connect to 200+ integrations.",
    sources: [
      { label: "CAROS homepage", href: "/" },
      { label: "Podium pricing", href: "https://www.podium.com/pricing" },
    ],
  },
  {
    criterion: "Onboarding and support",
    caros: "Implementation is part of every configuration, with scope confirmed before you sign.",
    podium: "Step-by-step onboarding, phone and chat support, a resource center and customer success managers in every plan.",
    sources: [
      { label: "CAROS pricing", href: "/pricing" },
      { label: "Podium pricing", href: "https://www.podium.com/pricing" },
    ],
  },
]

// "Where Podium is strong": the honest strengths, each from Podium's own pages or public review profiles.
export type Strength = { title: string; body: string; source: SourcedLink }

export const PODIUM_STRENGTHS: Strength[] = [
  {
    title: "Reviews by text are its home turf",
    body: "Podium automates text review invites and reminders, drafts personalized replies with AI, and reports on every review it brings in.",
    source: { label: "Podium reviews product page", href: "https://www.podium.com/product/reviews" },
  },
  {
    title: "Payments live in the same thread",
    body: "Text to Pay, card readers, tap to pay, recurring payments and next-day payouts all run through the inbox your team already uses.",
    source: { label: "Podium payments product page", href: "https://www.podium.com/product/payments" },
  },
  {
    title: "Teams pick it up quickly",
    body: "Podium holds 4.5 out of 5 on G2 from 2,159 reviews. Reviewers most often praise the easy interface and simple customer texting.",
    source: { label: "G2 podium pros and cons", href: "https://www.g2.com/products/podium/reviews?qs=pros-and-cons" },
  },
]

// "Where CAROS goes further": the wider revenue operation, published pricing, and AI paired with people.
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

// "Pricing: published vs quoted": what each company says in public.
export type PriceTier = { name: string; price: string; implementation: string }

export const CAROS_TIERS: PriceTier[] = [
  { name: "CAROS Core", price: "$997/month", implementation: "$2,500 one-time implementation" },
  { name: "CAROS Medical", price: "$2,999/month", implementation: "$7,499 one-time implementation" },
  { name: "CAROS Finance, up to 10 seats", price: "From $3,997/month", implementation: "$5,997 implementation" },
  { name: "Nonprofits", price: "Custom", implementation: "Arranged through a consultation" },
]

export const PRICE_SOURCES: SourcedLink[] = [
  { label: "Podium pricing", href: "https://www.podium.com/pricing" },
  { label: "G2 podium pricing", href: "https://www.g2.com/products/podium/pricing" },
  { label: "G2 podium pros and cons", href: "https://www.g2.com/products/podium/reviews?qs=pros-and-cons" },
  { label: "Capterra podium reviews", href: "https://www.capterra.com/p/164285/Podium/" },
]

// "Who should pick which": the buyer signals, pointed one way or the other.
export const PICK_PODIUM: Point[] = [
  {
    title: "Reviews are the main goal",
    body: "You mainly want more Google reviews from text invites, with AI-written replies.",
  },
  {
    title: "You take payments at the counter",
    body: "Card readers, tap to pay and Text to Pay in one inbox matter more than a pipeline.",
  },
  {
    title: "You run a dealership or local store",
    body: "You want an AI Employee focused on answering leads and booking appointments.",
  },
]

export const PICK_CAROS: Point[] = [
  {
    title: "You are tired of juggling tools",
    body: "You want marketing, sales, communication, service and reputation in one dashboard.",
  },
  {
    title: "You want the price up front",
    body: "Published pricing lets you plan before the first sales call.",
  },
  {
    title: "You want people in the loop",
    body: "AI handles routine work, and a branded human team can answer when it matters.",
  },
  {
    title: "You work in a regulated field",
    body: "CAROS Medical runs in a HIPAA-focused environment, and CAROS Finance adds communications archiving.",
  },
]

// The questions buyers actually ask when comparing the two.
export const FAQS: { q: string; a: string }[] = [
  {
    q: "Is CAROS better than Podium?",
    a: "CAROS is the better fit if you want one system for marketing, sales, communication, service and reputation. Podium is the better fit if your main need is collecting reviews and payments by text. Neither wins every case, so start with the work you need covered.",
  },
  {
    q: "What is the difference between CAROS and Podium?",
    a: "Podium is an AI Employee and messaging platform for local businesses, known for reviews, texting and payments. CAROS is a Revenue Operating System that puts marketing, sales pipeline, communication, operations, customer service, reputation and community in one dashboard, with AI and a human answering option.",
  },
  {
    q: "Which is cheaper, CAROS or Podium?",
    a: "There is no fair answer yet, because Podium does not publish its prices. CAROS Core is $997 a month plus $2,500 one-time implementation. Ask Podium for a quote on the same features and compare the two line by line.",
  },
  {
    q: "Can CAROS replace Podium?",
    a: "For many teams, yes. CAROS covers phone, an AI receptionist, texting, email, website chat, reviews and campaigns. If you rely on Podium\u2019s card readers or tap to pay, plan how you will take in-person payments. CAROS does not replace every specialized platform.",
  },
  {
    q: "Who should choose Podium instead of CAROS?",
    a: "Choose Podium if you mostly want more reviews from text invites and want to take payments by text, card reader or tap to pay in one inbox. Dealerships and local stores that want an AI Employee focused on booking leads are also a natural fit.",
  },
  {
    q: "Does CAROS work with the tools I already use?",
    a: "Yes. CAROS works with supported phone, email, SMS, calendar and payment tools, and you can keep platforms like ServiceTitan or Jobber. What connects depends on your setup, which CAROS confirms before you sign.",
  },
  {
    q: "Does CAROS have an AI receptionist like Podium\u2019s AI Employee?",
    a: "Yes. CAROS includes an AI receptionist. It also offers a client-branded human answering option, so real people can represent your business when judgment or relationships matter.",
  },
  {
    q: "How can I see CAROS for my own business?",
    a: "Book a demo on this page or call +1 (631) 906-7956. You can also run the free revenue audit, which looks at your Google Business Profile, website and public signals for missed revenue.",
  },
]

// The sources footer: every public page this comparison leans on, grouped by owner.
export const SOURCE_GROUPS: { name: string; links: SourcedLink[] }[] = [
  {
    name: "CAROS",
    links: [
      { label: "Homepage", href: "/" },
      { label: "Pricing", href: "/pricing" },
      { label: "Compare", href: "/compare" },
      { label: "Already have software? FAQ", href: "/faq" },
    ],
  },
  {
    name: "Podium",
    links: [
      { label: "Homepage", href: "https://www.podium.com/" },
      { label: "Pricing", href: "https://www.podium.com/pricing" },
      { label: "Reviews product page", href: "https://www.podium.com/product/reviews" },
      { label: "Payments product page", href: "https://www.podium.com/product/payments" },
    ],
  },
  {
    name: "G2",
    links: [
      { label: "Podium pros and cons", href: "https://www.g2.com/products/podium/reviews?qs=pros-and-cons" },
      { label: "Podium pricing", href: "https://www.g2.com/products/podium/pricing" },
    ],
  },
  {
    name: "Capterra",
    links: [{ label: "Podium reviews", href: "https://www.capterra.com/p/164285/Podium/" }],
  },
]

// In-page section anchors (the Ploy page's own sub-nav).
export const SECTION_LINKS: { label: string; id: string }[] = [
  { label: "Comparison", id: "comparison" },
  { label: "Pricing", id: "pricing" },
  { label: "Who should pick which", id: "fit" },
  { label: "FAQ", id: "faq" },
]

// This page has no Spanish edition yet, so `tr()` returns the English source for both locales. It is deliberately NOT
// a messages/full/*.es.json file: every shipped Spanish catalogue must be genuinely translated (tests/caros-spanish.test.mjs),
// and an empty or English-copied one would be a lie. When the translation is written, add
// messages/full/caros-vs-podium.es.json and point the three importers at it instead of this.
export const SPANISH: Record<string, string> = {}

