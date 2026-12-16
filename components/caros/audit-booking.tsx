"use client"

import catalog from "@/messages/full/forms-legal.es.json"
import { useSpanish } from "@/lib/use-spanish"
import { useEffect, useRef, useState } from "react"
import { AFTER_BOOKING_URL, BOOKING_CAL_LINK, auditBookingUrlFor, bookingEmbedConfig } from "@/lib/site"

const EMBED_SCRIPT = "https://app.cal.com/embed/embed.js"
const CAL_ORIGIN = "https://app.cal.com"
const NAMESPACE = "revenue-audit"
const LOAD_TIMEOUT_MS = 15000

type CalApi = ((...args: unknown[]) => void) & { q?: unknown[]; ns?: Record<string, CalApi>; loaded?: boolean }
type CalWindow = Window & { Cal?: CalApi; __carosBookingPrefill?: { name: string; email: string } }

// Cal.com's official inline loader snippet, typed. It queues calls until embed.js arrives. `onScript` hands over the
// script element the first time, so a blocked or failed load can be noticed.
function calLoader(onScript: (script: HTMLScriptElement) => void): CalApi {
  const w = window as CalWindow
  const push = (api: CalApi, args: unknown) => { api.q!.push(args) }
  w.Cal = w.Cal || (function () {
    const cal = w.Cal!
    const args = arguments
    if (!cal.loaded) {
      cal.ns = {}
      cal.q = cal.q || []
      const script = document.createElement("script")
      script.src = EMBED_SCRIPT
      onScript(script)
      document.head.appendChild(script)
      cal.loaded = true
    }
    if (args[0] === "init") {
      const api = function () { push(api, arguments) } as CalApi
      const namespace = args[1]
      api.q = api.q || []
      if (typeof namespace === "string") {
        cal.ns![namespace] = cal.ns![namespace] || api
        push(cal.ns![namespace], args)
        push(cal, ["initNamespace", namespace])
      } else push(cal, args)
      return
    }
    push(cal, args)
  } as CalApi)
  return w.Cal
}

export function AuditBooking() {
  const { tr } = useSpanish(catalog)
  const calendar = useRef<HTMLDivElement>(null)
  const [booked, setBooked] = useState(false)
  // Set when the embed cannot load: the plain cal.com page, same prefill and attribution.
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null)

  useEffect(() => {
    const element = calendar.current
    if (!element) return
    const w = window as CalWindow
    const search = window.location.search
    const query = new URLSearchParams(search)
    const person = w.__carosBookingPrefill ?? { name: query.get("name") ?? "", email: query.get("email") ?? "" }
    let timer: number | undefined
    let redirected = false
    const failed = () => setFallbackUrl(auditBookingUrlFor(person, search))
    const succeeded = () => {
      if (redirected) return
      redirected = true
      setBooked(true)
      window.location.assign(AFTER_BOOKING_URL)
    }
    const Cal = calLoader((script) => {
      // Forget a failed loader so the next visit to this page tries again.
      const giveUp = () => { window.clearTimeout(timer); script.remove(); delete w.Cal; failed() }
      script.onerror = giveUp
      script.onload = () => window.clearTimeout(timer)
      timer = window.setTimeout(giveUp, LOAD_TIMEOUT_MS)
    })
    Cal("init", NAMESPACE, { origin: CAL_ORIGIN })
    const api = Cal.ns![NAMESPACE]
    if (!element.dataset.calMounted) {
      element.dataset.calMounted = "true"
      api("inline", { elementOrSelector: element, calLink: BOOKING_CAL_LINK, config: bookingEmbedConfig(person, search) })
    }
    api("on", { action: "bookingSuccessfulV2", callback: succeeded })
    api("on", { action: "linkFailed", callback: failed })
    return () => {
      api("off", { action: "bookingSuccessfulV2", callback: succeeded })
      api("off", { action: "linkFailed", callback: failed })
    }
  }, [])

  return (
    <div>
      <div role="status" className="text-center">
        <p className="text-pretty text-lg text-ink-foreground">{booked ? tr("You're booked. Taking you to your free Revenue Audit…") : tr("Pick a time for your free Revenue Audit Review.")}</p>
        {/* preventDefault + assign: the layout's UTM forwarder rewrites link hrefs, and this destination is fixed. */}
        {booked && <a href={AFTER_BOOKING_URL} onClick={(event) => { event.preventDefault(); window.location.assign(AFTER_BOOKING_URL) }}
          className="mt-4 inline-block font-medium text-gold underline underline-offset-4">{tr("Open my free Revenue Audit")}</a>}
      </div>
      {fallbackUrl && <p role="alert" className="mt-8 text-center text-ink-muted">{tr("The calendar could not load here.")}{" "}
        <a href={fallbackUrl} className="font-medium text-gold underline underline-offset-4">{tr("Open the booking calendar")}</a>
      </p>}
      <div ref={calendar} data-audit-calendar hidden={!!fallbackUrl} className="mt-8 min-h-[640px] w-full" />
    </div>
  )
}
