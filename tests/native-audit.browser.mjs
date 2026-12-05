// Run against a LOCAL server only; native form, Cal.com embed and audit tool requests are mocked, all other external requests aborted.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { mkdirSync } from 'node:fs'
import { REVENUE_AUDIT as contract } from '../lib/revenue-audit-form.ts'
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright')
const base = process.env.AUDIT_TEST_URL || 'http://localhost:3101'
const screenshots = process.env.AUDIT_SCREENSHOTS || tmpdir()
mkdirSync(screenshots, { recursive: true })
assert.match(base, /^http:\/\/(localhost|127\.0\.0\.1):\d+$/)
const browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) })
let scenarios = 0
const calendar = 'https://cal.com/caros-xpisne/revenue-audit'
const defaultUtm = { utm_source: 'getcaros', utm_medium: 'website', utm_campaign: 'revenue-audit-form' }
const handoff = {
  en: ['Thanks! Taking you to the calendar to pick a time…', 'Open the booking calendar'],
  es: ['¡Gracias! Te llevamos al calendario para elegir un horario…', 'Abrir el calendario de reservas'],
}
const afterBooking = 'https://free-revenue-audit.getcarosai.com/?booked=1'
const embedScript = 'https://app.cal.com/embed/embed.js'
const bookingText = {
  en: { pick: 'Pick a time for your free Revenue Audit Review.', booked: "You're booked. Taking you to your free Revenue Audit…", tool: 'Open my free Revenue Audit', failed: 'The calendar could not load here.' },
  es: { pick: 'Elige un horario para tu revisión gratuita de auditoría de ingresos.', booked: 'Tu cita está reservada. Te llevamos a tu auditoría de ingresos gratuita…', tool: 'Abrir mi auditoría de ingresos gratuita', failed: 'El calendario no pudo cargarse aquí.' },
}
// Stands in for Cal.com's embed.js: drains the queue the inline loader built, records the calls, mounts a frame and lets
// the test fire the registered callbacks. It reproduces nothing else the real script does.
const fakeEmbed = `(() => {
  const calls = window.__calCalls = []
  let listeners = []
  const handle = (ns, args) => {
    const [method, options, extra] = Array.from(args)
    calls.push([ns, method, method === 'inline' ? { calLink: options.calLink, config: { ...options.config } } : method === 'init' ? extra : { action: options.action }])
    if (method === 'on') listeners.push(options)
    if (method === 'off') listeners = listeners.filter(l => l.callback !== options.callback)
    if (method === 'inline') {
      const frame = document.createElement('iframe')
      frame.title = 'Mock calendar'
      frame.src = 'https://app.cal.com/' + options.calLink + '/embed'
      options.elementOrSelector.appendChild(frame)
    }
  }
  for (const [ns, api] of Object.entries(window.Cal.ns)) {
    api.q.forEach(args => handle(ns, args))
    api.q.push = args => handle(ns, args)
  }
  window.__calFire = action => listeners.filter(l => l.action === action).forEach(l => l.callback({ detail: {} }))
})()`
// With holdBookingPage, a 204 leaves the form page where it is, like a blocked redirect, so the panel can be inspected.
async function openPage(viewport, { visits = [], holdBookingPage = false, holdTool = false, blockEmbed = false } = {}) {
  const page = await browser.newPage({ viewport })
  await page.route(url => !['localhost', '127.0.0.1'].includes(url.hostname), route => route.abort())
  await page.route('https://app.cal.com/**', route => {
    if (route.request().url() !== embedScript) return route.fulfill({ status: 200, contentType: 'text/html', body: '<p>Mock slots</p>' })
    return blockEmbed ? route.abort('blockedbyclient') : route.fulfill({ status: 200, contentType: 'text/javascript', body: fakeEmbed })
  })
  await page.route('https://free-revenue-audit.getcarosai.com/**', route => {
    visits.push(route.request().url())
    return route.fulfill(holdTool ? { status: 204 } : { status: 200, contentType: 'text/html', body: '<h1>Mock tool</h1>' })
  })
  if (holdBookingPage) await page.route(url => url.pathname.endsWith('/revenue-audit/book'), route => {
    visits.push(route.request().url())
    return route.fulfill({ status: 204 })
  })
  await page.addInitScript(() => {
    window.__violations = []
    document.addEventListener('securitypolicyviolation', e => window.__violations.push(`${e.violatedDirective} ${e.blockedURI}`))
  })
  return page
}
const rejectConsent = page => page.getByRole('button', { name: /Reject non-essential|Rechazar no esenciales/i }).click()
const inlineCalls = page => page.evaluate(() => window.__calCalls.filter(c => c[1] === 'inline'))
try {
  for (const locale of ['en','es']) {
    for (const mode of ['unchecked','checked','http','rejected','network']) {
      const visits = []
      const page = await openPage({ width: 1440, height: 1000 }, { visits, holdBookingPage: true })
      const requests = []
      await page.route('https://ask.getcaros.com/api/forms/**', async route => {
        requests.push({ url: route.request().url(), method: route.request().method(), body: route.request().postDataJSON() })
        if (mode === 'network') return route.abort('failed')
        await route.fulfill({ status: mode === 'http' ? 500 : 200, contentType: 'application/json', body: JSON.stringify({ ok: mode !== 'rejected' && mode !== 'http' }) })
      })
      await page.goto(`${base}/${locale}/revenue-audit`)
      const form = page.locator(`#${contract.formId}`)
      await form.waitFor()
      await page.getByRole('button', { name: /Reject non-essential|Rechazar no esenciales/i }).click()
      assert.deepEqual(await form.locator('[name]').evaluateAll(els => els.map(e => e.name)), [...contract.fields.map(f=>f.name), 'website'])
      assert.deepEqual(await form.locator('[required]').evaluateAll(els=>els.map(e=>e.name)), ['email'])
      const sms = form.locator('[name=sms_consent]')
      assert.equal(await sms.isChecked(), false)
      assert.equal(await sms.getAttribute('required'), null)
      assert.equal(await sms.getAttribute('value'), contract.checkboxValue)
      const label = form.locator('label[for=audit-sms_consent]')
      assert.equal(await label.textContent(), contract.wording)
      assert.equal(await label.getAttribute('lang'), 'en')
      assert.deepEqual(await label.locator('a').evaluateAll(els=>els.map(e=>e.getAttribute('href'))), [`/${locale}/privacy`,`/${locale}/terms`])
      const trap = form.locator('[name=website]')
      assert.equal(await trap.getAttribute('tabindex'), '-1')
      assert.equal(await trap.getAttribute('autocomplete'), 'off')
      assert.equal(await trap.locator('..').locator('..').getAttribute('aria-hidden'), 'true')
      await form.locator('button[type=submit]').click()
      assert.equal(requests.length, 0, 'native email validation prevents a request')
      const validation = await form.locator('[name=email]').evaluate(e=>e.validationMessage)
      assert.equal(validation, locale === 'es' ? 'Completa este campo.' : 'Please complete this field.')
      await form.locator('[name=email]').fill('mock-audit@example.invalid')
      if (locale === 'es') assert.equal(await form.locator('label[for=audit-name]').textContent(), 'Nombre')
      const filled = mode === 'unchecked' ? {} : { name:'Mock / Prueba', phone:'+15555550100', company:'Test organization', site:'https://example.invalid', industry:'Prueba / test', consent:'Correo / email only', details:'Synthetic browser test\nNo live delivery' }
      for (const [key,value] of Object.entries(filled)) await form.locator(`[name=${key}]`).fill(value)
      if (mode !== 'unchecked') await sms.check()
      const before = page.url()
      await form.locator('button[type=submit]').click()
      if (['http','rejected','network'].includes(mode)) {
        await form.getByRole('alert').waitFor()
        assert.equal(await form.locator('[name=email]').inputValue(), 'mock-audit@example.invalid')
        assert.equal(await sms.isChecked(), true)
        assert.equal(await form.locator('[name=details]').inputValue(), filled.details)
        assert.equal(await page.locator('[data-audit-success]').count(), 0)
        await page.waitForTimeout(1000)
        assert.deepEqual(visits, [], 'a failed submission never redirects')
      } else {
        const panel = page.locator('[data-audit-success]')
        await panel.waitFor()
        const [heading, linkText] = handoff[locale]
        assert.equal(await panel.locator('h2').textContent(), heading)
        const href = await panel.getByRole('link', { name: linkText }).getAttribute('href')
        await page.waitForTimeout(1000)
        assert.deepEqual(visits, [new URL(href, base).href], 'one redirect, to the same URL as the fallback link')
        const url = new URL(href, base)
        assert.equal(url.origin + url.pathname, `${base}/${locale}/revenue-audit/book`)
        assert.deepEqual(Object.fromEntries(url.searchParams), { ...(filled.name ? { name: filled.name } : {}), email: 'mock-audit@example.invalid', ...defaultUtm })
      }
      assert.equal(page.url(), before)
      assert.equal(requests.length, 1)
      assert.equal(requests[0].url, contract.endpoint)
      assert.equal(requests[0].method, 'POST')
      const expected = Object.fromEntries(contract.fields.filter(f=>f.name!=='sms_consent').map(f=>[f.name,f.name==='email'?'mock-audit@example.invalid':'']))
      expected.website = ''
      Object.assign(expected, filled)
      if (mode!=='unchecked') expected.sms_consent = contract.checkboxValue
      assert.deepEqual(requests[0].body, expected)
      scenarios++
      await page.close()
    }
    {
      // The whole journey in one tab: form, our booking page with the embed, a reported booking, the audit tool.
      const visits = [], bodies = []
      const page = await openPage({ width: 390, height: 844 }, { visits })
      await page.route('https://ask.getcaros.com/api/forms/**', async route => {
        bodies.push(route.request().postDataJSON())
        await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
      })
      await page.goto(`${base}/${locale}/revenue-audit?utm_source=newsletter&utm_medium=email&utm_campaign=spring&utm_content=hero`)
      const form = page.locator(`#${contract.formId}`)
      await form.waitFor()
      await rejectConsent(page)
      await form.locator('[name=name]').fill(' Mock Person ')
      await form.locator('[name=email]').fill('mock+audit@example.invalid')
      const handoffRequest = page.waitForRequest(r => r.isNavigationRequest() && new URL(r.url()).pathname === `/${locale}/revenue-audit/book`)
      await form.locator('button[type=submit]').click()
      const utm = { utm_source: 'newsletter', utm_medium: 'email', utm_campaign: 'spring' }
      assert.deepEqual(Object.fromEntries(new URL((await handoffRequest).url()).searchParams), { name: 'Mock Person', email: 'mock+audit@example.invalid', ...utm })
      await page.frameLocator('iframe[title="Mock calendar"]').getByText('Mock slots').waitFor()
      assert.equal(page.context().pages().length, 1, 'same tab')
      assert.deepEqual(Object.fromEntries(new URL(page.url()).searchParams), utm, 'name and email leave the address bar')
      assert.deepEqual(await inlineCalls(page), [['revenue-audit', 'inline', { calLink: 'caros-xpisne/revenue-audit', config: { name: 'Mock Person', email: 'mock+audit@example.invalid', ...utm } }]])
      assert.deepEqual(await page.evaluate(() => window.__calCalls.find(c => c[1] === 'init')[2]), { origin: 'https://app.cal.com' })
      assert.deepEqual(await page.evaluate(() => window.__violations.filter(v => /cal\.com/.test(v))), [])
      assert.equal(await page.locator('meta[name=robots]').first().getAttribute('content'), 'noindex, nofollow')
      await page.getByText(bookingText[locale].pick).waitFor()
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false)
      await page.screenshot({ path: `${screenshots}/audit-booking-${locale}-390.png` })
      assert.deepEqual(visits, [], 'nothing leaves before a booking')
      assert.deepEqual(Object.keys(bodies[0]).sort(), [...contract.fields.filter(f=>f.name!=='sms_consent').map(f=>f.name), 'website'].sort())
      assert.equal(bodies[0].name, ' Mock Person ')
      await page.evaluate(() => window.__calFire('bookingSuccessfulV2'))
      await page.waitForURL(afterBooking)
      assert.deepEqual(visits, [afterBooking])
      scenarios++
      await page.close()
    }
    for (const query of ['redirect=https://evil.example.invalid/&next=https://evil.example.invalid/', 'from=free-revenue-audit&returnTo=//evil.example.invalid']) {
      // A blocked redirect after booking: the message and fallback link stay, and no parameter changes the target.
      const visits = []
      const page = await openPage({ width: 1440, height: 1000 }, { visits, holdTool: true })
      await page.goto(`${base}/${locale}/revenue-audit/book?email=mock%40example.invalid&utm_source=partner&${query}`)
      await page.locator('iframe[title="Mock calendar"]').waitFor()
      await rejectConsent(page)
      assert.deepEqual((await inlineCalls(page))[0][2].config, { email: 'mock@example.invalid', ...defaultUtm, utm_source: 'partner' })
      await page.evaluate(() => window.__calFire('bookingSuccessfulV2'))
      await page.getByText(bookingText[locale].booked).waitFor()
      await page.waitForTimeout(500)
      assert.deepEqual(visits, [afterBooking])
      await page.getByRole('link', { name: bookingText[locale].tool }).click()
      await page.waitForTimeout(500)
      assert.deepEqual(visits, [afterBooking, afterBooking], 'the fallback link goes to exactly the same place')
      scenarios++
      await page.close()
    }
    {
      const page = await openPage({ width: 1440, height: 1000 }, { blockEmbed: true })
      await page.goto(`${base}/${locale}/revenue-audit/book?name=Mock&email=mock%40example.invalid&utm_source=partner`)
      await page.getByText(bookingText[locale].failed).waitFor()
      const url = new URL(await page.getByRole('link', { name: handoff[locale][1] }).getAttribute('href'))
      assert.equal(url.origin + url.pathname, calendar)
      assert.deepEqual(Object.fromEntries(url.searchParams), { name: 'Mock', email: 'mock@example.invalid', ...defaultUtm, utm_source: 'partner' })
      assert.equal(await page.locator('iframe[title="Mock calendar"]').count(), 0)
      scenarios++
      await page.close()
    }
    for (const width of [390,1440]) {
      const page = await openPage({ width, height: 1000 })
      await page.route('https://ask.getcaros.com/api/forms/**', route=>route.abort())
      await page.goto(`${base}/${locale}/revenue-audit`)
      const form = page.locator(`#${contract.formId}`)
      await form.waitFor()
      await page.getByRole('button', { name: /Reject non-essential|Rechazar no esenciales/i }).click()
      await page.setViewportSize({ width, height: 2200 })
      await form.scrollIntoViewIfNeeded()
      await page.evaluate(() => { const el = document.querySelector('#caros-form-hprr2ydo'); window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - 120) })
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth), false)
      await page.screenshot({ path: `${screenshots}/native-audit-${locale}-${width}.png`, fullPage: true })
      await form.screenshot({path:`${screenshots}/native-audit-form-${locale}-${width}.png`})
      await page.close()
    }
  }
  console.log(`PASS: ${scenarios} mocked browser scenarios, EN/ES 390/1440 layouts; no live submissions`)
} finally { await browser.close() }
