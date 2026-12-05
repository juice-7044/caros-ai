export const NAV_LINKS = [
  { labelKey: "home", href: "https://getcaros.com", external: true },
  { labelKey: "howItWorks", href: "/how-it-works" },
  { labelKey: "included", href: "/whats-included" },
  { labelKey: "marketingRoi", href: "/marketing-roi" },
  { labelKey: "whyCaros", href: "/why-caros" },
  { labelKey: "industries", href: "/industries" },
  { labelKey: "pricing", href: "/pricing" },
  { labelKey: "about", href: "/about" },
  { labelKey: "freeResources", href: "/resources" },
]

export const AUDIT_HREF = "/revenue-audit"
export const AUDIT_LABEL = "Book A Business Review"

// Core brand tagline — kept prominent across the site
export const PRODUCT_TAGLINE = "AI where it makes sense. Humans where they matter. Automation underneath both."

// External free revenue insights tool (GoHighLevel-hosted)
export const INSIGHTS_URL = "https://free-revenue-insights.getcarosai.com"
export const INSIGHTS_LABEL = "Free Business Insights"

// External free business audit tool (GoHighLevel-hosted)
export const AUDIT_URL = "https://free-revenue-audit.getcarosai.com"
export const AUDIT_URL_LABEL = "Generate My Free Business Audit"

// Revenue Audit Review booking (Ann, 8 Nov 2026: off GHL). The CAROS account's own Cal.com event (30 min, Location
// "Link meeting"), owned by the Cal.com user connected to CAROS, so every booking lands in the CAROS calendar with its
// own CAROS room and waiting room.
export const BOOKING_URL = "https://cal.com/caros-xpisne/revenue-audit"
// "Book a Demo" / "Talk to sales" buttons: the Discovery Call (45 min, "Get to know CAROS and see if we are a fit").
export const DISCOVERY_URL = "https://cal.com/caros-xpisne/discovery-call"
// The client kickoff call after payment (45 min, same Cal.com account).
export const KICKOFF_URL = "https://cal.com/caros-xpisne/caros-kickoff-call"
// Live clients' check-ins (15 min, same Cal.com account).
export const CHECKIN_URL = "https://cal.com/caros-xpisne/client-check-in"

// The booking page with the visitor's name and email already filled in (Cal.com prefill parameters), so someone who
// just sent the Revenue Audit form doesn't type them twice.
export function bookingUrlFor(person: { name?: string; email?: string }, base: string = BOOKING_URL): string {
  const url = new URL(base)
  if (person.name?.trim()) url.searchParams.set("name", person.name.trim())
  if (person.email?.trim()) url.searchParams.set("email", person.email.trim())
  return url.toString()
}

const AUDIT_UTM_DEFAULTS = { utm_source: "getcaros", utm_medium: "website", utm_campaign: "revenue-audit-form" }

// The visit's own utm_source / utm_medium / utm_campaign, each falling back to the website default.
function auditUtmFor(pageSearch: string): Record<string, string> {
  const incoming = new URLSearchParams(pageSearch)
  return Object.fromEntries(Object.entries(AUDIT_UTM_DEFAULTS).map(([key, fallback]) => [key, incoming.get(key)?.trim().slice(0, 100) || fallback]))
}

// The prefilled, attributed page on cal.com itself: the way through when the embedded calendar cannot load.
// No other page parameter is passed on.
export function auditBookingUrlFor(person: { name?: string; email?: string }, pageSearch: string): string {
  const url = new URL(bookingUrlFor(person))
  for (const [key, value] of Object.entries(auditUtmFor(pageSearch))) url.searchParams.set(key, value)
  return url.toString()
}

// Our own booking page with the calendar embedded. Cal.com's free plan has no "Redirect on booking" setting, so the
// page catches the booking itself.
export const AUDIT_BOOK_PATH = "/revenue-audit/book"
export const BOOKING_CAL_LINK = "caros-xpisne/revenue-audit"
// The one place a visitor goes after booking. Never take this from the page address (open redirect).
export const AFTER_BOOKING_URL = "https://free-revenue-audit.getcarosai.com/?booked=1"

// What the embedded calendar is told: name and email when known, plus the three utm keys.
export function bookingEmbedConfig(person: { name?: string; email?: string }, pageSearch: string): Record<string, string> {
  return Object.fromEntries(new URL(auditBookingUrlFor(person, pageSearch)).searchParams)
}

