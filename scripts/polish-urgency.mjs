import {createRequire} from 'node:module';import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';import assert from 'node:assert/strict'
const require=createRequire(import.meta.url),c=JSON.parse(readFileSync('docs/audit/polish-baseline/live/summary.json','utf8')),{chromium}=require(c.modulePath),base=process.argv[2]||'http://localhost:3110',dir='docs/audit/polish-steps/14',rows=[]
mkdirSync(dir,{recursive:true});const b=await chromium.launch({headless:true,executablePath:c.executablePath})
try{for(const width of [320,768,1440]){const p=await b.newPage({viewport:{width,height:1000},reducedMotion:'reduce'})
// Never submit for real: every non-GET request is answered locally with a failure.
await p.route('**/*',r=>['GET','HEAD'].includes(r.request().method())?r.continue():r.fulfill({status:500,contentType:'application/json',body:'{"ok":false}'}))
await p.goto(base+'/en/revenue-audit',{waitUntil:'domcontentloaded'});const reject=p.locator('[data-caros-consent]').getByRole('button',{name:/reject/i});await reject.waitFor({timeout:8000}).catch(()=>{});if(await reject.isVisible())await reject.click()
await p.fill('#audit-email','polish-check@example.invalid');await p.locator('form button[type=submit]').click();const alert=p.locator('[role=alert]').first();await alert.waitFor({timeout:15000})
const a=await alert.evaluate(e=>({text:e.textContent.trim(),icon:!!e.querySelector('svg'),weight:getComputedStyle(e).fontWeight}));await p.addStyleTag({content:'html{filter:grayscale(1)}'});await alert.scrollIntoViewIfNeeded();await alert.screenshot({path:`${dir}/audit-error-grey-${width}.png`})
await p.goto(base+'/en/industries/law-firms',{waitUntil:'domcontentloaded'});await p.addStyleTag({content:'html{filter:grayscale(1)}'});const fail=p.locator('svg.lucide-x.text-danger').first();await fail.scrollIntoViewIfNeeded();const f=await fail.evaluate(e=>({icon:e.tagName,stroke:e.getAttribute('stroke-width'),text:e.nextElementSibling.textContent.trim().slice(0,80)}));await fail.locator('xpath=..').screenshot({path:`${dir}/law-leak-grey-${width}.png`})
rows.push({width,auditError:a,leakMarker:f});assert(a.icon&&Number(a.weight)>=700&&/could not/i.test(a.text));assert(f.icon==='svg'&&f.text.length>10);await p.close()}
writeFileSync(`${dir}/urgency.json`,JSON.stringify(rows,null,2));console.log(JSON.stringify(rows))}finally{await b.close()}
