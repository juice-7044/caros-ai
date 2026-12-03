import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import vm from 'node:vm'
import ts from 'typescript'
const require=createRequire(new URL('../lib/approved-seo.ts',import.meta.url))
const approved=JSON.parse(readFileSync('lib/approved-seo.json','utf8'))
function helper(){
 const code=ts.transpileModule(readFileSync('lib/approved-seo.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText
 const module={exports:{}}
 vm.runInNewContext(code,{module,exports:module.exports,require})
 return module.exports.withApprovedSeo
}
test('exactly eight approved titles and seven approved descriptions',()=>{
 assert.equal(Object.keys(approved).length,8)
 assert.equal(Object.values(approved).filter(x=>x.description!==undefined).length,7)
 assert.equal(approved['/es/free/roofing-storm-surge'].description,undefined)
 assert.equal(approved['/en/pricing'].title,'CAROS Pricing: Plans from $997 a Month | CAROS')
})
test('approved titles are absolute and share cards match without losing images or canonicals',()=>{
 const apply=helper()
 for(const [path,copy] of Object.entries(approved)){
  const base={title:'old',description:'existing',alternates:{canonical:path},openGraph:{images:['/caros-logo.png'],description:'old social'},twitter:{card:'summary_large_image',images:['/caros-logo.png']}}
  const result=apply(path,base)
  assert.equal(result.title.absolute,copy.title)
  assert.equal(result.openGraph.title,copy.title)
  assert.equal(result.twitter.title,copy.title)
  assert.equal(result.description,copy.description??base.description)
  assert.equal(result.alternates,base.alternates)
  assert.equal(result.openGraph.images,base.openGraph.images)
  if(copy.description){assert.equal(result.openGraph.description,copy.description);assert.equal(result.twitter.description,copy.description)}
  else assert.equal(result.openGraph.description,base.openGraph.description)
 }
})
test('unlisted pages and other locales are unchanged',()=>{
 const apply=helper();const base={title:'Spanish title',description:'Descripción existente'}
 assert.equal(apply('/es/free/roofing-storm-surge',base).twitter,undefined,'retain inherited Twitter metadata when the page has no Twitter override')
 for(const path of ['/es/pricing','/es/industries/roofing','/en/free/roofing-storm-surge','/en/industries/electrical'])assert.equal(apply(path,base),base)
})
