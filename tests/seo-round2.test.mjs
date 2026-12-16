import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve, dirname } from 'node:path'
import vm from 'node:vm'
import ts from 'typescript'

const require = createRequire(new URL('../lib/approved-seo.ts', import.meta.url))
const approved = JSON.parse(readFileSync('lib/approved-seo-round2.json', 'utf8'))
function helper() {
  const code = ts.transpileModule(readFileSync('lib/approved-seo.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } }).outputText
  const module = { exports: {} }
  vm.runInNewContext(code, { module, exports: module.exports, require })
  return module.exports.withApprovedSeo
}

test('round two applies only declared fields and retains existing social assets and metadata', () => {
  const apply = helper()
  for (const [path, copy] of Object.entries(approved)) {
    const base = { title: 'Existing title', description: 'Existing description', keywords: ['existing'], alternates: { canonical: path }, openGraph: { title: 'Existing OG title', description: 'Existing OG description', images: ['/image.png'], url: path }, twitter: { title: 'Existing Twitter title', description: 'Existing Twitter description', images: ['/image.png'], card: 'summary_large_image' } }
    const result = apply(path, base)
    assert.equal(copy.title === undefined ? result.title : result.title.absolute, copy.title ?? base.title, path)
    assert.equal(result.description, copy.description ?? base.description, path)
    for (const social of ['openGraph', 'twitter']) {
      assert.equal(result[social].title, copy.title ?? base[social].title, path)
      assert.equal(result[social].description, copy.description ?? base[social].description, path)
      assert.equal(result[social].images, base[social].images, path)
    }
    assert.equal(result.alternates, base.alternates, path)
    assert.equal(result.keywords, base.keywords, path)
    assert.equal(base.title, 'Existing title', 'does not mutate input')
    const withoutSocial = apply(path, { title: 'Existing title', description: 'Existing description' })
    assert.equal(withoutSocial.openGraph, undefined, `${path}: preserve inherited OG`)
    assert.equal(withoutSocial.twitter, undefined, `${path}: preserve inherited Twitter`)
  }
})

// Execute only metadata declarations, not React page bodies. The request locale
// and translation service are boundary fixtures; local data/helpers run for real.
function metadataModule(file, locale) {
  function load(filename) {
    if (filename.endsWith('.json')) return JSON.parse(readFileSync(filename, 'utf8'))
    let source = readFileSync(filename, 'utf8')
    if (filename.endsWith('/page.tsx')) {
      const ast = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
      source = ast.statements.filter(node => ts.isImportDeclaration(node) ||
        (ts.isFunctionDeclaration(node) && ['generateMetadata', 'pageMetadata'].includes(node.name?.text)) ||
        (ts.isVariableStatement(node) && node.declarationList.declarations.some(d => ['SITE_URL', 'PAGE_PATH', 'PAGE_URL', 'PAGE_TITLE', 'PAGE_DESCRIPTION', 'englishMetadata'].includes(d.name.getText(ast)))))
        .map(node => node.getText(ast)).join('\n')
    }
    const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } }).outputText
    const module = { exports: {} }
    const localRequire = id => {
      if (id === 'next/headers') return { headers: async () => new Headers() }
      if (id === 'next-intl/server') return { getLocale: async () => locale, getTranslations: async () => key => `Existing ${locale} ${key}` }
      if (id.startsWith('@/') || id.startsWith('.')) {
        let target = id.startsWith('@/') ? resolve(id.slice(2)) : resolve(dirname(filename), id)
        if (!target.endsWith('.json')) target += '.ts'
        return load(target)
      }
      return require(id)
    }
    vm.runInNewContext(code, { module, exports: module.exports, require: localRequire, URL, Headers })
    return module.exports
  }
  return load(resolve(file))
}

test('every declared round two route generates the approved fields', async () => {
  const staticIndustries = new Set(['startups', 'nonprofits', 'car-dealerships', 'law-firms'])
  const parent = Promise.resolve({ openGraph: { images: ['/inherited.png'] }, twitter: { images: ['/inherited.png'] } })
  for (const [path, copy] of Object.entries(approved)) {
    const [, locale, section, slug] = path.split('/')
    const route = section === 'industries' && slug && !staticIndustries.has(slug) ? 'industries/[trade]' : section === 'free' ? 'free/[guide]' : [section, slug].filter(Boolean).join('/')
    const { generateMetadata } = metadataModule(`app/[locale]/${route}/page.tsx`, locale)
    const result = await generateMetadata({ params: Promise.resolve({ locale, trade: slug, guide: slug }) }, parent)
    if (copy.title !== undefined) assert.equal(result.title?.absolute, copy.title, path)
    if (copy.description !== undefined) assert.equal(result.description, copy.description, path)
  }
})
