import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { AFTER_BOOKING_URL, BOOKING_CAL_LINK, BOOKING_PREFILL_SCRUB_SCRIPT, BOOKING_URL, CHECKIN_URL, DISCOVERY_URL, KICKOFF_URL, auditBookPageHref, auditBookingUrlFor, bookingEmbedConfig, bookingUrlFor } from '../lib/site.ts'

const source = path => readFileSync(new URL(path, import.meta.url), 'utf8')

test('booking goes to the CAROS Cal.com, never the GHL widget', () => {
  assert.equal(BOOKING_URL, 'https://cal.com/caros-xpisne/revenue-audit')
  assert.equal(DISCOVERY_URL, 'https://cal.com/caros-xpisne/discovery-call')
  assert.equal(KICKOFF_URL, 'https://cal.com/caros-xpisne/caros-kickoff-call')
  assert.equal(CHECKIN_URL, 'https://cal.com/caros-xpisne/client-check-in')
  for (const f of ['../lib/site.ts', '../lib/industries.ts', '../lib/industries-es.ts', '../components/caros/audit-form.tsx', '../components/caros/audit-booking.tsx', '../app/%5Blocale%5D/revenue-audit/book/page.tsx', '../components/caros/dealership-page.tsx', '../next.config.mjs']) {
    assert.doesNotMatch(source(f), /links\.getcaros\.com|widget\/booking|leadconnectorhq|msgsndr/, f)
  }
})

test('booking helper preserves prefill', () => {
  const u = new URL(bookingUrlFor({ name: ' Jo Smith ', email: 'jo@x.com' }))
  assert.equal(u.origin + u.pathname, BOOKING_URL)
  assert.equal(u.searchParams.get('name'), 'Jo Smith')
  assert.equal(u.searchParams.get('email'), 'jo@x.com')
  assert.equal(bookingUrlFor({}), BOOKING_URL)
})

test('audit booking URL carries the prefill and the default attribution', () => {
  const u = new URL(auditBookingUrlFor({ name: ' Jo Smith ', email: ' jo+audit@x.com ' }, ''))
  assert.equal(u.origin + u.pathname, 'https://cal.com/caros-xpisne/revenue-audit')
  assert.deepEqual(Object.fromEntries(u.searchParams), {
    name: 'Jo Smith', email: 'jo+audit@x.com',
    utm_source: 'getcaros', utm_medium: 'website', utm_campaign: 'revenue-audit-form',
  })
  const anonymous = new URL(auditBookingUrlFor({ name: '  ', email: 'jo@x.com' }, ''))
  assert.equal(anonymous.searchParams.has('name'), false)
})

test('audit booking URL forwards only the three incoming utm keys, trimmed and capped at 100 characters', () => {
  const search = `?utm_source=%20newsletter%20&utm_medium=email&utm_campaign=${'c'.repeat(150)}&utm_content=hero&utm_term=x&name=Mallory&email=m@x.com&gclid=1`
  const u = new URL(auditBookingUrlFor({ name: 'Jo', email: 'jo@x.com' }, search))
  assert.deepEqual(Object.fromEntries(u.searchParams), {
    name: 'Jo', email: 'jo@x.com',
    utm_source: 'newsletter', utm_medium: 'email', utm_campaign: 'c'.repeat(100),
  })
})

test('audit booking URL falls back per key when an incoming utm value is missing or blank', () => {
  const u = new URL(auditBookingUrlFor({ email: 'jo@x.com' }, '?utm_source=partner&utm_medium=%20%20'))
  assert.equal(u.searchParams.get('utm_source'), 'partner')
  assert.equal(u.searchParams.get('utm_medium'), 'website')
  assert.equal(u.searchParams.get('utm_campaign'), 'revenue-audit-form')
})

