import type { CompetitorComparison } from "./types"

/**
 * CAROS vs GoHighLevel.
 *
 * HighLevel publishes its prices, so `pricing.themTiers` is populated and the renderer
 * shows their real tiers next to CAROS's. Every claim below is traceable to the URLs in
 * `sourceGroups`; the wording says only what HighLevel itself publishes.
 *
 * The one thing to be careful about here: HighLevel is sold primarily *to agencies*, who
 * then resell it white-labelled. The page says so plainly rather than pretending it is a
 * like-for-like end-business product, because a reader who is an agency will already know.
 */
export const GOHIGHLEVEL: CompetitorComparison = {
  slug: "caros-vs-gohighlevel",
  name: "GoHighLevel",
  legalName: "HighLevel LLC",
  title: "CAROS vs GoHighLevel: 2026 comparison",
  description:
    "CAROS vs GoHighLevel compared on features, pricing, AI, agency white-labelling and implementation. See where HighLevel is stronger, where CAROS goes further, and which fits your business.",
  heroChecked: "Updated December 2026. Every fact links to a public source.",
  pricingChecked: "Prices checked in December 2026 on HighLevel's own pricing page. Confirm current terms with each company before you buy.",
  sourcesChecked: "Checked in December 2026. Features and prices change, so confirm anything important with each company.",

  heroLead:
    "GoHighLevel is the stronger choice if you are an agency or reseller who wants low-cost, white-label software and will build the setup yourself: Starter is $97 a month, and the $497 plan lets you resell it as your own product and rebill usage with your own markup. CAROS is the stronger choice if you run the business and want the revenue operation run for you: one flat price with implementation included, unlimited contacts and users, no usage-based charges for calls, texts, email or AI, and AI plus a client-branded human answering option.",

  fitFirst: true,

  overlap: {
    lead: "Both are trying to replace a stack of subscriptions. The difference is who does the work: HighLevel hands an agency the building blocks, CAROS runs the operation with your team.",
    themSubtitle: "Agency tooling you build and resell",
    carosSubtitle: "A revenue operation run with you",
    themFurther: [
      "White-label desktop app",
      "SaaS mode with unlimited reselling",
      "Self-serve funnel and website builder",
      "Prospecting tool",
      "App marketplace",
      "14-day free trial",
    ],
    sharedGround: [
      "CRM and pipelines",
      "One inbox for calls, texts and email",
      "Email and SMS campaigns",
      "Booking calendars",
      "Workflow automation",
      "Review and reputation management",
      "Social media management",
      "Ad manager",
      "Payments and invoicing",
      "Courses and communities",
      "Unlimited contacts and users",
    ],
    carosFurther: [
      "Implementation done for you",
      "Client-branded human answering",
      "Free public revenue audit",
      "Google Business Profile analysis",
      "Owner-focused revenue snapshots",
      "No usage-based billing surprises",
      "Customer reactivation campaigns",
      "No reseller markup on usage",
    ],
    sources: [
      { label: "CAROS homepage", href: "/" },
      { label: "CAROS pricing", href: "/pricing" },
      { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
    ],
  },

  criteria: {
    lead: "The same twelve questions, answered for both, from each company’s own pages.",
    rows: [
      {
        criterion: "What it is",
        caros:
          "A Revenue Operating System: one dashboard for marketing, sales, customer communication, operations and customer success.",
        them: "An all-in-one platform it describes as “the AI-powered business operating system”, spanning CRM, funnels, messaging, automation and AI.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
        ],
      },
      {
        criterion: "Built for",
        caros:
          "Service businesses, startups and growing teams, with separate setups for healthcare (CAROS Medical) and financial services (CAROS Finance).",
        them: "Agencies and resellers first: “For one business or a few clients” at entry, up to “agencies managing unlimited clients”, with an explicit white-label and reseller motion.",
        sources: [
          { label: "CAROS pricing", href: "/pricing" },
          { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
        ],
      },
      {
        criterion: "Pricing",
        caros: "Published. CAROS Core is $997 a month plus $2,500 one-time implementation, with unlimited contacts and users and no usage-based charges.",
        them: "Published. Starter $97, Unlimited $297 and Founder $497 a month, plus usage-based charges and optional add-ons. Enterprise is custom.",
        sources: [
          { label: "CAROS pricing", href: "/pricing" },
          { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
        ],
      },
      {
        criterion: "AI and people",
        caros: "AI receptionist, plus an AI and human model with a client-branded human answering option.",
        them: "Conversation AI, Voice AI, Content AI, Funnel AI and Reviews AI. Their pricing page marks several of these “usage based charges apply”, and AI Employee plans are paid add-ons from $50 a month per sub-account.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
          { label: "HighLevel AI product pricing", href: "https://help.gohighlevel.com/support/solutions/articles/155000006652-ai-product-pricing" },
        ],
      },
      {
        criterion: "Phone and messaging",
        caros: "Business phone. Calls, texts and email in one inbox, with website chat and voice.",
        them: "Unified Conversations, inbound and outbound calling, two-way SMS and two-way email, all marked as carrying usage-based charges.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
        ],
      },
      {
        criterion: "Reviews",
        caros: "Google, Yelp, Facebook and website reviews, with monitoring, response and reputation workflows.",
        them: "Online reputation management and a Reviews AI agent, both listed in the core feature set.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
        ],
      },
      {
        criterion: "CRM and sales",
        caros: "Contacts and opportunities by pipeline stage, open pipeline value, and flags for leads waiting too long.",
        them: "CRM and pipelines with a prospecting tool, custom dashboards and reporting.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
        ],
      },
      {
        criterion: "Marketing",
        caros: "Email and SMS campaigns, reactivation, social posts drafted, approved and scheduled, and an ad manager for Meta, Google, LinkedIn, TikTok, Pinterest and X ad accounts, with ready-to-use ad templates.",
        them: "Funnel and website builder, ad manager, social media management, forms, surveys and quizzes, plus email and SMS marketing.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
        ],
      },
      {
        criterion: "Payments",
        caros: "Invoicing and e-signature, plus integrations with payment tools you already use.",
        them: "Payments and invoicing, with integrations listed for Stripe, PayPal, NMI, Authorize.net, Square, Adyen and Razorpay.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
        ],
      },
      {
        criterion: "Service and community",
        caros: "Ticketing with one record per customer, plus member communities with discussions, courses, webinars and paid memberships.",
        them: "Courses and communities are in the core feature set, alongside meeting rooms, events and project management on the Founder plan.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
        ],
      },
      {
        criterion: "Integrations",
        caros: "Works with your phone, email, SMS, calendars, payments and other supported tools. Availability depends on your setup.",
        them: "An app marketplace for agencies and sub-accounts, with basic API access from the $297 plan.",
        sources: [
          { label: "CAROS homepage", href: "/" },
          { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
        ],
      },
      {
        criterion: "Onboarding and support",
        caros: "Implementation is part of every configuration, with scope confirmed before you sign.",
        them: "Chat and phone support from the $97 plan, with premium support available as a $500 a month add-on. A 14-day free trial runs on every plan.",
        sources: [
          { label: "CAROS pricing", href: "/pricing" },
          { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
        ],
      },
    ],
  },

  strengths: {
    lead: "If you are an agency that wants maximum software for minimum monthly cost and will do the building yourself, HighLevel is hard to beat on price.",
    headlineTail: "three things above all.",
    items: [
      {
        title: "The entry price is a fraction of CAROS",
        body: "Starter is $97 a month, with no published implementation fee and a 14-day free trial. CAROS Core is $997 a month plus $2,500 one-time implementation.",
        source: { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
      },
      {
        title: "Agency economics are built in",
        body: "The $297 plan unlocks the white-label desktop app, and the $497 plan adds SaaS mode with unlimited reselling, so an agency can sell it as its own product and rebill usage with a markup.",
        source: { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
      },
      {
        title: "The toolkit is broad and self-serve",
        body: "A funnel and website builder, prospecting tool, app marketplace, forms, surveys and quizzes come in one subscription, ready for an agency to configure. The self-serve builder, prospecting and marketplace go beyond what CAROS offers.",
        source: { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
      },
    ],
  },

  carosFurther: {
    lead: "HighLevel gives you the pieces and the price. CAROS gives you the operation, the people and a number you can plan around.",
    headlineThem: "HighLevel gives you the pieces.",
    headlineCaros: "CAROS runs the operation.",
  },

  pricing: {
    lead: "Both companies publish their prices, which makes this comparison unusually concrete. CAROS charges a flat monthly fee with implementation. HighLevel charges less per month and then adds usage and add-ons on top.",
    themTiers: [
      { name: "Starter", price: "$97/month", implementation: "For one business or a few clients" },
      { name: "Unlimited", price: "$297/month", implementation: "For agencies managing unlimited clients" },
      { name: "Founder", price: "$497/month", implementation: "SaaS mode with unlimited reselling" },
      { name: "Enterprise", price: "Custom", implementation: "Tailored, with HIPAA compliance included" },
    ],
    themProse:
      "HighLevel’s headline price is the start, not the total. Their pricing page marks calling, email and SMS, Conversation AI, Voice AI and Reviews AI as carrying usage-based charges, and lists paid add-ons including AI Employee plans from $50 a month per sub-account, a branded client portal app at $49, HIPAA compliance at $297, premium support at $500 and a white-label mobile app at $497 a month. Usage is paid from a prepaid wallet that recharges the card on file automatically when the balance drops, and on the $497 plan an agency can rebill that usage to its clients with its own markup.",
    themReviewerHeading: "What the published price does not include",
    themReviewerBody:
      "Phone numbers, SMS and MMS, carrier fees, email sends and premium AI usage are billed in addition to the plan. Phone system charges still apply to calls even on the $97 AI Employee Unlimited plan. Enterprise is custom-priced. Everything above is taken from HighLevel’s own pricing and help pages, which note that usage-based fees may apply during the free trial.",
    sources: [
      { label: "HighLevel pricing", href: "https://www.gohighlevel.com/pricing" },
      { label: "HighLevel AI product pricing", href: "https://help.gohighlevel.com/support/solutions/articles/155000006652-ai-product-pricing" },
      { label: "HighLevel pricing guide", href: "https://help.gohighlevel.com/en/support/solutions/articles/155000001156-highlevel-pricing-guide" },
      { label: "HighLevel phone system pricing", href: "https://help.gohighlevel.com/support/solutions/articles/48001223556-lc-phone-pricing-billing-guide" },
      { label: "CAROS pricing", href: "/pricing" },
    ],
  },

  fit: {
    lead: "HighLevel is built for agencies that resell it. If you run the business yourself, the questions that matter are who builds it, what next month’s bill will be, and who answers when a customer calls.",
    them: [
      {
        title: "You are an agency or reseller",
        body: "You want to white-label the platform, run sub-accounts for clients and resell it under your own brand.",
      },
      {
        title: "You will build it yourself",
        body: "You have the time and the marketing skill to assemble funnels, workflows and automations, and you would rather not pay for implementation.",
      },
      {
        title: "Monthly cost is the deciding factor",
        body: "$97 a month is a much lower starting commitment, and a 14-day trial lets you test it first.",
      },
      {
        title: "You want to build it yourself, broadly",
        body: "A self-serve funnel and website builder, a prospecting tool and an app marketplace matter more to you than having the setup done for you.",
      },
    ],
    caros: [
      {
        title: "You want one predictable bill",
        body: "A flat monthly fee with unlimited contacts and users and no usage-based charges for calls, texts, email or AI, so a busy month or a big reactivation campaign does not raise the bill.",
      },
      {
        title: "You would rather not pay a markup on your own usage",
        body: "HighLevel lets agencies on its $497 plan rebill phone, SMS, email and AI usage to clients with their own markup. CAROS sells to you directly, with no reseller between you and the price.",
      },
      {
        title: "You are weighing it against a hire, not a $97 tool",
        body: "CAROS covers work you would otherwise staff for: answering, follow-up, scheduling and reporting. Compare it with a coordinator’s salary and the jobs lost to missed calls.",
      },
      {
        title: "You want it run, not built",
        body: "Implementation is part of the price, and the scope is agreed before you sign, rather than you assembling it alone.",
      },
      {
        title: "You want people in the loop",
        body: "AI handles routine work, and a branded human team can answer when judgment or relationships matter.",
      },
      {
        title: "You want your data kept yours",
        body: "CAROS does not sell customer or business data or use one customer’s proprietary information to train another customer’s system.",
      },
      {
        title: "You are not an agency",
        body: "If you run one business and want it handled rather than handed a toolbox, the agency-oriented features are weight you would pay for and never use.",
      },
    ],
  },

  faqs: [
    {
      q: "Is CAROS better than GoHighLevel?",
      a: "For different people. CAROS is the better fit if you want a revenue operation run for you with implementation included, predictable pricing and people alongside the AI. GoHighLevel is the better fit if you are an agency or reseller who wants low-cost, white-label software you configure yourself.",
    },
    {
      q: "What is the difference between CAROS and GoHighLevel?",
      a: "GoHighLevel is an all-in-one platform sold primarily to agencies, who resell it to their clients under their own brand. CAROS is a Revenue Operating System sold to the business that uses it, with implementation included, AI plus a client-branded human answering option, and published pricing without usage-based charges.",
    },
    {
      q: "Which is cheaper, CAROS or GoHighLevel?",
      a: "GoHighLevel is cheaper up front: Starter is $97 a month against CAROS Core at $997 a month plus $2,500 implementation. But HighLevel adds usage-based charges for calls, texts, email and premium AI, plus paid add-ons, so the total depends on volume. Compare both on the same feature set and call volume.",
    },
    {
      q: "Why is CAROS more expensive than GoHighLevel?",
      a: "The monthly fee covers different things. CAROS includes implementation, a flat price without usage-based billing, a client-branded human answering option and an owner-level revenue view. HighLevel is software you configure yourself, which is why it costs less and why agencies buy it to resell.",
    },
    {
      q: "Can CAROS replace GoHighLevel?",
      a: "For a single business that wants one system to run marketing, sales, communication, service and reputation, yes. If you are an agency using HighLevel’s white-label and reseller features to serve multiple clients, CAROS is not a like-for-like replacement.",
    },
    {
      q: "Can I use CAROS and GoHighLevel together?",
      a: "You can, and some teams do. CAROS runs the revenue operation and the customer-facing work, and integrations let it sit alongside tools you keep. What connects depends on your setup, which CAROS confirms before you sign.",
    },
    {
      q: "Does CAROS do everything GoHighLevel does?",
      a: "No, and the page above says where. HighLevel has a self-serve funnel and website builder, a prospecting tool, an app marketplace, and white-label and SaaS reselling for agencies. Both include unlimited contacts and users, an ad manager, and courses and communities. CAROS goes deeper on running the revenue operation and on the human side of answering.",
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
      name: "GoHighLevel",
      links: [
        { label: "Homepage", href: "https://www.gohighlevel.com/" },
        { label: "Pricing", href: "https://www.gohighlevel.com/pricing" },
        { label: "AI product pricing", href: "https://help.gohighlevel.com/support/solutions/articles/155000006652-ai-product-pricing" },
        { label: "Pricing guide", href: "https://help.gohighlevel.com/en/support/solutions/articles/155000001156-highlevel-pricing-guide" },
        { label: "Phone system pricing", href: "https://help.gohighlevel.com/support/solutions/articles/48001223556-lc-phone-pricing-billing-guide" },
      ],
    },
  ],

  images: {
    commandCenter: "/caros-compare/command-center.webp",
    owner: "/caros-compare/owner.webp",
    team: "/caros-compare/team.webp",
  },
}
