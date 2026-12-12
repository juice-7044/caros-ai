import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'

const module = { exports: {} }
const code = ts.transpileModule(readFileSync('lib/social-preview.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
vm.runInNewContext(code, { module, exports: module.exports, URL, require: () => ({ headers: async () => new Map([['x-caros-pathname', '/es/privacy']]) }) })
const { withSocialPreview, withRequestSocialPreview } = module.exports

test('complete social overrides retain exact approved absolute copy and other metadata', () => {
  for (const file of ['lib/approved-seo.json', 'lib/approved-seo-round2.json']) {
    for (const [path, copy] of Object.entries(JSON.parse(readFileSync(file, 'utf8')))) {
      const base = { title: { absolute: copy.title ?? 'Held title' }, description: copy.description ?? 'Held description', alternates: { canonical: path } }
      const result = withSocialPreview(path, base)
      assert.equal(result.title, base.title)
      assert.equal(result.description, base.description)
      assert.equal(result.alternates, base.alternates)
      assert.equal(result.openGraph.title, base.title.absolute)
      assert.equal(result.openGraph.description, base.description)
      assert.equal(result.openGraph.url, `https://getcaros.com${path}`)
      assert.equal(result.twitter.card, 'summary_large_image')
      assert.equal(result.twitter.title, base.title.absolute)
      assert.equal(result.openGraph.images[0].width, 1200)
      assert.equal(result.openGraph.images[0].height, 630)
    }
  }
})

test('child overrides and legacy guide images cannot drop the branded image', () => {
  const result = withSocialPreview('/es/free/hvac-maintenance-agreements', { title: 'Held English title', description: 'Held English description', openGraph: { title: 'Held social title', images: [{ url: '/old-cover.png' }] } })
  assert.equal(result.openGraph.title, 'Held social title')
  assert.equal(result.openGraph.images[0].url, '/caros-social-preview.png')
  assert.equal(result.twitter.images[0], '/caros-social-preview.png')
  assert.equal(result.openGraph.locale, 'es_419')
})

test('request path supplies localized canonical social URL', async () => {
  assert.equal((await withRequestSocialPreview({ title: 'Privacy Policy', description: 'Existing copy' })).openGraph.url, 'https://getcaros.com/es/privacy')
})

test('actual branded asset is a 1200 by 630 PNG', () => {
  const png = readFileSync('public/caros-social-preview.png')
  assert.equal(png.subarray(1, 4).toString(), 'PNG')
  assert.equal(png.readUInt32BE(16), 1200)
  assert.equal(png.readUInt32BE(20), 630)
})

function sources(dir) { return readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? sources(`${dir}/${e.name}`) : e.name.endsWith('.tsx') ? [`${dir}/${e.name}`] : []) }
test('all route generators finalize metadata through the shared normalizer', () => {
  for (const path of sources('app/[locale]')) {
    const source = readFileSync(path, 'utf8')
    if (source.includes('function generateMetadata(')) assert.match(source, /return withRequestSocialPreview\(await pageMetadata\(\.\.\.args\)\)/, path)
  }
  for (const path of ['app/layout.tsx', 'lib/positioning-metadata.ts']) {
    const source = readFileSync(path, 'utf8')
    assert.doesNotMatch(source, /height:\s*800|generator:\s*["']v0\.app/)
  }
})
