import type { CompetitorComparison } from "./types"

/**
 * CAROS vs Podium. Rebuilt from the owner's approved Ploy page.
 *
 * Every claim here links to a public source, and the wording says only what each company
 * publishes. Podium does not publish prices, so `pricing.themTiers` is null and the
 * renderer shows a "Custom quote" card instead of a tier list.
 */
export const PODIUM: CompetitorComparison = {
  slug: "caros-vs-podium",
  name: "Podium",
  legalName: "Podium Corp., Inc.",
  title: "CAROS vs Podium: 2026 comparison",
  description:
    "CAROS vs Podium compared on features, pricing, reviews, payments and AI. See where Podium is stronger, where CAROS goes further, and which fits your business.",
  heroChecked: "Updated December 2026. Every fact links to a public source.",
  pricingChecked: "Prices checked in December 2026. Confirm current terms with each company before you buy.",
  sourcesChecked: "Checked in December 2026. Features and prices change, so confirm anything important with each company.",

  heroLead:
    "Podium is the stronger choice for local businesses that mainly want to collect reviews and take payments by text, because review invites, Text to Pay, card readers and next-day payouts all sit in one Podium inbox. CAROS is the broader choice for service businesses that want marketing, sales, communication, service and reputation run from one dashboard, especially when they need published pricing, AI with a human answering option, and CRM, pipeline and social tools in the same system.",

  overlap: {
    lead: "Both handle the first conversation with a customer. The difference is what sits around it: Podium adds payments, CAROS adds the rest of the revenue operation.",
    themSubtitle: "In-person and text payments",
    carosSubtitle: "The rest of the revenue operation",
    themFurther: ["Text to Pay", "Card readers", "Tap to pay", "Next-day payouts"],
    sharedGround: [
      "AI call and lead handling",
      "Business phone",
      "One inbox for calls, texts and email",
      "Website chat",
      "Text campaigns",
      "Review requests and replies",
      "Past-customer reactivation",
      "Workflow automation",
    ],
    carosFurther: [
      "CRM and sales pipeline",
      "Email campaigns",
      "Social post scheduling",
      "Ticketing and customer service",
      "Member communities and courses",
      "Invoicing and e-signature",
      "Reporting and daily briefs",
      "Client-branded human answering",
      "Free public revenue audit",
    ],
    sources: [
      { label: "CAROS homepage", href: "/" },
      { label: "CAROS compare", href: "/compare" },
      { label: "Podium pricing", href: "https://www.podium.com/pricing" },
      { label: "Podium payments product page", href: "https://www.podium.com/product/payments" },
    ],
  },

  criteria: {
    lead: "The same twelve questions, answered for both, from each company’s own pages.",
    rows: [
      {
        criterion: "What it is",
        caros:
          "A Revenue Operating System: one dashboard for marketing, sales, customer communication, operations and customer success.",
        them: "An AI Employee and communication platform for local businesses, built around lead conversion, messaging and reviews.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "Podium homepage", href: "https://www.podium.com/" },
          { label: "Podium pricing", href: "https://www.podium.com/pricing" },
        ],
      },
      {
        criterion: "Built for",
        caros:
          "Service businesses, startups and growing teams, with separate setups for healthcare (CAROS Medical) and financial services (CAROS Finance).",
        them: "Local businesses, with a long history in auto dealerships (“13 years with dealers led us here”).",
        sources: [
          { label: "CAROS pricing", href: "/pricing" },
          { label: "Podium homepage", href: "https://www.podium.com/" },
        ],
      },
      {
        criterion: "Pricing",
        caros: "Published. CAROS Core is $997 a month plus $2,500 one-time implementation.",
        them: "Not published. Podium’s pricing page asks you to talk to sales for a quote.",
        sources: [
          { label: "CAROS pricing", href: "/pricing" },
          { label: "Podium pricing", href: "https://www.podium.com/pricing" },
        ],
      },
      {
        criterion: "AI and people",
        caros: "AI receptionist, plus an AI and human model with a client-branded human answering option.",
        them: "AI Employee that sells, schedules and talks with customers day and night. Added on to any plan.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "CAROS compare", href: "/compare" },
          { label: "Podium pricing", href: "https://www.podium.com/pricing" },
        ],
      },
      {
        criterion: "Phone and messaging",
        caros: "Business phone. Calls, texts and email in one inbox, with website chat and voice.",
        them: "Phones on any device. One inbox for texts, calls, email, social media and website chat.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "Podium pricing", href: "https://www.podium.com/pricing" },
        ],
      },
      {
        criterion: "Reviews",
        caros: "Google, Yelp, Facebook and website reviews, with monitoring, response and reputation workflows.",
        them: "Automated review invites by text, AI-written replies and review reporting, with a focus on Google and Facebook.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "Podium reviews product page", href: "https://www.podium.com/product/reviews" },
        ],
      },
      {
        criterion: "CRM and sales",
        caros: "Contacts and opportunities by pipeline stage, open pipeline value, and flags for leads waiting too long.",
        them: "All lead channels in a single inbox, with contact profiles that sync with reviews.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "Podium pricing", href: "https://www.podium.com/pricing" },
          { label: "Podium reviews product page", href: "https://www.podium.com/product/reviews" },
        ],
      },
      {
        criterion: "Marketing",
        caros: "Email and SMS campaigns, reactivation, and social posts drafted, approved and scheduled to connected accounts.",
        them: "AI-written text marketing campaigns.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "Podium pricing", href: "https://www.podium.com/pricing" },
        ],
      },
      {
        criterion: "Payments",
        caros: "Invoicing and e-signature, plus integrations with payment tools you already use.",
        them: "Text to Pay, card readers, tap to pay, recurring payments and next-day payouts.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "Podium payments product page", href: "https://www.podium.com/product/payments" },
        ],
      },
      {
        criterion: "Service and community",
        caros: "Ticketing with one record per customer, plus member communities with discussions, courses, webinars and paid memberships.",
        them: "AI can automate customer service conversations in the inbox.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "Podium pricing", href: "https://www.podium.com/pricing" },
        ],
      },
      {
        criterion: "Integrations",
        caros: "Works with your phone, email, SMS, calendars, payments and other supported tools. Availability depends on your setup.",
        them: "Automations that connect to 200+ integrations.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "Podium pricing", href: "https://www.podium.com/pricing" },
        ],
      },
      {
        criterion: "Onboarding and support",
        caros: "Implementation is part of every configuration, with scope confirmed before you sign.",
        them: "Step-by-step onboarding, phone and chat support, a resource center and customer success managers in every plan.",
        sources: [
          { label: "CAROS pricing", href: "/pricing" },
          { label: "Podium pricing", href: "https://www.podium.com/pricing" },
        ],
      },
    ],
  },

  strengths: {
    lead: "If collecting reviews and getting paid by text are the two jobs you care about most, Podium is built around them.",
    headlineTail: "two things.",
    items: [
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
    ],
  },

  carosFurther: {
    lead: "Podium connects the conversation. CAROS connects the work around it, from first inquiry to repeat business.",
    headlineThem: "Podium connects the conversation.",
    headlineCaros: "CAROS connects the work around it.",
  },

  pricing: {
    lead: "CAROS lists its prices. Podium shares them on a sales call. Here is what each company says in public.",
    themTiers: null,
    themProse:
      "Podium’s pricing page lists no prices and asks you to talk to its sales team. G2 lists three editions, Core, Pro and Signature, with pricing from the vendor. The AI Employee is an add-on to any plan.",
    themReviewerHeading: "What reviewers say about price",
    themReviewerBody:
      "Price is the most common complaint in Podium’s G2 reviews, especially from small businesses. Capterra reviewers rate its value for money 3.9 out of 5.",
    sources: [
      { label: "Podium pricing", href: "https://www.podium.com/pricing" },
      { label: "G2 podium pricing", href: "https://www.g2.com/products/podium/pricing" },
      { label: "G2 podium pros and cons", href: "https://www.g2.com/products/podium/reviews?qs=pros-and-cons" },
      { label: "Capterra podium reviews", href: "https://www.capterra.com/p/164285/Podium/" },
    ],
  },

  fit: {
    them: [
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
    ],
    caros: [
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
    ],
  },

  faqs: [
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
      a: "For many teams, yes. CAROS covers phone, an AI receptionist, texting, email, website chat, reviews and campaigns. If you rely on Podium’s card readers or tap to pay, plan how you will take in-person payments. CAROS does not replace every specialized platform.",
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
      q: "Does CAROS have an AI receptionist like Podium’s AI Employee?",
      a: "Yes. CAROS includes an AI receptionist. It also offers a client-branded human answering option, so real people can represent your business when judgment or relationships matter.",
    },
    {
      q: "How can I see CAROS for my own business?",
      a: "Book a demo on this page or call +1 (631) 906-7956. You can also run the free revenue audit, which looks at your Google Business Profile, website and public signals for missed revenue.",
    },
  ],

  sourceGroups: [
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
  ],

  images: {
    commandCenter: "/caros-vs-podium/command-center.webp",
    owner: "/caros-vs-podium/owner.webp",
    team: "/caros-vs-podium/team.webp",
  },
}
