import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
test('mobile menu Demo CTA points directly to the demo experience',()=>{
 const nav=readFileSync('components/caros/site-nav.tsx','utf8')
 const anchors=[...nav.matchAll(/<a\s[\s\S]*?<\/a>/g)].map(m=>m[0])
 const mobile=anchors.find(a=>a.includes('{t("demo")}')&&a.includes('onClick={() => setOpen(false)}'))
 assert.ok(mobile,'mobile Demo anchor exists')
 assert.match(mobile,/href="https:\/\/demo\.getcaros\.com"/)
 assert.match(mobile,/rel="noopener noreferrer"/)
})
