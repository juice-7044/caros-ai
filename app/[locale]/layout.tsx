import { withRequestSocialPreview } from "@/lib/social-preview"
import {NextIntlClientProvider} from "next-intl"
import type {Metadata} from "next"
import {positioningSocialMetadata} from "@/lib/positioning-metadata"
import {getMessages, getTranslations} from "next-intl/server"
import {headers} from "next/headers"
import {notFound} from "next/navigation"
import {routing} from "@/i18n/routing"
import {RouteChrome} from "@/components/caros/route-chrome"
import {PreviewSafety} from "@/components/caros/preview-safety"
import {pricingReviewMode} from "@/lib/pricing-review"

const RTL_LOCALES = new Set(["ar"])

async function pageMetadata(
  {params}: {params: Promise<{locale: string}>},
): Promise<Metadata> {
  const {locale} = await params
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) return {}
  const t = await getTranslations({locale, namespace: "Metadata"})
  const description = t("description")
  const requested = (await headers()).get("x-caros-pathname") ?? `/${locale}`
  const rest = requested.replace(/^\/(?:en|es)(?=\/|$)/, "").replace(/\/$/, "")
  return {
    description,
    alternates: {
      canonical: `/${locale}${rest}`,
      languages: { en: `/en${rest}`, es: `/es${rest}`, "x-default": `/en${rest}` },
    },
    ...(locale === "es" ? {
      title: { absolute: "CAROS — Un panel. Un sistema operativo de ingresos unificado.", template: "%s | CAROS" },
      keywords: ["gestión de relaciones", "operaciones de ingresos", "captación de clientes", "seguimiento de consultas", "automatización de procesos", "atribución de marketing", "gestión de organizaciones", "inteligencia de ingresos"],
    } : {}),
    ...positioningSocialMetadata(description, locale),
  }
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{locale: string}>
}>) {
  const {locale} = await params
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound()
  }

  const messages = await getMessages({locale})

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div dir={RTL_LOCALES.has(locale) ? "rtl" : "ltr"} lang={locale} data-locale={locale}>
        {pricingReviewMode(process.env) && <PreviewSafety locale={locale} />}
        <RouteChrome reviewOnly={pricingReviewMode(process.env)}>{children}</RouteChrome>
      </div>
    </NextIntlClientProvider>
  )
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}))
}

export async function generateMetadata(...args: Parameters<typeof pageMetadata>): Promise<Metadata> {
  return withRequestSocialPreview(await pageMetadata(...args))
}
