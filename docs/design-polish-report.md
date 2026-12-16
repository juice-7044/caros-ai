# CAROS 17-point design polish — review only

Base: `1c991bc` (includes the Revenue Audit booking-calendar release). Production is not changed by this branch. Source inventory: `docs/audit/polish-source-inventory.json`. Live baseline: 66 cases / 22 route-locale combinations × 320, 768, 1440; candidate counts are not unique bug counts.

## 01 — Alignment
- Removed the competing inset on the homepage product-value paragraph; the gold accent becomes a top rule and text aligns with the growth paragraph and heading. No copy or element order changed.
- Existing shared homepage containers and pricing calculator gutter resets were already present and retained. Intentional grid columns, form/card padding, protected italic-glyph margins and desktop price/art composition are not indiscriminately flattened.
- Rendered evidence: `docs/audit/polish-steps/01/` at all three widths in both locales. File references are resolved in the final line-reference appendix.

## 02 — Metadata and preview image
- Added shared social metadata completion to all 25 localized generators; repaired missing industry images and guide social URLs without rewriting approved SEO copy.
- Actual branded PNG is 1200×630, Twitter is summary_large_image; removed v0.app generator boilerplate.
- Independent check: 9 rendered cases at 320/768/1440 plus 8 metadata tests passed. Full route check follows final integration.
- **Conflict retained:** two held Spanish guides duplicate EN titles and one description; changing held copy requires a separate decision, so uniqueness is not falsely claimed site-wide.

## 03 — Motion cadence and reduced motion
- Added measured RAF budgets to the orb, pricing scene and Why CAROS loop: sustained sub-24fps samples settle to static rather than pretending a duration is an FPS guarantee. Orb density adapts without replacing its identity.
- Added centralized timing tokens and a complete reduced-motion rule, including static reveal content. Cadence/idle-reset unit tests and320/768/1440 snapshots verify behavior.
- **Limit:** production-build headless/software rendering was slow. The new static fallback handles it; compositor FPS on every real customer device cannot be guaranteed. Development measurements are not used as production proof.

## 04 — Single-hue neutrals
- Created one OKLCH neutral family at the gold-family hue. Core surfaces, borders, text and gray/slate/zinc/stone Tailwind aliases resolve to it; studio neutral controls use the same family.
- Kept semantic success/danger and real imagery/3D lighting distinct. Ad hoc literal extraction is handled separately in10, not a destructive recoloring of product evidence.
-320/768/1440 homepage and pricing renders verified.

## 05 — Single-line action labels
- Added nowrap and tokenized responsive action sizing/padding; compact audit-form gutters give the existing translated submit label room. Footer controls may flow as a group rather than splitting cookie-button words. Capability grid adapts to its label width.
-15 rendered cases across320/768/1440 (home both locales, Spanish roofing/audit, pricing) had zero action-scroll overflow. No words were shortened or rewritten.
- Long-form disclosure/FAQ questions and reading cards are not made illegibly tiny merely because their whole reading area is clickable; this is an intentional accessibility exception to a literal every-button interpretation.

## 06 — Eased gradients
- Replaced hero surface and metallic gold fades with OKLab interpolation plus eased intermediate stops using shared tokens. Tailwind4 already interpolates its gradients in OKLab; no duplicate rewrite was needed there.
- Preserved deliberate repeating grid/stripe textures: those are lines, not accidental hard-stop fades. Three viewport renders checked for composition/banding.

## 07 — Slashed zeros
- Applied slashed-zero/tabular numerals and the loaded JetBrains Mono family to code, identifier and mono UI. Replaced the studio's unloaded Geist font variable.
- Computed font-feature/variant evidence captured at320/768/1440. No access-code or form value changed.

## 08 — Grouped fades
- Mobile menu parent owns opacity; child items only move/change color. Nested reveals no longer multiply opacity.
- Closed menu is inert; top navigation stays above its overlay. Idle widget launcher is temporarily hidden while the menu is open, eliminating the confirmed CTA obstruction without interrupting active calls.
- Three-width screenshots plus explicit320/768 center-hit/open-close checks in both locales; nav destinations/copy untouched.

## 09 — Navigation highlights
- Desktop active/hover underline now extends past both label edges via a token and scales from center. It no longer animates width from the left, so the indicator does not jump sideways between items.
- Existing industry dropdown rows already highlight the full padded row. Desktop1440 verified; mobile/tablet navigation retains its layout.

## 10 — Design-system tokens
- Converted every pricing-studio color literal to shared tokens/OKLab mixes; added champagne/deep-gold source tokens and tokenized the ring. Shared polish behavior uses tokens for action/indicator sizing.
- Added regression tests rejecting hex colors in polish/pricing styles and px font sizes in the new polish layer.
- **Not fully done:** the legacy chat widget module still has 79 component-scoped colour literals, and older pricing/body styles retain px type/spacing. Wholesale conversion would mechanically rename values without improving the system, with high regression risk in calls/chat; this needs a dedicated chat token pass.

