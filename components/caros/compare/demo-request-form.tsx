"use client"

import { useState, type FormEvent } from "react"
import { useSpanish } from "@/lib/use-spanish"
import type { SpanishCatalog } from "@/lib/spanish"
import { sendWebsiteLead } from "@/lib/caros-leads"
import { bookingUrlFor, DISCOVERY_URL } from "@/lib/site"
import { track } from "@/lib/analytics-client"
import { ArrowRight, CircleAlert, Loader2 } from "lucide-react"

// The "Talk to sales" / "Request a demo" form on the CAROS vs Podium comparison page.
//
// Ann, 14 Dec 2026: filling this form must take the visitor straight to the Discovery Call on Cal.com
// (https://cal.com/caros-xpisne/discovery-call). So the order is: post the lead to CAROS, then move the
// visitor to the calendar with their name and email already filled in and the page recorded, rather than
// leaving them on a thank-you page. A failed post stays put and shows CAROS's own reason.
//
// The lead posts to the site's general "getcaros.com website" form (lib/caros-leads.ts), which stamps the
// getcaros-website-lead tag and keeps everything typed as a note on the contact. A submission is not
// marketing consent, and no consent wording is invented here.

const WHAT_TODAY = ["Podium", "Another single tool", "Several separate tools", "Nothing yet"]

const fieldClass =
  "h-13 w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-gold focus:outline-none"

function Field({ label, htmlFor, children, hint }: { label: string; htmlFor: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-semibold text-foreground">
        {label}
        {hint ? <span className="ml-2 text-xs font-normal text-muted-foreground">{hint}</span> : null}
      </label>
      {children}
    </div>
  )
}

export function DemoRequestForm({ locale, catalog, slug }: { locale: string; catalog: SpanishCatalog; slug: string }) {
  const { tr } = useSpanish(catalog)
  /** Which comparison page this instance sits on, e.g. "caros-vs-leadtruffle". */
  const location = slug.replace(/-/g, "_")
  const [submitting, setSubmitting] = useState(false)
  const [redirecting, setRedirecting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fallbackHref, setFallbackHref] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitting || redirecting) return
    setError(null)
    setSubmitting(true)

    const data = new FormData(e.currentTarget)
    const get = (key: string) => String(data.get(key) ?? "").trim()

    const name = get("name")
    const email = get("email")
    const used = get("currentTools")
    const cover = get("message")

    const sent = await sendWebsiteLead({
      name,
      email,
      phone: get("phone"),
      company: get("company"),
      industry: get("industry"),
      page: `getcaros.com/${locale}/caros-vs-podium`,
      message: [
        used ? `Using today: ${used}` : "",
        cover ? `Demo should cover: ${cover}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
      consent: "Requested a demo from the CAROS vs Podium comparison page. No text-message or marketing consent given.",
    })

    if (!sent.ok) {
      setError(sent.error)
      setSubmitting(false)
      return
    }

    track("demo_request_submit", { location })

    // Straight to the Discovery Call with their name and email prefilled (lib/site.ts) and the page recorded.
    const target = new URL(bookingUrlFor({ name, email }, DISCOVERY_URL))
    target.searchParams.set("utm_source", "getcaros")
    target.searchParams.set("utm_medium", "website")
    target.searchParams.set("utm_campaign", slug)
    const href = target.toString()

    setFallbackHref(href)
    setRedirecting(true)
    track("demo_request_redirect", { location, destination: "discovery-call" })
    window.location.assign(href)
  }

  if (redirecting) {
    return (
      <div className="rounded-3xl border border-gold/40 bg-card p-8 text-center shadow-sm sm:p-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold">
          <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-balance text-xl font-bold tracking-tight text-foreground">
          {tr("Your request is in. Taking you to the calendar\u2026")}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {tr("If nothing happens in a few seconds, open the booking page yourself.")}
        </p>
        <a
          href={fallbackHref ?? DISCOVERY_URL}
          className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
        >
          {tr("Open the booking page")}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:p-10">
      <h3 className="text-balance text-xl font-bold tracking-tight text-foreground sm:text-2xl">{tr("Request a demo")}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {tr("Tell us what you use today. We will show you what CAROS would cover, what it would connect to, and what it would cost \u2014 then you pick a time.")}
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field label={tr("Full name")} htmlFor="demo-name">
          <input id="demo-name" name="name" required maxLength={120} autoComplete="name" placeholder={tr("Jordan Reyes")} className={fieldClass} />
        </Field>
        <Field label={tr("Work email")} htmlFor="demo-email">
          <input id="demo-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder={tr("you@company.com")} className={fieldClass} />
        </Field>
        <Field label={tr("Phone")} htmlFor="demo-phone">
          <input id="demo-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="+1 (555) 000-0000" className={fieldClass} />
        </Field>
        <Field label={tr("Company")} htmlFor="demo-company">
          <input id="demo-company" name="company" required maxLength={200} autoComplete="organization" placeholder={tr("Your business")} className={fieldClass} />
        </Field>
        <Field label={tr("Industry")} htmlFor="demo-industry">
          <input id="demo-industry" name="industry" maxLength={200} placeholder={tr("For example, HVAC or a law firm")} className={fieldClass} />
        </Field>
        <Field label={tr("What do you use today?")} htmlFor="demo-current">
          <select id="demo-current" name="currentTools" defaultValue="" className={fieldClass}>
            <option value="">{tr("Prefer not to say")}</option>
            {WHAT_TODAY.map((option) => (
              <option key={option} value={option}>
                {tr(option)}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label={tr("What should the demo cover?")} htmlFor="demo-message" hint={tr("(optional)")}>
            <textarea id="demo-message" name="message" rows={4} maxLength={2000} placeholder={tr("Anything we should know before we meet?")} className={`${fieldClass} h-auto`} />
          </Field>
        </div>
      </div>

      {/* CAROS's hidden spam trap is a field named "website"; nothing here may use that name. */}
      {error ? (
        <p role="alert" className="status-alert mt-6 rounded-xl border-2 border-destructive/60 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="group mt-7 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gold px-8 text-base font-semibold text-gold-foreground transition-all duration-300 hover:bg-gold/90 disabled:opacity-60"
      >
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
        {submitting ? tr("Sending\u2026") : tr("Request my demo")}
        {!submitting ? <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" /> : null}
      </button>

      <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
        {tr("Submitting takes you straight to the 45-minute Discovery Call to pick your time. This form does not sign you up for marketing.")}
      </p>
      <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
        {tr("Prefer to run the free revenue audit first?")}{" "}
        <a href="/revenue-audit" className="underline underline-offset-2">
          {tr("Start the audit")}
        </a>
      </p>
    </form>
  )
}
