import { useTranslations } from "next-intl"
import { HiringNarrative } from "./hiring-narrative"

/**
 * Entrance hero: growth headline, concise CAROS definition and the original ASCII globe + grid backdrop.
 * The traditional-hiring transition and calculator live in the story band directly below (see StoryBand).
 */
export function Hero() {
  return <HiringNarrative />
}

/** Traditional-hiring transition that opens the connected cost story; rendered directly under the hero. */
export function StoryTransition() {
  const h = useTranslations("Home.hero")
  return (
    <div data-story="demands" className="max-w-3xl border-t border-border/70 pt-6">
      <p className="text-xl font-semibold leading-snug sm:text-2xl">{h("traditional")}</p>
      <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-muted-foreground">{h("traditionalBody")}</p>
    </div>
  )
}
