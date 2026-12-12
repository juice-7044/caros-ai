import { withRequestSocialPreview } from "@/lib/social-preview"
import { withApprovedSeo } from "@/lib/approved-seo"

import { useSpanish } from "@/lib/use-spanish"
import { localeHref } from "@/lib/spanish"
import catalog from "@/messages/full/product-pages.es.json"
import type { Metadata } from "next"
import { positioningSocialMetadata } from "@/lib/positioning-metadata"
import { useTranslations } from "next-intl"
import { getTranslations } from "next-intl/server"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageHero, Eyebrow } from "@/components/caros/ui-bits"
import { IndustriesGrid } from "@/components/caros/industries-grid"
import { Reveal } from "@/components/caros/reveal"
import { CtaBand } from "@/components/caros/cta-band"

async function pageMetadata(
  { params }: { params: Promise<{ locale: string }> },
): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "pages.industries" })
  const description = t("metaDescription")
  return withApprovedSeo(`/${locale}/industries`, { title: t("eyebrow"), description, ...positioningSocialMetadata(description, locale, `${t("eyebrow")} | CAROS`) })
}

export default function IndustriesPage() {
  const { tr, locale } = useSpanish(catalog)

  const t = useTranslations("pages.industries")
  const fits = t.raw("fitCards") as { title: string; body: string }[]

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        serifTitle={t("serifTitle")}
        subtitle={t("subtitle")}
      />

      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <Reveal>
            <Eyebrow>{t("who")}</Eyebrow>
            <h2 className="mt-6 max-w-3xl text-balance text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.02] tracking-tight">
              {t("whoTitle")}
            </h2>
          </Reveal>
          <div className="mt-16">
            <IndustriesGrid variant="light" />
          </div>
          <Reveal className="mt-10">
            <p className="font-serif text-xl italic text-muted-foreground">
              {t("otherFit")}
            </p>
          </Reveal>

          <Reveal className="mt-12">
            <Link
              href={localeHref("/industries/law-firms", locale)}
              className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-8 transition-colors hover:border-gold sm:flex-row sm:items-center sm:justify-between lg:p-10"
            >
              <div>
                <span className="eyebrow text-gold">{tr("Dedicated Solution")}</span>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight">
                  {tr("CAROS for Law Firms & Estate Planning")}
                </h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
                  {tr("A tailored approach for estate-planning and trusts-and-estates practices — from prospective-client intake through engagement and long-term relationships.")}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 whitespace-nowrap font-semibold text-gold">
                {tr("Explore")}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>

          <Reveal className="mt-6">
            <Link
              href={localeHref("/industries/religious-institutions", locale)}
              className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-8 transition-colors hover:border-gold sm:flex-row sm:items-center sm:justify-between lg:p-10"
            >
              <div>
                <span className="eyebrow text-gold">{tr("Dedicated Solution")}</span>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight">{tr("CAROS for Religious Institutions")}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
                  {tr("Built for churches, parishes, synagogues, mosques, temples, and ministries — from visitor welcome and follow-up to events, volunteers, and community engagement.")}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 whitespace-nowrap font-semibold text-gold">
                {tr("Explore")}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>

          <Reveal className="mt-6">
            <Link
              href={localeHref("/industries/creators-influencers", locale)}
              className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-8 transition-colors hover:border-gold sm:flex-row sm:items-center sm:justify-between lg:p-10"
            >
              <div>
                <span className="eyebrow text-gold">{tr("Dedicated Solution")}</span>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight">{tr("CAROS for Creators & Influencers")}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
                  {tr("Built for creators, influencers, podcasters, and personal brands — from audience capture and funnels to partnerships, courses, memberships, and revenue insights.")}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 whitespace-nowrap font-semibold text-gold">
                {tr("Explore")}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>

          <Reveal className="mt-6">
            <Link
              href={localeHref("/industries/nonprofits", locale)}
              className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-8 transition-colors hover:border-gold sm:flex-row sm:items-center sm:justify-between lg:p-10"
            >
              <div>
                <span className="eyebrow text-gold">{tr("Dedicated Solution")}</span>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight">{tr("CAROS for Nonprofits")}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
                  {tr("Built for nonprofits, charities, and community organizations — supporters, volunteers, fundraising workflows, programs, and outreach coordinated in one place.")}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 whitespace-nowrap font-semibold text-gold">
                {tr("Explore")}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-muted/40 py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <Reveal>
            <Eyebrow>{t("fits")}</Eyebrow>
            <h2 className="mt-6 max-w-3xl text-balance text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.02] tracking-tight">
              {t("fitsTitle")}
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {fits.map((f, i) => (
              <Reveal key={f.title} delay={i * 80} className="rounded-2xl border border-border bg-card p-8">
                <span className="eyebrow text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-xl font-extrabold tracking-tight">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{f.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand headline={t("cta")} />
    </>
  )
}

export async function generateMetadata(...args: Parameters<typeof pageMetadata>): Promise<Metadata> {
  return withRequestSocialPreview(await pageMetadata(...args))
}
