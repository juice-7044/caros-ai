# Team member links

The CAROS dashboard (Sales → Team links) gives each sales team member and manager a getcaros.com link with their own
16-hex `team` code and matching UTMs. This site's form helpers read that `team` query on the page and add it to the CAROS
form submission as `_caros_member` (reserved metadata). The value never appears as a visitor field and no cookie or
storage is written.

- `lib/caros-leads.ts`: lead-magnet, affiliate, nonprofit and the general website form.
- `lib/revenue-audit-form.ts`: the Revenue Audit form.
- The site's existing UTM forwarder keeps the query on its own links. A destination that leaves CAROS for a non-CAROS
  form or booking page is not attributable.

Tests: `tests/caros-team-links.test.mjs`, alongside `tests/caros-leads.test.mjs` and `tests/native-audit.test.mjs`.
