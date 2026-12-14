"use client"

import { useState } from "react"
import { useSpanish } from "@/lib/use-spanish"
import type { SpanishCatalog } from "@/lib/spanish"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

// The buyer questions on a comparison page, as an accordion that matches the site's FAQ page.
// The catalogue is passed in, so each competitor page translates through its own.
export function FaqAccordion({ faqs, catalog }: { faqs: { q: string; a: string }[]; catalog: SpanishCatalog }) {
  const { tr, localize } = useSpanish(catalog)
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="mt-12 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
      {localize(faqs).map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-trigger-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left transition-colors hover:bg-muted/40 sm:px-7 sm:py-6"
              >
                <span className="text-balance text-base font-semibold text-foreground sm:text-lg">{tr(item.q)}</span>
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                    isOpen ? "rotate-45 border-gold bg-gold/15 text-gold" : "border-border text-muted-foreground",
                  )}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-trigger-${i}`}
              hidden={!isOpen}
              className="px-5 pb-6 sm:px-7 sm:pb-7"
            >
              <p className="max-w-3xl text-pretty leading-relaxed text-muted-foreground">{tr(item.a)}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
