import type { CompetitorComparison } from "./types"

/**
 * CAROS vs LeadTruffle.
 *
 * LeadTruffle does not publish prices, so `pricing.themTiers` is null and the renderer
 * shows a "Custom quote" card.
 *
 * Two things are deliberately stated in LeadTruffle's favour here, because their own
 * features page publishes them and saying otherwise would be false: they do run
 * reactivation campaigns to past customers and old leads, and they do offer human
 * takeover and escalation alongside the AI. What they do not offer is CAROS's
 * client-branded human answering service, which is a different thing and is worded
 * as such below.
 */
export const LEADTRUFFLE: CompetitorComparison = {
  slug: "caros-vs-leadtruffle",
  name: "LeadTruffle",
  legalName: "its respective owner",
  title: "CAROS vs LeadTruffle: 2026 comparison",
  description:
    "CAROS vs LeadTruffle compared on lead response, AI voice, marketplace integrations, pricing and human answering. See where LeadTruffle is stronger, where CAROS goes further, and which fits your business.",
  heroChecked: "Updated December 2026. Every fact links to a public source.",
  pricingChecked: "Prices checked in December 2026. LeadTruffle does not publish prices, so its figures here are a quotation, not a list price.",
  sourcesChecked: "Checked in December 2026. Features and prices change, so confirm anything important with each company.",

  heroLead:
    "LeadTruffle is the stronger choice for a home service contractor whose leads arrive from paid marketplaces — Google LSA, Thumbtack, Yelp, Angi and Meta — because it connects those sources natively and books straight into the contractor CRMs like Jobber and ServiceTitan. CAROS is the broader choice for a business that wants the whole revenue operation in one place: published pricing instead of a quote, review and reputation workflows, marketing and community beyond lead response, and a client-branded human answering option alongside the AI.",

  overlap: {
    lead: "Both answer the lead fast and try to book the job. The difference is scope: LeadTruffle is built to win the marketplace lead, CAROS is built to run everything that happens after it.",
    themSubtitle: "Winning the paid-marketplace lead",
    carosSubtitle: "Running the revenue operation",
    themFurther: [
      "Google LSA and Thumbtack handling",
      "Yelp in-app messaging",
      "Angi / HomeAdvisor leads",
      "Meta Lead Ads and Messenger",
      "Per-source AI prompts",
      "Contractor CRM booking",
    ],
    sharedGround: [
      "24/7 AI answering for calls and texts",
      "Missed-call text-back",
      "Website chat and lead forms",
      "AI qualification conversations",
      "Automated follow-up sequences",
      "One unified inbox",
      "Lead routing by service area",
      "Human takeover of an AI conversation",
    ],
    carosFurther: [
      "Published pricing",
      "Review and reputation workflows",
      "Google Business Profile analysis",
      "Free public revenue audit",
      "Owner-focused revenue snapshots",
      "Marketing, social and campaigns",
      "Customer communities and courses",
      "Client-branded human answering",
      "Invoicing and e-signature",
    ],
    sources: [
      { label: "CAROS homepage", href: "/" },
      { label: "CAROS pricing", href: "/pricing" },
      { label: "LeadTruffle features", href: "https://www.leadtruffle.co/features/" },
      { label: "LeadTruffle pricing", href: "https://www.leadtruffle.co/pricing/" },
    ],
  },

  criteria: {
    lead: "The same twelve questions, answered for both, from each company’s own pages.",
    rows: [
      {
        criterion: "What it is",
        caros:
          "A Revenue Operating System: one dashboard for marketing, sales, customer communication, operations and customer success.",
        them: "An AI lead-response and booking platform for home service businesses, described as “Answer calls, qualify leads, and book jobs from one inbox.”",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "LeadTruffle homepage", href: "https://www.leadtruffle.co/" },
          { label: "LeadTruffle about", href: "https://www.leadtruffle.co/about/" },
        ],
      },
      {
        criterion: "Built for",
        caros:
          "Service businesses, startups and growing teams, with separate setups for healthcare (CAROS Medical) and financial services (CAROS Finance).",
        them: "Home service contractors in the United States and Canada, spanning trades like HVAC, plumbing, roofing and landscaping, with multi-location and agency use cases.",
        sources: [
          { label: "CAROS pricing", href: "/pricing" },
          { label: "LeadTruffle homepage", href: "https://www.leadtruffle.co/" },
          { label: "LeadTruffle about", href: "https://www.leadtruffle.co/about/" },
        ],
      },
      {
        criterion: "Pricing",
        caros: "Published. CAROS Core is $997 a month plus $2,500 one-time implementation.",
        them: "Not published. LeadTruffle’s pricing page says pricing is sales-led and that you book a demo to receive a custom offer. Four plans are named: Essential, Growth, Scale and LeadTruffle Managed.",
        sources: [
          { label: "CAROS pricing", href: "/pricing" },
          { label: "LeadTruffle pricing", href: "https://www.leadtruffle.co/pricing/" },
        ],
      },
      {
        criterion: "AI and people",
        caros: "AI receptionist, plus an AI and human model with a client-branded human answering option.",
        them: "AI voice agent and AI SMS qualification, with human takeover on SMS and human escalation rules that pause the AI and alert the team. The humans are the client’s own people.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "LeadTruffle features", href: "https://www.leadtruffle.co/features/" },
          { label: "LeadTruffle pricing", href: "https://www.leadtruffle.co/pricing/" },
        ],
      },
      {
        criterion: "Phone and messaging",
        caros: "Business phone. Calls, texts and email in one inbox, with website chat and voice.",
        them: "AI voice answering, missed-call text-back on a dedicated number, outbound calling with call recording and analysis, and an inbox covering website, calls, SMS and marketplace sources.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "LeadTruffle features", href: "https://www.leadtruffle.co/features/" },
        ],
      },
      {
        criterion: "Reviews",
        caros: "Google, Yelp, Facebook and website reviews, with monitoring, response and reputation workflows.",
        them: "No review-request or reputation workflow is published. Their site lists a review image generator utility, which is a different thing.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "LeadTruffle features", href: "https://www.leadtruffle.co/features/" },
        ],
      },
      {
        criterion: "CRM and sales",
        caros: "Contacts and opportunities by pipeline stage, open pipeline value, and flags for leads waiting too long.",
        them: "A lead dashboard with filtering, status tracking and workflow management, plus a lead-source performance view comparing lead costs and estimated won value by source.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "LeadTruffle features", href: "https://www.leadtruffle.co/features/" },
        ],
      },
      {
        criterion: "Marketing",
        caros: "Email and SMS campaigns, reactivation, and social posts drafted, approved and scheduled to connected accounts.",
        them: "AI email campaigns to past customers and old leads from your own domain, automated follow-up sequences across SMS, email, Yelp and Thumbtack, website chat widgets, exit-intent popups and embedded lead forms. No social publishing is published.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "LeadTruffle features", href: "https://www.leadtruffle.co/features/" },
        ],
      },
      {
        criterion: "Payments",
        caros: "Invoicing and e-signature, plus integrations with payment tools you already use.",
        them: "No payments or invoicing capability is published. LeadTruffle is a lead-response layer, not a billing system.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "LeadTruffle features", href: "https://www.leadtruffle.co/features/" },
        ],
      },
      {
        criterion: "Service and community",
        caros: "Ticketing with one record per customer, plus member communities with discussions, courses, webinars and paid memberships.",
        them: "Lead management, routing, notifications and reporting for up to 30 active users per company. No customer community, course or membership capability is published.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "LeadTruffle features", href: "https://www.leadtruffle.co/features/" },
        ],
      },
      {
        criterion: "Integrations",
        caros: "Works with your phone, email, SMS, calendars, payments and other supported tools. Availability depends on your setup.",
        them: "A particular strength: native Google LSA, Yelp, Thumbtack, Angi and Meta lead sources, plus contractor CRMs including Jobber, Housecall Pro, ServiceTitan, Workiz, AccuLynx, SmartMoving and HubSpot, with Zapier, webhooks and API access.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "LeadTruffle features", href: "https://www.leadtruffle.co/features/" },
          { label: "LeadTruffle integrations", href: "https://www.leadtruffle.co/integrations/" },
        ],
      },
      {
        criterion: "Onboarding and support",
        caros: "Implementation is part of every configuration, with scope confirmed before you sign.",
        them: "A dedicated onboarding call and a shared setup checklist, with the team handling the technical work with you or for you. The LeadTruffle Managed plan is explicitly “we run it for you”, with a dedicated account manager.",
        sources: [
          { label: "CAROS pricing", href: "/pricing" },
          { label: "LeadTruffle pricing", href: "https://www.leadtruffle.co/pricing/" },
        ],
      },
    ],
  },

  strengths: {
    lead: "If your leads come from paid marketplaces and you live in a contractor CRM, LeadTruffle is built exactly for that path.",
    headlineTail: "three things above all.",
    items: [
      {
        title: "The marketplace integrations are genuinely deep",
        body: "Google LSA, Yelp, Thumbtack, Angi/HomeAdvisor and Meta Lead Ads and Messenger are first-party sources, each with its own AI prompt, manual control and CRM sync — not a generic webhook.",
        source: { label: "LeadTruffle features", href: "https://www.leadtruffle.co/features/" },
      },
      {
        title: "It books into the CRM contractors already run",
        body: "Native integrations with Jobber, Housecall Pro, ServiceTitan, Workiz, AccuLynx, SmartMoving and HubSpot, plus a Zapier app, so the job lands where the business already works.",
        source: { label: "LeadTruffle features", href: "https://www.leadtruffle.co/features/" },
      },
      {
        title: "The commercial terms are unusually low-risk",
        body: "Month-to-month with no long-term contract, and their pricing page says outright: “Don’t see ROI? You’re free to go.” No implementation fee is published.",
        source: { label: "LeadTruffle pricing", href: "https://www.leadtruffle.co/pricing/" },
      },
    ],
  },

  carosFurther: {
    lead: "LeadTruffle wins the lead. CAROS runs what happens to it next, and everything the business needs around it.",
    headlineThem: "LeadTruffle wins the lead.",
    headlineCaros: "CAROS runs the business around it.",
  },

  pricing: {
    lead: "CAROS lists its prices. LeadTruffle asks you to book a demo for a quote, so the honest comparison here is what each company is willing to publish.",
    themTiers: null,
    themProse:
      "LeadTruffle’s pricing page states that it uses sales-led pricing based on the plan and support level a business needs, and that you book a demo to receive a custom offer. Four plans are named: Essential, Growth, Scale and LeadTruffle Managed. No dollar figure is published.",
    themReviewerHeading: "What they do publish about terms",
    themReviewerBody:
      "All plans are month-to-month and can be upgraded or cancelled at any time, with no long-term contract, and their pricing page states “Don’t see ROI? You’re free to go.” No implementation fee is published. Essential plans use a toll-free number, while Growth and Scale include a dedicated 10DLC number.",
    sources: [
      { label: "LeadTruffle pricing", href: "https://www.leadtruffle.co/pricing/" },
      { label: "CAROS pricing", href: "/pricing" },
    ],
  },

  fit: {
    them: [
      {
        title: "Your leads come from marketplaces",
        body: "Google LSA, Thumbtack, Yelp, Angi or Meta are where your enquiries start, and you want them handled natively.",
      },
      {
        title: "You run a contractor CRM already",
        body: "Jobber, Housecall Pro, ServiceTitan, Workiz or AccuLynx is your system of record and you want bookings landing in it.",
      },
      {
        title: "You want a month-to-month commitment",
        body: "No long-term contract and no published implementation fee, with the option to leave if it does not pay for itself.",
      },
      {
        title: "Lead response is the whole job",
        body: "You want the lead answered, qualified and booked, and you are not looking for marketing, community or reputation workflows.",
      },
    ],
    caros: [
      {
        title: "You want to know the price first",
        body: "CAROS publishes its pricing rather than quoting it on a call, so you can weigh the investment before booking anything.",
      },
      {
        title: "You need more than lead response",
        body: "Reviews and reputation, social and campaigns, invoicing, and customer communities all sit in the same system.",
      },
      {
        title: "You want people representing your brand",
        body: "CAROS offers a client-branded human answering option, so a real person can handle the calls that need judgment.",
      },
      {
        title: "You want an owner-level view",
        body: "The free revenue audit and the owner-focused snapshots show where revenue is leaking, not just which lead came in.",
      },
    ],
  },

  faqs: [
    {
      q: "Is CAROS better than LeadTruffle?",
      a: "For different businesses. CAROS is the better fit if you want the whole revenue operation in one place with published pricing and a human answering option. LeadTruffle is the better fit if your leads come from paid marketplaces, you live in a contractor CRM, and lead response is the job you need done.",
    },
    {
      q: "What is the difference between CAROS and LeadTruffle?",
      a: "LeadTruffle is an AI lead-response and booking platform for home service contractors, strong on marketplace lead sources and contractor CRM integrations. CAROS is a Revenue Operating System that covers marketing, sales, communication, service, reputation and community in one dashboard, with published pricing and a client-branded human answering option.",
    },
    {
      q: "Which is cheaper, CAROS or LeadTruffle?",
      a: "It cannot be answered from public information, because LeadTruffle does not publish its prices. CAROS Core is $997 a month plus $2,500 implementation. Ask LeadTruffle for a quote on the same scope and compare the two directly.",
    },
    {
      q: "Can CAROS replace LeadTruffle?",
      a: "For the core job of answering and qualifying leads, yes. CAROS covers AI answering, missed-call follow-up, website chat, qualification and booking. If your workflow depends on LeadTruffle’s specific marketplace connections or a particular contractor CRM integration, check that path in a demo first.",
    },
    {
      q: "Does LeadTruffle have review management like CAROS?",
      a: "No. LeadTruffle does not publish review-request or reputation workflows. CAROS covers Google, Yelp, Facebook and website reviews with monitoring, responses and reputation workflows.",
    },
    {
      q: "Does LeadTruffle offer human answering?",
      a: "LeadTruffle lets a member of your own team take over an AI conversation, and it can pause the AI and alert your team on escalation. That is different from CAROS’s client-branded human answering option, where real people represent your business as part of the service.",
    },
    {
      q: "Does CAROS integrate with my contractor CRM?",
      a: "CAROS works with supported phone, email, SMS, calendar and payment tools, and you can keep platforms like ServiceTitan or Jobber. What connects depends on your setup, which CAROS confirms before you sign.",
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
      name: "LeadTruffle",
      links: [
        { label: "Homepage", href: "https://www.leadtruffle.co/" },
        { label: "Features", href: "https://www.leadtruffle.co/features/" },
        { label: "Pricing", href: "https://www.leadtruffle.co/pricing/" },
        { label: "Integrations", href: "https://www.leadtruffle.co/integrations/" },
        { label: "About", href: "https://www.leadtruffle.co/about/" },
      ],
    },
  ],

  images: {
    commandCenter: "/caros-compare/command-center.webp",
    owner: "/caros-compare/owner.webp",
    team: "/caros-compare/team.webp",
  },
}
