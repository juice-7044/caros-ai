# Owner-approved SEO metadata release

## Source and scope

Ann supplied the CSV text directly in chat after the iCloud attachment could not be read. The chat renderer wrapped the URL plus CSV comma and first title word in `@url` markup. These are CSV fields, not literal page slugs containing commas. All eight intended page URLs returned HTTP200 in the saved production baseline.

`lib/approved-seo.json` preserves the exact approved titles and descriptions, keyed by the explicit locale/path. Seven English pages have approved title and description; `/es/free/roofing-storm-surge` has an approved title only. The pending-description instruction is deliberately absent from public copy. No new Spanish translation was invented or substituted.

## Implementation

The shared metadata helper is applied after each page's existing localization logic. Titles use Next `title.absolute` so the parent `| CAROS` template cannot duplicate the supplied suffix. Existing Open Graph and explicitly page-defined Twitter metadata are updated consistently; pages without their own Twitter override retain inherited Twitter cards/images. Canonicals, hreflang, robots, share images, and eight unlisted language counterparts were verified unchanged.

Only metadata generation is changed. Source comparison confirms all six page component bodies remain byte-identical to production baseline `9afdcbad3a61de16d7bf6f573d2b91af7d023c5e`. No form, consent, pricing-data, calculator, navigation or widget implementation changes.

## Verification

- Regression test initially failed before the helper existed; full suite now111 passed,0 failed.
- Standalone TypeScript, locale validation and production build passed.
- `scripts/verify-approved-seo.py` crawled16 URLs:8 targets and8 language counterparts. All target titles match exactly, seven descriptions match exactly, the pending Spanish description is retained, and counterpart metadata/SEO structural fields are unchanged.
- Baseline/local evidence: profile scratch `seo-approved-baseline.json`, `seo-approved-local.json`, `seo-approved-tests.txt`, `seo-approved-build.txt`.
- Publication is explicitly authorized by Ann's request to make the approved title changes and publish. Repeat the same16-URL audit on the live production domain and record the exact release SHA/deployment in the task handoff.

This release does not claim the full SEO audit is resolved or that search engines have recrawled the pages. Native Spanish description approval remains a separate follow-up.
