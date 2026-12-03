# SEO round two: owner-directed metadata release

## Approved scope

Source: `pasted_content_2026-12-03_08-20-27-172_a6d9f6.txt`, supplied by Ann with explicit instruction: **make changes and publish**. Original values/statuses are preserved in `docs/seo-round2-request.json`.

The source has **76 unique URL rows**:
- **72 active pages**, with **60 exact title replacements** and **61 exact description replacements**.
- **4 ON HOLD pages**, unchanged: Spanish homepage and Spanish HVAC, plumbing and real-estate free-guide pages.
- `(keep current)` fields retain actual live metadata, not potentially stale `current_*` spreadsheet snapshots.
- DRAFT/native-review labels are preserved as provenance. Ann explicitly directed publication; do not imply a native Spanish reviewer approved the copy.

No text is rewritten to satisfy the spreadsheet's reported length columns. Full approved titles are absolute, including the two comparison titles deliberately lacking `| CAROS`. Prior first-round titles/descriptions remain protected.

## Duplication check

Before implementation, current main was `3854c92642fd48735a5576bb1d8e8b967f5be9fd` (round-one release). Open GitHub PRs were checked: only unrelated, explicitly DO NOT MERGE Insights PR68. Existing Multica marketing SEO handoff CAROS-175 was consulted; second-round request is CAROS-177.

Live metadata baseline covers **98 unique URLs**: sitemap plus all requested pages, counterparts and prior first-round targets. All **121 proposed field replacements** were still needed; zero already matched. Nothing already-completed is being redone. Evidence is `seo-round2-baseline.json` in the active profile's scratch workspace.

## Verified before publication

- Independent parent rerun: **113 unit tests passed, 0 failed**; standalone TypeScript, locale validation and production build passed.
- Full **98-URL** local-vs-live baseline audit passed, including exact requested fields, every keep-current/held field, all prior first-round approvals, metadata/images/canonicals/hreflang/robots, H1, forms and JSON-LD preservation.
- All **11 modified page component bodies** compared byte-identical with the base revision; only metadata generation/imports changed.
- No already-complete fields were reimplemented.

## Correctness gates

- Compare all98 URLs locally and after publication using `scripts/verify-seo-round2.py`.
- Exact selected titles/descriptions; unselected fields/held pages/other pages unchanged.
- Preserve canonical/hreflang/robots/share images, H1 content, native form fields and JSON-LD.
- Full unit suite, TypeScript, locale schemas and production build.
- Compare page component source bodies to base to prove metadata-only changes.
- Publish only via exact-head passing hosted checks and verify production revision/READY plus actual public URLs.

No redesign, body translation, noindex change, form submission, pricing change, integration change, or live lead creation is authorized or performed as part of this metadata-only release. The three untranslated Spanish free-guide bodies remain a separate held work item.
