import { withRequestSocialPreview } from "@/lib/social-preview"
import catalog from "@/messages/full/forms-legal.es.json"
import { getLocale } from "next-intl/server"
import { spanishTranslator, translateSpanishData } from "@/lib/spanish"
import type { Metadata } from "next"
import { AuditBooking } from "@/components/caros/audit-booking"

// A step in the Revenue Audit journey, not a page to find in search.
async function pageMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  return {
    ...translateSpanishData({ title: "Book Your Revenue Audit Review" }, locale, catalog),
    robots: { index: false, follow: false },
  }
}

export default async function RevenueAuditBookPage() {
  const locale = await getLocale()
  const tr = spanishTranslator(locale, catalog)
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-[1100px] px-4 pb-24 pt-32 sm:px-6 lg:pt-40">
        <h1 className="mb-6 text-balance text-center text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight tracking-tight">{tr("Book Your Revenue Audit Review")}</h1>
        <AuditBooking />
      </div>
    </section>
  )
}

export async function generateMetadata(...args: Parameters<typeof pageMetadata>): Promise<Metadata> {
  return withRequestSocialPreview(await pageMetadata(...args))
}
