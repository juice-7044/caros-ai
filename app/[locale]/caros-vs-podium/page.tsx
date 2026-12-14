import { withRequestSocialPreview } from "@/lib/social-preview"
import { withApprovedSeo } from "@/lib/approved-seo"
import { spanishTranslator, localeHref } from "@/lib/spanish"
import { positioningSocialMetadata } from "@/lib/positioning-metadata"

import { useSpanish } from "@/lib/use-spanish"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, Check, CreditCard, LayoutDashboard, Minus, ShieldCheck, Users } from "lucide-react"

import { Eyebrow, AuditButton } from "@/components/caros/ui-bits"
import { Reveal } from "@/components/caros/reveal"
import { DemoRequestForm } from "@/components/caros/compare-podium/demo-request-form"
import { FaqAccordion } from "@/components/caros/compare-podium/faq-accordion"

import { AUDIT_URL, COMPANY_PHONE, COMPANY_PHONE_HREF, COMPANY_ADDRESS } from "@/lib/site"
import { DEMO_URL } from "@/lib/home-nav"
import {
  CALL_FLOW,
  CAROS_FURTHER,
  CAROS_TIERS,
  CRITERIA,
  FAQS,
  OVERLAP_SOURCES,
  PICK_CAROS,
  PICK_PODIUM,
  PLATFORM_AREAS,
  PODIUM_FURTHER,
  PODIUM_STRENGTHS,
  PRICE_SOURCES,
  SECTION_LINKS,
  SHARED_GROUND,
  SOURCE_GROUPS,
  SPANISH,
  type SourcedLink,
} from "@/lib/caros-vs-podium"

const TITLE = "CAROS vs Podium: 2026 comparison"
const DESCRIPTION =
  "CAROS vs Podium compared on features, pricing, reviews, payments and AI. See where Podium is stronger, where CAROS goes further, and which fits your business."

async function pageMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const tr = spanishTranslator(locale, SPANISH)
  const title = tr(TITLE)
  const description = tr(DESCRIPTION)
  return withApprovedSeo(`/${locale}/caros-vs-podium`, {
    title,
    description,
    ...positioningSocialMetadata(description, locale, title),
    // English is the only edition of this comparison so far, so it is the one language version Google should keep.
    // When the Spanish catalogue is filled in, this becomes a per-locale canonical plus an `es` alternate.
    alternates: {
      canonical: "/en/caros-vs-podium",
      languages: { en: "/en/caros-vs-podium", "x-default": "/en/caros-vs-podium" },
    },
  })
}

