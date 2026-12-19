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
 const urls=['About us','Privacy','Student safety','Terms of use','Community guidelines','Donations','Contact','Report a problem']
 const link=name=>page.getByText(name,{exact:true}).last()
 if(width>600)console.log('Links',await link('Donations').evaluate(el=>el.parentElement.outerHTML.slice(0,1200)))
 const follow=async a=>width<600?a.tap({timeout:4000}):a.click({timeout:4000})
 for(const name of urls){
   const a=link(name)
   await follow(a)
   await expect.poll(()=>new URL(page.url()).hash).not.toBe('')
   console.log(width,name,new URL(page.url()).hash)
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
