# Team member links

The CAROS dashboard (Sales → Team links) gives each sales team member and manager a short link:
`https://getcaros.com/en/go/<code>` for the Revenue audit, `.../en/go/<code>/<page-key>` for another form page and
`.../en/go/<code>?to=<path>` for a pasted getcaros.com page. This site's short-link page redirects to that page with the
16-hex `team` code and matching UTMs; the form helpers then read `team` and add it to the CAROS form submission as
`_caros_member` (reserved metadata). The value never appears as a visitor field and no cookie or storage is written.

- `lib/caros-leads.ts`: lead-magnet, affiliate, nonprofit and the general website form.
- `lib/revenue-audit-form.ts`: the Revenue Audit form.
- `app/[locale]/go/[code]/[[...page]]/page.tsx` and `lib/team-short.ts`: the public short-link redirect. It reads no
  account data and only redirects to getcaros.com paths.
- The site's existing UTM forwarder keeps the query on its own links. A destination that leaves CAROS for a non-CAROS
  form or booking page is not attributable.

Tests: `tests/caros-team-links.test.mjs` and `tests/caros-team-short-links.test.mjs`, alongside `tests/caros-leads.test.mjs`
and `tests/native-audit.test.mjs`.
