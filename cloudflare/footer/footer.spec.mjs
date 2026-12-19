import {test,expect} from '@playwright/test'
const root='https://schoolconnectcambodia.com/'
for(const width of [1366,390])test('Footer links and history at '+width,async({browser})=>{
 test.setTimeout(110000)
 const page=await browser.newPage({viewport:{width,height:844},hasTouch:width<600})
 const blocked=[],errors=[]
 page.on('pageerror',e=>errors.push(e.message.slice(0,100)))
 page.on('response',r=>{
   const url=new URL(r.url())
   if(r.status()===403)blocked.push([url.hostname,url.pathname,r.request().resourceType()])
   if(!r.url().startsWith(root)||r.status()>=400||r.request().resourceType()==='document')console.log(width,r.status(),url.hostname,url.pathname)
 })
 await page.goto(root)
 const nav=page.locator('.scNav')
 const check=async()=>{
   await expect(nav).toBeVisible()
   await expect(page.locator('body')).not.toContainText(/Error\s+403\s*-\s*Forbidden/i)
   await expect(page.locator('body')).not.toContainText(/app you have attempted to reach has blocked/i)
 }
 await check()
 const links=page.locator('footer a[href^="#"]')
 const urls=await links.evaluateAll(els=>els.map(el=>el.getAttribute('href')))
 console.log(width,'links',urls)
 if(width>600)console.log('outside app',await page.evaluate(()=>Array.from(document.body.children).filter(el=>el.id!=='root'&&el.tagName!=='SCRIPT').map(el=>el.outerHTML.slice(0,185))))
 const follow=async a=>width<600?a.tap({timeout:4000}):a.click({timeout:4000})
 expect(urls.length).toBeGreaterThanOrEqual(8)
 for(const hash of urls){
   await follow(page.locator('footer a[href="'+hash+'"]').last())
   await expect.poll(()=>new URL(page.url()).hash).toBe(hash)
   await page.waitForTimeout(250)
   await check()
   await page.goBack()
   await expect(page.locator('.schoolFund')).toBeVisible()
   await check()
 }
 for(const hash of ['#subjects','#arcade','#progress']){
    const target=nav.locator('a[href="'+hash+'"]')
    if(await target.count()){
      await follow(target)
      await check()
      await page.goBack()
      await expect(page.locator('.schoolFund')).toBeVisible()
    }
 }
 await expect(page.locator('.schoolFund a')).toHaveAttribute('target','_blank')
 console.log('home frames',page.frames().length,'403s',blocked,'errors',errors)
 expect(blocked).toEqual([])
 expect(errors).toEqual([])
 await page.close()
})
