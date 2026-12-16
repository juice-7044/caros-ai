import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs'
// 10: token sources may hold literals; polish behavior files and converted pricing styles may not.
for(const file of ['app/design-polish.css','app/[locale]/pricing/pricing-studio.css'])test(`${file} has no ad hoc hex colors`,()=>assert.deepEqual(readFileSync(file,'utf8').match(/#[0-9a-f]{3,8}\b/gi)??[],[]))
test('polish rules use tokens for new sizing and spacing',()=>{const css=readFileSync('app/design-polish.css','utf8');assert.equal(/font-size:\s*\d+px/.test(css),false);assert.match(readFileSync('app/polish-tokens.css','utf8'),/--gold-champagne/)})
