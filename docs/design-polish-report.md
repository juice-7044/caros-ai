# CAROS 17-point design polish — review only

Base: `1c991bc` (includes the Revenue Audit booking-calendar release). Production is not changed by this branch. Source inventory: `docs/audit/polish-source-inventory.json`. Live baseline: 66 cases / 22 route-locale combinations × 320, 768, 1440; candidate counts are not unique bug counts.

## 01 — Alignment
- Removed the competing inset on the homepage product-value paragraph; the gold accent becomes a top rule and text aligns with the growth paragraph and heading. No copy or element order changed.
- Existing shared homepage containers and pricing calculator gutter resets were already present and retained. Intentional grid columns, form/card padding, protected italic-glyph margins and desktop price/art composition are not indiscriminately flattened.
- Rendered evidence: `docs/audit/polish-steps/01/` at all three widths in both locales. File references are resolved in the final line-reference appendix.

## Limits and preserved decisions
- Native Spanish review and untranslated Spanish guide bodies remain prior outstanding work; this polish does not change their copy meaning or release held SEO work.
- FPS depends on the rendering device. Animation duration is not frame rate; only measured cadence can support an FPS claim.
- Semantic danger/success colors must remain distinguishable from the single-hue neutral palette.