// Behaviour in a real browser is covered by native-audit.browser.mjs; these pin the wiring in the default run.
test('native audit goes to the calendar only after an accepted submission and never claims a booking', () => {
  const form = source('../components/caros/audit-form.tsx')
  assert.match(form, /auditBookPageHref\(\s*\{ name: String\(data\.get\("name"\)[^}]*email: String\(data\.get\("email"\)[^}]*\},\s*locale,\s*window\.location\.search/)
  const accepted = form.indexOf('await submitRevenueAudit(data)')
  const tracked = form.indexOf('track("audit_complete"')
  const redirect = form.indexOf('window.location.assign(')
  const failure = form.indexOf('} catch {')
  assert.ok(accepted > 0 && accepted < tracked && tracked < redirect && redirect < failure, 'submit, track, redirect, all before the failure path')
  assert.equal(form.split('window.location.assign(').length, 2, 'exactly one redirect')
  assert.doesNotMatch(form, /Review is booked|window\.open\(|location\.replace/)
})

test('calendar hand-off panel has a fallback link and Spanish wording', () => {
  const form = source('../components/caros/audit-form.tsx')
  const catalog = JSON.parse(source('../messages/full/forms-legal.es.json'))
  for (const text of ['Thanks! Taking you to the calendar to pick a time…', 'Open the booking calendar']) {
    assert.ok(form.includes(`tr("${text}")`), text)
    assert.ok(catalog[text] && catalog[text] !== text, `missing Spanish for ${text}`)
  }
  assert.match(form, /<a href=\{bookingUrl\}/)
})

test('the form hands off to our own booking page, in the visitor\'s language, with prefill and attribution', () => {
  const u = new URL(auditBookPageHref({ name: ' Jo Smith ', email: ' jo+audit@x.com ' }, 'es', '?utm_source=partner&redirect=https://evil.example&from=free-revenue-audit'), 'https://getcaros.com')
  assert.equal(u.origin + u.pathname, 'https://getcaros.com/es/revenue-audit/book')
  assert.deepEqual(Object.fromEntries(u.searchParams), {
    name: 'Jo Smith', email: 'jo+audit@x.com',
    utm_source: 'partner', utm_medium: 'website', utm_campaign: 'revenue-audit-form',
  })
  assert.match(auditBookPageHref({ email: 'jo@x.com' }, 'en', ''), /^\/en\/revenue-audit\/book\?email=jo%40x\.com&/)
})

test('embed config carries only name, email and the three utm keys', () => {
  assert.equal(BOOKING_CAL_LINK, 'caros-xpisne/revenue-audit')
  assert.deepEqual(bookingEmbedConfig({ name: ' Jo ', email: 'jo@x.com' }, '?utm_medium=email&redirect=x&next=y&guests=z'), {
    name: 'Jo', email: 'jo@x.com', utm_source: 'getcaros', utm_medium: 'email', utm_campaign: 'revenue-audit-form',
  })
  assert.deepEqual(bookingEmbedConfig({ name: ' ', email: '' }, ''), { utm_source: 'getcaros', utm_medium: 'website', utm_campaign: 'revenue-audit-form' })
})

test('after booking there is one fixed destination, never one read from the page address', () => {
  assert.equal(AFTER_BOOKING_URL, 'https://free-revenue-audit.getcarosai.com/?booked=1')
  const component = source('../components/caros/audit-booking.tsx')
  assert.match(component, /action: "bookingSuccessfulV2"/)
  assert.equal(component.split('window.location.assign(').length, component.split('window.location.assign(AFTER_BOOKING_URL)').length, 'every redirect uses the constant')
  assert.doesNotMatch(component, /get\(["'](redirect|next|from|returnTo|url)["']\)/)
})

function scrub(href) {
  const replaced = []
  const window = { location: new URL(href), history: { state: null, replaceState: (_state, _title, next) => replaced.push(next) } }
  vm.runInNewContext(BOOKING_PREFILL_SCRUB_SCRIPT, { window, URLSearchParams })
  return { replaced, prefill: window.__carosBookingPrefill }
}

test('name and email are taken out of the booking page address before analytics can read it', () => {
  const out = scrub('https://getcaros.com/es/revenue-audit/book?name=Jo+Smith&email=jo%2Ba%40x.com&utm_source=partner#c')
  assert.deepEqual(out.replaced, ['/es/revenue-audit/book?utm_source=partner#c'])
  assert.deepEqual({ ...out.prefill }, { name: 'Jo Smith', email: 'jo+a@x.com' })
  assert.deepEqual(scrub('https://getcaros.com/en/revenue-audit/book?email=a%40x.com').replaced, ['/en/revenue-audit/book'])
  for (const untouched of ['https://getcaros.com/en/revenue-audit?email=a%40x.com', 'https://getcaros.com/en/revenue-audit/book?utm_source=x']) {
    assert.deepEqual(scrub(untouched).replaced, [], untouched)
  }
  const layout = source('../app/layout.tsx')
  const at = layout.indexOf('__html: BOOKING_PREFILL_SCRUB_SCRIPT')
  assert.ok(at > 0 && at < layout.indexOf('id="caros-consent-default"') && at < layout.indexOf('id="google-tag-manager"'), 'runs before any tag')
})

test('booking page is not indexed, is not in the sitemap, and has Spanish wording', () => {
  assert.match(source('../app/%5Blocale%5D/revenue-audit/book/page.tsx'), /robots: \{ index: false, follow: false \}/)
  assert.doesNotMatch(source('../app/sitemap.ts'), /revenue-audit\/book/)
  const component = source('../components/caros/audit-booking.tsx')
  const catalog = JSON.parse(source('../messages/full/forms-legal.es.json'))
  for (const text of ['Pick a time for your free Revenue Audit Review.', "You're booked. Taking you to your free Revenue Audit…", 'Open my free Revenue Audit', 'The calendar could not load here.', 'Open the booking calendar']) {
    assert.ok(component.includes(`tr("${text}")`), text)
    assert.ok(catalog[text] && catalog[text] !== text, `missing Spanish for ${text}`)
  }
})

test('CSP lets the Cal.com embed load', () => {
  const config = source('../next.config.mjs')
  assert.match(config, /script-src[^"]*https:\/\/app\.cal\.com/)
  assert.match(config, /connect-src[^"]*https:\/\/app\.cal\.com/)
  assert.match(config, /frame-src[^"]*https:\/\/app\.cal\.com https:\/\/cal\.com/)
})

test('demo buttons go to the Discovery Call', () => {
  assert.match(source('../components/caros/dealership-page.tsx'), /href=\{DISCOVERY_URL\}/)
  assert.match(source('../lib/industries.ts'), /secondaryLabel: "Book a Demo", secondaryHref: "https:\/\/cal\.com\/caros-xpisne\/discovery-call"/)
})