/** One "Sources:" row: internal links stay in the visitor's language, external ones are the published pages. */
function SourceRow({ sources, locale, tr }: { sources: SourcedLink[]; locale: string; tr: (s: string) => string }) {
  return (
    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
      {tr("Sources")}:{" "}
      {sources.map((source, i) => (
        <span key={`${source.href}-${source.label}`}>
          {i > 0 ? <span aria-hidden="true"> · </span> : null}
          <a
            href={source.href.startsWith("http") ? source.href : localeHref(source.href, locale)}
            {...(source.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="underline decoration-muted-foreground/40 underline-offset-2 transition-colors hover:text-foreground"
          >
            {tr(source.label)}
          </a>
        </span>
      ))}
    </p>
  )
}

export default function CarosVsPodiumPage() {
  const { tr, localize, locale } = useSpanish(SPANISH)
  const criteria = localize(CRITERIA)

  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-30">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={`h-${i}`} className="absolute left-0 right-0 h-px bg-foreground/10" style={{ top: `${16.6 * (i + 1)}%` }} />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={`v-${i}`} className="absolute bottom-0 top-0 w-px bg-foreground/10" style={{ left: `${10 * (i + 1)}%` }} />
          ))}
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-16 pt-40 lg:px-12 lg:pb-20 lg:pt-48">
          <Eyebrow>{tr("CAROS vs Podium")}</Eyebrow>
          <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.5rem,5.5vw,4.75rem)] font-display leading-[0.98] tracking-tight">
            {tr("CAROS vs Podium:")}{" "}
            <span className="font-serif font-normal italic text-gold-gradient">{tr("2026 comparison")}</span>
          </h1>
          <p className="mt-8 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground lg:text-xl">
            {tr("Podium is the stronger choice for local businesses that mainly want to collect reviews and take payments by text, because review invites, Text to Pay, card readers and next-day payouts all sit in one Podium inbox. CAROS is the broader choice for service businesses that want marketing, sales, communication, service and reputation run from one dashboard, especially when they need published pricing, AI with a human answering option, and CRM, pipeline and social tools in the same system.")}
          </p>
          <p className="mt-5 text-sm text-muted-foreground/80">{tr("Updated December 2026. Every fact links to a public source.")}</p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <AuditButton label={tr("Book a CAROS demo")} href={DEMO_URL} external />
            <AuditButton label={tr("Get your free revenue audit")} href={AUDIT_URL} variant="outline-light" external />
          </div>

          <nav aria-label={tr("On this page")} className="mt-12 flex flex-wrap items-center gap-x-2 gap-y-2">
            {SECTION_LINKS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-full border border-border bg-background/70 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-gold hover:text-foreground"
              >
                {tr(section.label)}
              </a>
            ))}
            <a
              href="#demo"
              className="rounded-full border border-gold bg-gold/10 px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-gold/20"
            >
              {tr("Book a demo")}
            </a>
          </nav>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-24 lg:px-12 lg:pb-32">
          <Reveal className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <Image
              src="/caros-vs-podium/command-center.webp"
              alt={tr("CAROS Command Center showing new deals, pipeline value, appointments and an Ask CAROS prompt in one dashboard")}
              width={1920}
              height={1179}
              priority
              className="h-auto w-full"
            />
          </Reveal>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            {tr("The CAROS Command Center, shown in a demo workspace with simulated data.")}
          </p>
        </div>
      </section>

      {/* ------------------------------------------------- Where they overlap */}
      <section id="comparison" className="scroll-mt-28 border-t border-border bg-background">
        <div className="mx-auto w-full max-w-[1200px] px-6 py-24 lg:px-12 lg:py-32">
          <Reveal>
            <Eyebrow>{tr("Where they overlap")}</Eyebrow>
            <h2 className="mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.1] tracking-tight lg:text-5xl">
              {tr("Both handle the first conversation.")}{" "}
              <span className="font-serif font-normal italic text-gold-gradient">{tr("The difference sits around it.")}</span>
            </h2>
            <p className="mt-8 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {tr("Both handle the first conversation with a customer. The difference is what sits around it: Podium adds payments, CAROS adds the rest of the revenue operation.")}
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {/* Podium goes further */}
            <Reveal className="flex flex-col rounded-2xl border border-border bg-card p-7">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-foreground/5 text-muted-foreground">
                <CreditCard className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-foreground">{tr("Podium goes further")}</h3>
              <p className="mt-1 text-sm font-medium text-muted-foreground">{tr("In-person and text payments")}</p>
              <ul className="mt-5 space-y-2.5">
                {localize(PODIUM_FURTHER).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={2.5} aria-hidden="true" />
                    {tr(item)}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Both offer */}
            <Reveal className="flex flex-col rounded-2xl border border-gold/40 bg-gold/[0.06] p-7" delay={80}>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold">
                <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-foreground">{tr("Both offer")}</h3>
              <p className="mt-1 text-sm font-medium text-muted-foreground">{tr("The shared ground")}</p>
              <ul className="mt-5 space-y-2.5">
                {localize(SHARED_GROUND).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2.5} aria-hidden="true" />
                    {tr(item)}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* CAROS goes further */}
            <Reveal className="flex flex-col rounded-2xl border border-border bg-card p-7" delay={160}>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Users className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-foreground">{tr("CAROS goes further")}</h3>
              <p className="mt-1 text-sm font-medium text-muted-foreground">{tr("The rest of the revenue operation")}</p>
              <ul className="mt-5 space-y-2.5">
                {localize(CAROS_FURTHER).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2.5} aria-hidden="true" />
                    {tr(item)}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal>
            <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
              {tr("Based on each company’s public product pages in December 2026. Features change, so confirm the details that matter to you in a demo.")}{" "}
              {tr("Sources")}:{" "}
              {OVERLAP_SOURCES.map((source, i) => (
                <span key={source.label}>
                  {i > 0 ? <span aria-hidden="true"> · </span> : null}
                  <a
                    href={source.href.startsWith("http") ? source.href : localeHref(source.href, locale)}
                    {...(source.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="underline decoration-muted-foreground/40 underline-offset-2 transition-colors hover:text-foreground"
                  >
                    {tr(source.label)}
                  </a>
                </span>
              ))}
            </p>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------- Side by side: the table */}
      <section className="border-t border-border bg-muted/40">
        <div className="mx-auto w-full max-w-[1200px] px-6 py-24 lg:px-12 lg:py-32">
          <Reveal>
            <Eyebrow>{tr("Side by side")}</Eyebrow>
            <h2 className="mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.1] tracking-tight lg:text-5xl">
              {tr("CAROS and Podium,")}{" "}
              <span className="font-serif font-normal italic text-gold-gradient">{tr("criterion by criterion.")}</span>
            </h2>
            <p className="mt-8 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {tr("The same twelve questions, answered for both, from each company’s own pages.")}
            </p>
          </Reveal>

          <Reveal className="mt-12 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] border-collapse text-left">
                <caption className="sr-only">{tr("CAROS vs Podium comparison by criterion")}</caption>
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="sticky left-0 z-20 min-w-[210px] bg-card px-5 py-5 align-bottom text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {tr("Criterion")}
                    </th>
                    <th scope="col" className="min-w-[300px] bg-gold/10 px-5 py-5 align-bottom text-sm font-bold">
                      <span className="inline-flex flex-col gap-1 text-gold">
                        {tr("CAROS")}
                        <span className="eyebrow text-[0.6rem] text-gold/70">{tr("Revenue OS")}</span>
                      </span>
                    </th>
                    <th scope="col" className="min-w-[300px] px-5 py-5 align-bottom text-sm font-bold text-muted-foreground">
                      {tr("Podium")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {criteria.map((row) => (
                    <tr key={row.criterion} className="border-b border-border/70 align-top transition-colors last:border-b-0 hover:bg-muted/40">
                      <th scope="row" className="sticky left-0 z-10 min-w-[210px] max-w-[240px] bg-card px-5 py-5 text-sm font-semibold text-foreground">
                        {tr(row.criterion)}
                      </th>
                      <td className="bg-gold/[0.06] px-5 py-5">
                        <p className="text-sm leading-relaxed text-foreground">{tr(row.caros)}</p>
                        <SourceRow sources={row.sources} locale={locale} tr={tr} />
                      </td>
                      <td className="px-5 py-5">
                        <p className="text-sm leading-relaxed text-muted-foreground">{tr(row.podium)}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------- Where Podium is strong */}
      <section className="border-t border-border bg-background">
        <div className="mx-auto w-full max-w-[1200px] px-6 py-24 lg:px-12 lg:py-32">
          <Reveal>
            <Eyebrow>{tr("Where Podium is strong")}</Eyebrow>
            <h2 className="mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.1] tracking-tight lg:text-5xl">
              {tr("Podium is genuinely good at")}{" "}
              <span className="font-serif font-normal italic text-gold-gradient">{tr("two things.")}</span>
            </h2>
            <p className="mt-8 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {tr("If collecting reviews and getting paid by text are the two jobs you care about most, Podium is built around them.")}
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {localize(PODIUM_STRENGTHS).map((strength, i) => (
              <Reveal key={strength.title} className="flex flex-col rounded-2xl border border-border bg-card p-7" delay={i * 80}>
                <h3 className="text-lg font-bold leading-snug tracking-tight text-foreground">{tr(strength.title)}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{tr(strength.body)}</p>
                <SourceRow sources={[strength.source]} locale={locale} tr={tr} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------- Where CAROS goes further */}
      <section className="border-t border-ink-border bg-ink text-ink-foreground">
        <div className="mx-auto w-full max-w-[1100px] px-6 py-24 lg:px-12 lg:py-32">
          <Reveal>
            <Eyebrow tone="gold">{tr("Where CAROS goes further")}</Eyebrow>
            <h2 className="mt-6 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight lg:text-5xl">
              {tr("Podium connects the conversation.")}{" "}
              <span className="font-serif font-normal italic text-gold-gradient">{tr("CAROS connects the work around it.")}</span>
            </h2>
            <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-ink-muted">
              {tr("Podium connects the conversation. CAROS connects the work around it, from first inquiry to repeat business.")}
            </p>
          </Reveal>

          {/* One dashboard */}
          <Reveal className="mt-16 rounded-3xl border border-ink-border bg-ink-foreground/[0.04] p-8 lg:p-12">
            <h3 className="text-balance text-2xl font-bold tracking-tight lg:text-3xl">
              {tr("One dashboard for the whole revenue operation")}
            </h3>
            <p className="mt-5 max-w-3xl text-pretty leading-relaxed text-ink-muted">
              {tr("Marketing and social, sales pipeline, customer communication, reactivation, workflows, customer service, reputation and community sit in one system. Your team works from one record per customer instead of jumping between logins.")}
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {localize(PLATFORM_AREAS).map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink px-4 py-2 text-sm font-medium text-ink-foreground"
                >
                  <Check className="h-3.5 w-3.5 text-gold" strokeWidth={3} aria-hidden="true" />
                  {tr(area)}
                </span>
              ))}
            </div>

            <p className="mt-6 text-xs text-ink-muted">
              {tr("Source")}:{" "}
              <a href={localeHref("/", locale)} className="underline decoration-ink-muted/50 underline-offset-2 hover:text-ink-foreground">
                {tr("CAROS homepage")}
              </a>
            </p>
          </Reveal>

          {/* Published pricing */}
          <Reveal className="mt-8 rounded-3xl border border-ink-border bg-ink-foreground/[0.04] p-8 lg:p-12">
            <h3 className="text-balance text-2xl font-bold tracking-tight lg:text-3xl">
              {tr("You see the price before the sales call")}
            </h3>
            <p className="mt-5 max-w-3xl text-pretty leading-relaxed text-ink-muted">
              {tr("CAROS publishes its starting prices, so you can weigh the investment before booking a conversation. When scope changes the price, CAROS tells you why before you sign.")}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-gold bg-gold/10 p-6">
                <p className="eyebrow text-gold">{tr("Core revenue operations")}</p>
                <p className="mt-3 text-lg font-bold">{tr("CAROS Core")}</p>
                <p className="mt-1 text-3xl font-extrabold tracking-tight text-gold-gradient">$997</p>
                <p className="text-sm text-ink-muted">{tr("/month")}</p>
              </div>
              <div className="rounded-2xl border border-ink-border bg-ink p-6">
                <p className="eyebrow text-ink-muted">{tr("Implementation")}</p>
                <p className="mt-3 text-lg font-bold">$2,500 {tr("one-time")}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">{tr("Final scope is confirmed before you sign.")}</p>
              </div>
            </div>

            <p className="mt-6 text-xs text-ink-muted">
              {tr("Source")}:{" "}
              <a href={localeHref("/pricing", locale)} className="underline decoration-ink-muted/50 underline-offset-2 hover:text-ink-foreground">
                {tr("CAROS pricing")}
              </a>
            </p>
          </Reveal>

          {/* AI and people */}
          <Reveal className="mt-8 rounded-3xl border border-ink-border bg-ink-foreground/[0.04] p-8 lg:p-12">
            <h3 className="text-balance text-2xl font-bold tracking-tight lg:text-3xl">
              {tr("AI where it fits, people where they matter")}
            </h3>
            <p className="mt-5 max-w-3xl text-pretty leading-relaxed text-ink-muted">
              {tr("CAROS automates predictable work and keeps people on relationships, judgment calls and exceptions. It also offers a client-branded human answering option, so a real person can represent your business.")}
            </p>

            <div className="mt-8 flex flex-col items-center">
              <div className="w-full max-w-md rounded-xl border border-ink-border bg-ink px-6 py-4 text-center text-sm font-semibold sm:text-base">
                {tr("Incoming call")}
              </div>
              <ArrowDown className="my-3 h-6 w-6 text-gold" aria-hidden="true" />
              <div className="grid w-full gap-4 sm:grid-cols-3">
                {localize(CALL_FLOW).map((step, i) => (
                  <div
                    key={step.title}
                    className={
                      i === 1
                        ? "rounded-xl border border-gold bg-gold/10 p-5 text-center"
                        : "rounded-xl border border-ink-border bg-ink p-5 text-center"
                    }
                  >
                    <p className="text-sm font-bold text-ink-foreground sm:text-base">{tr(step.title)}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">{tr(step.body)}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-8 max-w-3xl text-pretty text-sm leading-relaxed text-ink-muted">
              {tr("CAROS does not replace every specialized platform. Where integrations are still needed, CAROS helps coordinate them in one experience.")}{" "}
              {tr("Source")}:{" "}
              <a href={localeHref("/compare", locale)} className="underline decoration-ink-muted/50 underline-offset-2 hover:text-ink-foreground">
                {tr("CAROS compare")}
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------- Pricing: published vs quoted */}
      <section id="pricing" className="scroll-mt-28 border-t border-border bg-background">
        <div className="mx-auto w-full max-w-[1100px] px-6 py-24 lg:px-12 lg:py-32">
          <Reveal>
            <Eyebrow>{tr("Pricing")}</Eyebrow>
            <h2 className="mt-6 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight lg:text-5xl">
              {tr("Published, versus")}{" "}
              <span className="font-serif font-normal italic text-gold-gradient">{tr("quoted on a call.")}</span>
            </h2>
            <p className="mt-8 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {tr("CAROS lists its prices. Podium shares them on a sales call. Here is what each company says in public.")}
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {/* CAROS */}
            <Reveal className="flex flex-col rounded-2xl border border-gold/40 bg-gold/[0.06] p-7 lg:p-9">
              <h3 className="text-xl font-bold tracking-tight text-foreground">{tr("CAROS")}</h3>
              <ul className="mt-7 flex-1 space-y-5">
                {localize(CAROS_TIERS).map((tier) => (
                  <li key={tier.name} className="border-b border-gold/20 pb-5 last:border-b-0 last:pb-0">
                    <p className="text-sm font-semibold text-foreground">{tr(tier.name)}</p>
                    <p className="mt-1 text-2xl font-extrabold tracking-tight text-gold-gradient">{tr(tier.price)}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{tr(tier.implementation)}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-7 rounded-xl border border-gold/30 bg-background/60 p-4 text-sm leading-relaxed text-muted-foreground">
                {tr("One flat monthly fee for your configuration, plus implementation. Capabilities depend on agreed setup and supported integrations.")}
              </p>
              <p className="mt-4 text-xs text-muted-foreground">
                {tr("Source")}:{" "}
                <a href={localeHref("/pricing", locale)} className="underline decoration-muted-foreground/40 underline-offset-2 hover:text-foreground">
                  {tr("CAROS pricing")}
                </a>
              </p>
            </Reveal>

            {/* Podium */}
            <Reveal className="flex flex-col rounded-2xl border border-border bg-card p-7 lg:p-9" delay={80}>
              <h3 className="text-xl font-bold tracking-tight text-foreground">{tr("Podium")}</h3>
              <div className="mt-7 flex items-center gap-3 rounded-xl border border-dashed border-border bg-muted/40 px-5 py-4">
                <Minus className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <p className="text-base font-semibold text-foreground">{tr("Custom quote")}</p>
              </div>
              <p className="mt-6 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                {tr("Podium’s pricing page lists no prices and asks you to talk to its sales team. G2 lists three editions, Core, Pro and Signature, with pricing from the vendor. The AI Employee is an add-on to any plan.")}
              </p>
              <div className="mt-7 rounded-xl border border-border bg-muted/40 p-5">
                <h4 className="text-sm font-bold tracking-tight text-foreground">{tr("What reviewers say about price")}</h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tr("Price is the most common complaint in Podium’s G2 reviews, especially from small businesses. Capterra reviewers rate its value for money 3.9 out of 5.")}
                </p>
              </div>
              <SourceRow sources={PRICE_SOURCES} locale={locale} tr={tr} />
            </Reveal>
          </div>

          <Reveal>
            <p className="mt-8 text-sm text-muted-foreground">
              {tr("Prices checked in December 2026. Confirm current terms with each company before you buy.")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------ Who should pick which */}
      <section id="fit" className="scroll-mt-28 border-t border-border bg-muted/40">
        <div className="mx-auto w-full max-w-[1200px] px-6 py-24 lg:px-12 lg:py-32">
          <Reveal>
            <Eyebrow>{tr("Who should pick which")}</Eyebrow>
            <h2 className="mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.1] tracking-tight lg:text-5xl">
              {tr("Start with the work you need covered,")}{" "}
              <span className="font-serif font-normal italic text-gold-gradient">{tr("not the feature list.")}</span>
            </h2>
            <p className="mt-8 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {tr("Start with the work you need covered, not the feature list. These signals point one way or the other.")}
            </p>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
            <Reveal className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <Image
                src="/caros-vs-podium/owner.webp"
                alt={tr("A home-services business owner on a headset at her office desk at golden hour")}
                width={2048}
                height={1152}
                className="h-auto w-full object-cover"
              />
            </Reveal>

            <div className="grid gap-8">
              <Reveal className="rounded-2xl border border-border bg-card p-7 lg:p-8">
                <h3 className="text-lg font-bold tracking-tight text-foreground">{tr("Pick Podium if")}</h3>
                <ul className="mt-6 space-y-5">
                  {localize(PICK_PODIUM).map((point) => (
                    <li key={point.title} className="flex gap-3.5">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground/5">
                        <Check className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{tr(point.title)}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{tr(point.body)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="rounded-2xl border border-gold/40 bg-gold/[0.06] p-7 lg:p-8" delay={80}>
                <h3 className="text-lg font-bold tracking-tight text-foreground">{tr("Pick CAROS if")}</h3>
                <ul className="mt-6 space-y-5">
                  {localize(PICK_CAROS).map((point) => (
                    <li key={point.title} className="flex gap-3.5">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/20">
                        <Check className="h-3.5 w-3.5 text-gold" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{tr(point.title)}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{tr(point.body)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="flex flex-wrap items-center gap-4" delay={120}>
                <AuditButton label={tr("Book a CAROS demo")} href={DEMO_URL} external />
                <a href={COMPANY_PHONE_HREF} className="text-sm font-semibold text-muted-foreground underline underline-offset-2 hover:text-foreground">
                  {tr("Or call")} {COMPANY_PHONE}
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- FAQ */}
      <section id="faq" className="scroll-mt-28 border-t border-border bg-background">
        <div className="mx-auto w-full max-w-[900px] px-6 py-24 lg:px-12 lg:py-32">
          <Reveal>
            <Eyebrow>{tr("FAQ")}</Eyebrow>
            <h2 className="mt-6 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight lg:text-5xl">
              {tr("Questions buyers ask")}{" "}
              <span className="font-serif font-normal italic text-gold-gradient">{tr("when comparing.")}</span>
            </h2>
          </Reveal>
          <Reveal>
            <FaqAccordion faqs={FAQS} />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------- See CAROS / Talk to sales */}
      <section id="demo" className="scroll-mt-28 border-t border-ink-border bg-ink text-ink-foreground">
        <div className="mx-auto w-full max-w-[1200px] px-6 py-24 lg:px-12 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
            <Reveal>
              <Eyebrow tone="gold">{tr("Request a demo")}</Eyebrow>
              <h2 className="mt-6 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight lg:text-5xl">
                {tr("See CAROS with")}{" "}
                <span className="font-serif font-normal italic text-gold-gradient">{tr("your business in mind.")}</span>
              </h2>
              <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-ink-muted">
                {tr("Comparing with Podium? Tell us what you use today. We’ll show you what CAROS would cover, what it would connect to, and what it would cost.")}
              </p>

              <div className="mt-10 overflow-hidden rounded-3xl border border-ink-border">
                <Image
                  src="/caros-vs-podium/team.webp"
                  alt={tr("Two front desk coworkers at a service business, one on a call and one taking notes")}
                  width={1632}
                  height={2048}
                  className="h-auto w-full object-cover"
                />
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-muted">
                <a href={COMPANY_PHONE_HREF} className="font-semibold text-ink-foreground underline underline-offset-2">
                  {COMPANY_PHONE}
                </a>
                <a
                  href={AUDIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-ink-foreground"
                >
                  {tr("Or run your free revenue audit first")}
                </a>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <DemoRequestForm locale={locale} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ Sources */}
      <section className="border-t border-border bg-background">
        <div className="mx-auto w-full max-w-[1200px] px-6 py-20 lg:px-12 lg:py-24">
          <Reveal>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">{tr("Sources")}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {tr("Checked in December 2026. Features and prices change, so confirm anything important with each company.")}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SOURCE_GROUPS.map((group, i) => (
              <Reveal key={group.name} delay={i * 60}>
                <h3 className="eyebrow text-muted-foreground">{tr(group.name)}</h3>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={`${group.name}-${link.label}`}>
                      <a
                        href={link.href.startsWith("http") ? link.href : localeHref(link.href, locale)}
                        {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="text-sm text-foreground underline decoration-muted-foreground/40 underline-offset-2 transition-colors hover:text-gold"
                      >
                        {tr(link.label)}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 rounded-2xl border border-border bg-muted/40 p-6 lg:p-8">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                {tr("Podium is a trademark of Podium Corp., Inc. and is named here only for comparison.")}
                <span aria-hidden="true">·</span>
                <span>{COMPANY_ADDRESS}</span>
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <AuditButton label={tr("Book a CAROS demo")} href={DEMO_URL} external />
                <AuditButton label={tr("Get your free revenue audit")} href={AUDIT_URL} variant="outline-light" external />
              </div>
              <p className="mt-6 text-xs text-muted-foreground">
                {tr("Prefer to compare on a call?")}{" "}
                <Link href="/compare" className="underline underline-offset-2 hover:text-foreground">
                  {tr("See how CAROS compares to other platforms")}
                </Link>
                <ArrowRight className="ml-1 inline h-3 w-3" aria-hidden="true" />
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export async function generateMetadata(...args: Parameters<typeof pageMetadata>): Promise<Metadata> {
  return withRequestSocialPreview(await pageMetadata(...args))
}