## 11 — Focus rings
- Removed every `outline-none`/`outline:none` from CAROS and shared UI components, and replaced one navigation-menu focus suppression with a visible ring.
- Added a tokenized `:focus-visible` ring and offset to links, buttons, form controls, summaries, ARIA controls and custom tabbable cards/items; dark sections use the champagne ring.
- Keyboard test: 162 Tab focus stops across home, Spanish revenue audit and pricing at320/768/1440. Zero hidden or ringless focus stops.

## 12 — Horizontal overflow
- Root and main now use `overflow-x: clip` instead of a scroll-container `hidden` main, so accidental overflow cannot create sideways scrolling and sticky pricing UI keeps working. Text uses safe word breaking; media, code and tables are bounded with local code scroll.
- Unclipped-element audit: 33 cases (11 route/locale combinations including compare tables, legal, FAQ, forms and pricing) at320/768/1440. Zero visible content beyond either viewport edge.
- Kept intentional negative offsets on clipped decorative layers (hero orb/grid, pricing art and protected italic glyphs) and the desktop-only industries dropdown width; the audit proves they do not escape the viewport. Removing them would change composition without fixing an overflow.

## 13 — Small-text weight
- Measured every visible text node on12 route/locale combinations at320/768/1440. Before: 642 occurrences under16px rendered at weight400; no text anywhere used weight below400.
- Small Tailwind and pricing-studio text now defaults to a tokenized500 weight in the base layer, so explicit semibold/bold utilities still win. Button text overcomes the preflight font reset.
- After:0 of36 cases contain text below400 or below500 at sizes under16px. Heading/body hierarchy at16px+ is unchanged.

## 14 — Urgency without colour alone
- No commerce urgency (past due, low stock, card declined) exists on this marketing site, so no new urgency copy was invented. The actual red/danger states were made colour-independent:
  - Revenue Audit, lead-magnet, nonprofit and affiliate form errors: alert icon, bold weight and stronger border, alongside their existing explicit words.
  - Chat/voice errors: warning glyph, semibold text and stronger border.
  - Law-firm leak bullets: red dots replaced by bold X icons. The unused homepage pivot component got the same treatment (not currently rendered).
  - Diagnostic high-leak result: warning icon and extra weight in addition to the existing result sentence.
- Verified in a greyscale rendering at320/768/1440. No error was triggered by real submission.

## 15 — Viewport height
- Replaced every native viewport-height unit: route shell and thank-you page now use `min-h-svh`; Why CAROS stage uses `86svh`; shared toast and drawer limits use dynamic `dvh`. The homepage hero already used `min(100svh, 56rem)` and was kept.
- Source search finds no `vh`, `h-screen`, `min-h-screen` or `max-h-screen` left in app/component code. Rendered at320/768/1440.

## 16 — Tinted shadows
- Tailwind's default shadow scale (`shadow-2xs` … `shadow-2xl`) is redefined in `app/polish-tokens.css` with identical geometry and alpha, but coloured from the CAROS neutral hue (oklch hue 85) instead of pure black.
- Coloured surfaces get their own tint tokens: gold hotspot dots use `shadow-shadow-gold`; the teal dealership dashboard card uses `shadow-shadow-teal`; the dark voice/chat widget shadows mix from its own #10110f surface; the consent banner uses `--shadow-neutral`.
- Existing gold glows (pricing featured card, Why CAROS hub/popover) were already gold-tinted and were kept.
- Audit: 15 route/width cases (home, pricing, dealerships, Spanish audit, Why CAROS at320/768/1440) — zero visible pure-black/grey shadows.

## 17 — Hanging punctuation
- Paragraph-level text now opts into native `hanging-punctuation: first allow-end` (Safari). Browsers without support get a tokenized `--hang-quote-indent: -.42em` on `.hang-quote` blocks.
- Applied to every block that begins with an opening quote: About origin paragraph (EN/ES), homepage pillar questions, and the diagnostic “I think Google is working” finding. Legal pages’ quoted defined terms are mid-sentence and needed no change.
- Measured in Chromium at320/768/1440: 9 quote blocks — every opening quote sits left of the column edge and the first letter aligns with the column (±1.5px).

## Limits and preserved decisions
- Native Spanish review and untranslated Spanish guide bodies remain prior outstanding work; this polish does not change their copy meaning or release held SEO work.
- FPS depends on the rendering device. Animation duration is not frame rate; only measured cadence can support an FPS claim.
- Semantic danger/success colors must remain distinguishable from the single-hue neutral palette.