// Where the Revenue Audit form sends someone next.
export function auditBookPageHref(person: { name?: string; email?: string }, locale: string, pageSearch: string): string {
  return `/${locale}${AUDIT_BOOK_PATH}?${new URLSearchParams(bookingEmbedConfig(person, pageSearch))}`
}

// Inline script for the root layout, ahead of every tag: on the booking page it keeps name and email for the calendar
// and removes them from the address, so analytics and ad pixels never record them as part of the page URL.
export const BOOKING_PREFILL_SCRUB_SCRIPT = `(function(){var l=window.location;if(!/^\\/(en|es)\\/revenue-audit\\/book\\/?$/.test(l.pathname))return;var q=new URLSearchParams(l.search),n=q.get("name"),e=q.get("email");if(n===null&&e===null)return;window.__carosBookingPrefill={name:n||"",email:e||""};q.delete("name");q.delete("email");var s=q.toString();window.history.replaceState(window.history.state,"",l.pathname+(s?"?"+s:"")+l.hash)})()`

export const DIAGNOSTIC_HREF = "/diagnostic"
export const DIAGNOSTIC_LABEL = "Free Diagnostic"

export const EMAIL = "inquiries@getcarosai.com"
export const EMAIL_HREF = "mailto:inquiries@getcarosai.com"

// Legal entity / official business contact details
export const COMPANY_NAME = "CAROSAi LLC"
export const COMPANY_ADDRESS = "418 Broadway, Ste. N, Albany, NY 12207"
export const COMPANY_EMAIL = "inquiries@getcarosai.com"
export const COMPANY_EMAIL_HREF = "mailto:inquiries@getcarosai.com"
export const COMPANY_PHONE = "+1 (631) 906-7956"
export const COMPANY_PHONE_HREF = "tel:+16319067956"

// Pages that contain a lead form — the floating chat widget is suppressed here
export const FORM_PATHS = ["/affiliates"]

export const INDUSTRIES = [
  "Startups & Founders",
  "Roofing",
  "HVAC",
  "Plumbing",
  "Electrical",
  "Cleaning",
  "Landscaping",
  "Painting",
  "Pest Control",
  "Pressure Washing",
  "Handyman",
  "Flooring",
  "General Contracting",
  "Pool Services",
  "Medical Practices",
  "Wellness Spas",
  "Insurance Brokerage",
  "Law Firms",
  "Financial Services",
  "Party & Event Rentals",
  "Travel Agents",
  "Real Estate",
  "Events & Retreats",
  "Coaching & Professional Services",
  "Religious Institutions",
]

export const PILLARS = [
  {
    id: "acquisition",
    label: "Customer Acquisition",
    question: "Where are my customers coming from?",
    blurb: "Capture leads from the places your customers already find you.",
    items: [
      "Google & Facebook lead capture",
      "Website forms & web chat",
      "SMS & missed-call text back",
      "QR codes on signage & trucks",
      "Social & referral capture",
      "Tracking codes on every source",
    ],
  },
  {
    id: "operations",
    label: "Revenue Operations",
    question: "What happens after they find me?",
    blurb: "Turn inquiries into appointments, estimates, follow-up, and booked work.",
    items: [
      "CRM & opportunity pipeline",
      "Human answering under your brand",
      "Appointment booking workflows",
      "Estimate follow-up & nudging",
      "Automated lead nurturing",
      "Digital signatures & invoicing",
    ],
  },
  {
    id: "success",
    label: "Customer Success",
    question: "What happens after I finish the job?",
    blurb: "Stay connected after the job, generate reviews, reactivate customers, and create repeat business.",
    items: [
      "Review requests & responses",
      "Referral campaigns per job",
      "Repeat-service reminders",
      "Dormant customer reactivation",
      "Membership fulfillment",
      "Win-back offers",
    ],
  },
  {
    id: "intelligence",
    label: "Business Intelligence",
    question: "Is any of this actually making me money?",
    blurb: "See what generates leads, bookings, customers, and revenue.",
    items: [
      "Lead-source attribution",
      "Booked-revenue reporting",
      "Marketing ROI by campaign",
      "Pipeline reporting",
      "Weekly performance reports",
      "Monthly business briefing",
    ],
  },
  {
    id: "platform",
    label: "Platform & Integrations",
    question: "How do I keep track of all of this?",
    blurb: "Connect the tools you already use into one operating system.",
    items: [
      "Phone, email & SMS",
      "Calendars & scheduling",
      "Website & advertising sources",
      "Payments & card-on-file",
      "Routing & FSM integrations",
      "And more, connected for you",
    ],
  },
] as const
