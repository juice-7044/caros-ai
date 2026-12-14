import type { MetadataRoute } from "next"
import { INDUSTRY_SLUGS } from "@/lib/industries"
import { LEAD_MAGNETS } from "@/lib/lead-magnets"

const SITE_URL = "https://getcaros.com"

type SitemapRoute = {
  path: string
  priority: number
  changeFrequency: "yearly" | "monthly" | "weekly"
  /** Locales this page really ships in. Defaults to both; a page with no Spanish edition lists `["en"]` only. */
  locales?: readonly ("en" | "es")[]
}

export default function sitemap(): MetadataRoute.Sitemap {
  const industryRoutes = [
    { path: "/industries/startups", priority: 0.8, changeFrequency: "monthly" as const },
    ...INDUSTRY_SLUGS.map((slug) => ({
      path: `/industries/${slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    { path: "/industries/law-firms", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/industries/car-dealerships", priority: 0.8, changeFrequency: "monthly" as const },
  ]

  const routes: SitemapRoute[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/how-it-works", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/whats-included", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/marketing-roi", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/industries", priority: 0.7, changeFrequency: "monthly" as const },
    ...industryRoutes,
    { path: "/why-caros", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/compare", priority: 0.7, changeFrequency: "monthly" as const },
    // English only for now: the Spanish catalogue for this page is not written yet, so listing an /es address would
    // advertise a translation that does not exist.
    { path: "/caros-vs-podium", priority: 0.7, changeFrequency: "monthly" as const, locales: ["en"] },
    { path: "/faq", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/resources", priority: 0.6, changeFrequency: "monthly" as const },
    ...LEAD_MAGNETS.map((m) => ({ path: `/free/${m.slug}`, priority: 0.7, changeFrequency: "monthly" as const })),
    { path: "/affiliates", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/pricing", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/diagnostic", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/revenue-audit", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  ]

  const lastModified = new Date()

  return routes.flatMap((route) => {
    const locales = route.locales ?? (["en", "es"] as const)
    const path = route.path === "/" ? "" : route.path
    const alternates =
      locales.length > 1
        ? { en: `${SITE_URL}/en${path}`, es: `${SITE_URL}/es${path}` }
        : { en: `${SITE_URL}/en${path}`, "x-default": `${SITE_URL}/en${path}` }
    return locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages: alternates },
    }))
  })
}
