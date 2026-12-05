import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { BOOKING_URL, CHECKIN_URL, DISCOVERY_URL, KICKOFF_URL, auditBookingUrlFor, bookingUrlFor } from '../lib/site.ts'

const source = path => readFileSync(new URL(path, import.meta.url), 'utf8')

test('booking goes to the CAROS Cal.com, never the GHL widget', () => {
  assert.equal(BOOKING_URL, 'https://cal.com/caros-xpisne/revenue-audit')
  assert.equal(DISCOVERY_URL, 'https://cal.com/caros-xpisne/discovery-call')
  assert.equal(KICKOFF_URL, 'https://cal.com/caros-xpisne/caros-kickoff-call')
  assert.equal(CHECKIN_URL, 'https://cal.com/caros-xpisne/client-check-in')
  for (const f of ['../lib/site.ts', '../lib/industries.ts', '../lib/industries-es.ts', '../components/caros/audit-form.tsx', '../components/caros/dealership-page.tsx', '../next.config.mjs']) {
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
  assert.match(form, /auditBookingUrlFor\(\s*\{ name: String\(data\.get\("name"\)[^}]*email: String\(data\.get\("email"\)[^}]*\},\s*window\.location\.search/)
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

test('demo buttons go to the Discovery Call', () => {
  assert.match(source('../components/caros/dealership-page.tsx'), /href=\{DISCOVERY_URL\}/)
  assert.match(source('../lib/industries.ts'), /secondaryLabel: "Book a Demo", secondaryHref: "https:\/\/cal\.com\/caros-xpisne\/discovery-call"/)
})
