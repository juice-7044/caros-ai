#!/usr/bin/env node
/** Read-only design evidence, not a pass/fail accessibility certification.
 * node scripts/verify-design-polish.mjs --base https://getcaros.com --out docs/audit/polish-baseline/live --item 01 --preset representative
 * --paths /en,/es/pricing overrides --preset; --widths 320,768,1440;
 * --no-screenshots; --motion normal (default reduce); --browser PATH;
 * PLAYWRIGHT_MODULE may point to playwright or playwright-core.
 * Each case is persisted before the next. Findings never cause a nonzero exit;
 * navigation/evaluation crashes do, after the remaining cases are attempted.
 */
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, writeFileSync, readdirSync, globSync } from 'node:fs'
import { homedir } from 'node:os'
import { resolve, join } from 'node:path'
const require = createRequire(import.meta.url)
const args = process.argv.slice(2)
function arg(key, fallback) { const i = args.indexOf(`--${key}`); return i < 0 ? fallback : args[i + 1] }
if (args.includes('--help')) { console.log('Usage: node scripts/verify-design-polish.mjs --base URL --out DIR --item N [--preset representative|core|home] [--paths /en,/es/pricing] [--widths 320,768,1440] [--no-screenshots] [--motion reduce|normal] [--browser PATH]'); process.exit(0) }
const base = arg('base', 'http://localhost:3110').replace(/\/$/, '')
const out = resolve(arg('out', 'docs/audit/polish-baseline/live'))
const item = arg('item', '01'), motion = arg('motion', 'reduce')
const widths = arg('widths', '320,768,1440').split(',').map(Number)
if (widths.some(w => !Number.isInteger(w) || w < 240) || !['reduce', 'normal'].includes(motion)) throw Error('Invalid widths/motion')
const families = ['', '/industries', '/industries/startups', '/industries/roofing', '/pricing', '/faq', '/resources', '/free/hvac-maintenance-agreements', '/revenue-audit', '/revenue-audit/book', '/privacy']
const presets = { representative: families, core: ['', '/pricing', '/revenue-audit', '/free/hvac-maintenance-agreements'], home: [''] }
const preset = arg('preset', 'representative')
if (!presets[preset] && !arg('paths')) throw Error(`Unknown preset: ${preset}`)
const paths = [...new Set(arg('paths')?.split(',') || ['en', 'es'].flatMap(l => presets[preset].map(p => `/${l}${p}`)))]
if (paths.some(p => !p.startsWith('/') || p.startsWith('//'))) throw Error('--paths must contain same-origin absolute paths')
function discoverLibrary() {
  const candidates = [process.env.PLAYWRIGHT_MODULE, 'playwright', 'playwright-core', '@playwright/test',
    ...globSync(join(homedir(), '.npm/_npx/*/node_modules/playwright')),
    ...globSync(join(homedir(), '.hermes/cache/pnpm/store/*/links/@/playwright/*/*/node_modules/playwright')),
    join(homedir(), '.hermes/profiles/wiki-skill/tools/rea/node_modules/playwright-core')].filter(Boolean)
  for (const candidate of candidates) { try { const lib = require(candidate); if (lib.chromium) return { ...lib, modulePath: require.resolve(candidate) } } catch {} }
  throw Error('No Playwright found. Set PLAYWRIGHT_MODULE to an installed module.')
}
const { chromium, modulePath } = discoverLibrary()
const browserCandidates = [arg('browser'), process.env.PLAYWRIGHT_BROWSER, chromium.executablePath(), '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ...globSync(join(homedir(), 'Library/Caches/ms-playwright/chromium-*/chrome-*/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'))].filter(Boolean)
const executablePath = browserCandidates.find(existsSync)
if (!executablePath) throw Error('No local Chromium found. Pass --browser PATH.')
mkdirSync(out, { recursive: true })
const write = (file, data) => writeFileSync(join(out, file), JSON.stringify(data, null, 2) + '\n')
const startedAt = new Date().toISOString(), summaries = [], crashes = []
function aggregate() {
  // Read persisted case files, not in-memory assumptions; interrupted runs retain useful evidence.
  const records = readdirSync(out).filter(f => /^case-.*\.json$/.test(f)).map(f => JSON.parse(require('node:fs').readFileSync(join(out, f), 'utf8')))
  const current = records.filter(r => r.runStartedAt === startedAt)
  const counts = {}
  for (const r of current) for (const [key, value] of Object.entries(r.counts)) counts[key] = (counts[key] || 0) + value
  write('summary.json', { item, base, startedAt, updatedAt: new Date().toISOString(), modulePath, executablePath, motion, widths, paths, expectedCases: paths.length * widths.length, completedCases: current.length, crashes, counts, cases: current.map(r => ({ path: r.path, width: r.width, status: r.status, evidence: r.evidence, counts: r.counts })), interpretation: 'Counts are audit signals, not confirmed defects or an all-pass assertion. Small text, wraps, offscreen transformed elements and focus styles require review. nativeVhRules only covers readable stylesheets. No real submission/chat/call is exercised.' })
}
const browser = await chromium.launch({ headless: true, executablePath, args: ['--enable-webgl', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
try {
  for (const path of paths) for (const width of widths) {
    const slug = `${path.replace(/^\//, '').replace(/[^a-z0-9-]/gi, '_')}-${width}`
    const evidence = `case-${slug}.json`
    const context = await browser.newContext({ viewport: { width, height: 1000 }, reducedMotion: motion === 'normal' ? 'no-preference' : 'reduce', serviceWorkers: 'block' })
    const blocked = [], errors = []
    await context.route('**/*', route => {
      if (!['GET', 'HEAD'].includes(route.request().method())) { blocked.push({ method: route.request().method(), url: route.request().url() }); return route.abort() }
      return route.continue()
    })
    const page = await context.newPage()
    page.on('pageerror', e => errors.push(e.message))
    try {
      const response = await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 60000 })
      await page.waitForTimeout(1400)
      await page.evaluate(() => Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 4000))]))
      // Wait for the hydrated banner, then reject; never hide it with injected CSS.
      let consent = 'not observed'
      const banner = page.locator('[data-caros-consent]')
      try { await banner.waitFor({ state: 'visible', timeout: 2500 }) } catch {}
      if (await banner.isVisible()) {
        const reject = banner.getByRole('button', { name: /reject|rechazar/i }).first()
        await reject.click({ timeout: 5000 }); await banner.waitFor({ state: 'hidden', timeout: 5000 }); consent = 'rejected after hydration'
      }
      await page.waitForTimeout(250)
      const data = await page.evaluate(() => {
        const box = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height, right: r.right } }
        const visible = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !e.closest('[inert]') }
        const label = e => (e.innerText || e.getAttribute('aria-label') || e.getAttribute('placeholder') || '').trim().slice(0, 180)
        const describe = e => ({ tag: e.tagName, id: e.id, text: label(e), class: String(e.className).slice(0, 200), box: box(e) })
        const all = [...document.querySelectorAll('body *')].filter(visible)
        const actions = [...document.querySelectorAll('a,button,input,select,textarea,[role="button"]')].filter(visible).map(e => {
          const walker = document.createTreeWalker(e, NodeFilter.SHOW_TEXT)
          const ys = []; let node
          while ((node = walker.nextNode())) {
            if (!node.textContent.trim() || !visible(node.parentElement)) continue
            const range = document.createRange(); range.selectNodeContents(node)
            for (const r of range.getClientRects()) if (r.width > 1 && r.height > 1) ys.push(Math.round(r.y))
          }
          const s = getComputedStyle(e)
          return { ...describe(e), href: e.getAttribute('href'), fontSize: s.fontSize, lineHeight: s.lineHeight, fontWeight: s.fontWeight, textLineCount: new Set(ys).size, outline: s.outline, boxShadow: s.boxShadow, centerInViewport: (() => { const r = e.getBoundingClientRect(); return r.x + r.width / 2 >= 0 && r.x + r.width / 2 < innerWidth && r.y + r.height / 2 >= 0 && r.y + r.height / 2 < innerHeight })() }
        })
        const text = all.filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))
        const smallText = text.filter(e => parseFloat(getComputedStyle(e).fontSize) < 14).map(e => ({ ...describe(e), fontSize: getComputedStyle(e).fontSize, fontWeight: getComputedStyle(e).fontWeight }))
        const thinText = text.filter(e => parseFloat(getComputedStyle(e).fontWeight) < 400).map(e => ({ ...describe(e), fontSize: getComputedStyle(e).fontSize, fontWeight: getComputedStyle(e).fontWeight }))
        const overflowElements = all.filter(e => { const r = e.getBoundingClientRect(); return r.left < -1 || r.right > innerWidth + 1 }).map(describe)
        const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(visible).map(e => ({ ...describe(e), fontSize: getComputedStyle(e).fontSize, fontWeight: getComputedStyle(e).fontWeight, lineHeight: getComputedStyle(e).lineHeight }))
        const motionElements = all.map(e => ({ ...describe(e), animationDuration: getComputedStyle(e).animationDuration, animationIterationCount: getComputedStyle(e).animationIterationCount, transitionDuration: getComputedStyle(e).transitionDuration })).filter(e => [...e.animationDuration.split(','), ...e.transitionDuration.split(',')].some(t => parseFloat(t) > 0))
        const nativeVhRules = [], unreadableSheets = []
        function rules(list) { for (const r of list) { if (r.style && /(?:^|[^a-z])\d*\.?\d+vh\b/.test(r.style.cssText)) nativeVhRules.push({ selector: r.selectorText, style: r.style.cssText }); if (r.cssRules) rules(r.cssRules) } }
        for (const sheet of document.styleSheets) { try { rules(sheet.cssRules) } catch { unreadableSheets.push(sheet.href) } }
        for (const e of document.querySelectorAll('[style]')) if (/\dvh\b/.test(e.getAttribute('style'))) nativeVhRules.push({ inline: describe(e), style: e.getAttribute('style') })
        const meta = q => document.querySelector(q)?.content || null
        return { viewport: { width: innerWidth, height: innerHeight, scrollWidth: document.documentElement.scrollWidth, scrollHeight: document.documentElement.scrollHeight }, actions, actionTextWraps: actions.filter(a => a.textLineCount > 1 && a.text), smallText, thinText, overflowElements, headings, sectionLeftEdges: [...document.querySelectorAll('main,section,header,footer,form')].filter(visible).map(describe), nativeVhRules, unreadableSheets, motionElements, activeAnimations: document.getAnimations().map(a => ({ playState: a.playState, timing: a.effect?.getComputedTiming() })), metadata: { title: document.title, lang: document.documentElement.lang, description: meta('meta[name="description"]'), canonical: document.querySelector('link[rel="canonical"]')?.href, alternates: [...document.querySelectorAll('link[hreflang]')].map(e => ({ lang: e.hreflang, href: e.href })), ogTitle: meta('meta[property="og:title"]'), ogImage: meta('meta[property="og:image"]'), twitterImage: meta('meta[name="twitter:image"]') }, brokenImages: [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src) }
      })
      const screenshots = []
      if (!args.includes('--no-screenshots')) {
        const file = `${slug}-viewport.png`; await page.screenshot({ path: join(out, file), timeout: 20000 }); screenshots.push(file)
        const form = page.locator('main form').first()
        if (await form.count()) { await form.scrollIntoViewIfNeeded(); const f = `${slug}-form.png`; await page.screenshot({ path: join(out, f), timeout: 20000 }); screenshots.push(f); await page.evaluate(() => scrollTo(0, 0)) }
      }
      const focusInventory = []
      await page.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0) })
      for (let n = 0; n < 12; n++) {
        await page.keyboard.press('Tab')
        focusInventory.push(await page.evaluate(() => { const e = document.activeElement, s = getComputedStyle(e); return { tag: e.tagName, text: (e.innerText || e.getAttribute('aria-label') || '').slice(0, 120), outline: s.outline, boxShadow: s.boxShadow, focusVisible: e.matches(':focus-visible') } }))
      }
      await page.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0); for (const e of document.querySelectorAll('body *')) if (e.scrollTop) e.scrollTop = 0 })
      let menu = null
      // Only open the navigation toggle, never a lead, chat, call or submit control.
      if (width <= 768) {
        const toggle = page.locator('nav button[aria-expanded]').last()
        if (await toggle.isVisible()) {
          await toggle.click(); await page.waitForTimeout(850)
          menu = await page.evaluate(() => {
            const controls = [...document.querySelectorAll('a,button')].filter(e => {
              const r = e.getBoundingClientRect(), s = getComputedStyle(e)
              return r.width > 0 && r.height > 0 && r.top < innerHeight && r.bottom > 0 && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && s.pointerEvents !== 'none'
            })
            return { expanded: document.querySelector('nav button[aria-expanded]')?.getAttribute('aria-expanded'), controls: controls.map(e => { const r = e.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, hit = document.elementFromPoint(x, y); return { text: (e.innerText || e.getAttribute('aria-label') || '').slice(0, 180), href: e.getAttribute('href'), box: { x: r.x, y: r.y, width: r.width, height: r.height }, center: { x, y }, hitText: (hit?.innerText || hit?.getAttribute('aria-label') || '').slice(0, 180), centerHit: !!hit && (hit === e || e.contains(hit)), centerInViewport: x >= 0 && x < innerWidth && y >= 0 && y < innerHeight } }) }
          })
          if (!args.includes('--no-screenshots')) { const f = `${slug}-menu.png`; await page.screenshot({ path: join(out, f), timeout: 20000 }); screenshots.push(f) }
          // Do not close: an overlay may itself block the toggle (audit evidence).
        }
      }
      const socialImages = []
      for (const url of [...new Set([data.metadata.ogImage, data.metadata.twitterImage].filter(Boolean))]) {
        try { const r = await context.request.get(new URL(url, page.url()).href, { timeout: 20000 }); socialImages.push({ url, status: r.status(), contentType: r.headers()['content-type'], bytes: (await r.body()).length }) } catch (e) { socialImages.push({ url, error: e.message }) }
      }
      const counts = { pageHorizontalOverflow: +(data.viewport.scrollWidth > width + 1), overflowElements: data.overflowElements.length, wrappedActions: data.actionTextWraps.length, smallText: data.smallText.length, thinText: data.thinText.length, nativeVhRules: data.nativeVhRules.length, motionElements: data.motionElements.length, brokenImages: data.brokenImages.length, pageErrors: errors.length, menuCenterMisses: menu?.controls.filter(c => c.centerInViewport && !c.centerHit).length || 0, httpErrors: +(response.status() >= 400), missingH1: +!data.headings.some(h => h.tag === 'H1'), missingDescription: +!data.metadata.description, socialImageErrors: socialImages.filter(i => i.error || i.status >= 400).length }
      write(evidence, { runStartedAt: startedAt, item, path, url: page.url(), width, motion, status: response.status(), consent, evidence, screenshots, counts, ...data, focusInventory, menu, socialImages, errors, blockedRequests: blocked })
      summaries.push(evidence)
      console.log(JSON.stringify({ path, width, evidence, counts }))
    } catch (e) {
      crashes.push({ path, width, error: e.stack }); write(`crash-${slug}.json`, crashes.at(-1)); console.error(`HARNESS CASE ERROR ${path} ${width}: ${e.message}`)
    } finally { await context.close(); aggregate() }
  }
} finally { await browser.close(); aggregate() }
console.log(JSON.stringify({ out, summary: join(out, 'summary.json'), completedCases: summaries.length, expectedCases: paths.length * widths.length, harnessCrashes: crashes.length }))
if (crashes.length) process.exitCode = 1
