import {test,expect} from '@playwright/test'
const root='https://schoolconnectcambodia.com/'
test('Inspect public footer navigation and rendered content',async({page})=>{
 test.setTimeout(100000)
 const path=u=>{try{const url=new URL(u);return url.origin+url.pathname}catch{return ''}}
 const names=new Set()
 page.on('pageerror',e=>console.log('Script issue',e.message.slice(0,135)))
 page.on('requestfailed',r=>console.log('Failed request',r.resourceType(),path(r.url()),r.failure()?.errorText))
 page.on('response',async r=>{
   const type=r.request().resourceType()
   if(r.status()>=400||['document','fetch','xhr'].includes(type))console.log('Response',type,r.status(),path(r.url()))
   if(type==='script'&&r.url().startsWith(root)&&!names.has(path(r.url()))){
    names.add(path(r.url()))
    if(r.url().includes('computing-'))return
    const code=await r.text().catch(()=>'')
    const refs=[...code.matchAll(/.{0,96}(?:gofundme\.com|Rolia Bier|azurewebsites\.net|window\.open\(|createElement\(["']iframe|["']iframe["']|srcDoc:|insertAdjacentHTML|(?:innerHTML|outerHTML)\s*=|\.text\(\)\.then|serviceWorker\.register).{0,150}/gi)]
    console.log('Module',path(r.url()),code.length,refs.length)
    for(const m of refs.slice(-25))console.log('Context',m[0])
   }
 })
 const doc=await page.goto(root)
 await expect(page.locator('a[href*="gofundme.com"]')).toHaveCount(1)
 console.log('Resources',await page.locator('script').evaluateAll(s=>s.map(e=>e.src||e.textContent.slice(0,75))))
 console.log('Footer',await page.locator('footer').first().evaluate(el=>el.outerHTML.slice(0,2000)))
 console.log('Fundraiser',await page.locator('a[href*="gofundme.com"]').evaluate(el=>el.parentNode.outerHTML.slice(-2100)))
 for(const id of ['','#subjects','#chemistry','#donations','#contact','#report','#films','#pages','#map','#feed','#home']){
  if(id)await page.goto(root+id)
  await page.waitForTimeout(450)
  await page.evaluate(()=>scrollTo(0,document.body.scrollHeight))
  await page.waitForTimeout(400)
  console.log('Page',id,await page.evaluate(()=>[document.querySelector('main')?.innerText.slice(0,36),[...document.querySelectorAll('iframe,object,embed')].map(e=>[e.tagName,e.src?.split('?')[0].slice(0,120)]),Array.from(document.body.children).map(e=>e.tagName+'#'+e.id),document.body.innerText.slice(-180)]))
 }
})
