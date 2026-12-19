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

import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('footer.js',import.meta.url),'utf8')
for(const width of [1366,390])test('Isolate only a stray 403 over a healthy page at '+width,async({browser})=>{
 test.setTimeout(80000)
 const page=await browser.newPage({viewport:{width,height:844},hasTouch:width<600,serviceWorkers:'block'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 if(process.env.SCC_CANDIDATE==='1')await page.route('**/computing-nav-r*.js',async route=>{
   const response=await route.fetch()
   const base=await response.text()
   await route.fulfill({response,body:base.includes('// SCC footer recovery.')?base:base+'\n'+source})
 })
 const markup='<div id="site" style="position:fixed;inset:0;z-index:99999"><div id="content"><h1>Error 403 - Forbidden</h1><p id="tryAgain">The web app you have attempted to reach has blocked your access.</p></div></div>'
 await page.goto(root)
 const help=page.locator('nav.help17')
 const notice=page.locator('#scc-link-notice')
 await expect(help).toBeVisible()
 await help.scrollIntoViewIfNeeded()
 const inject=()=>page.evaluate(html=>document.body.insertAdjacentHTML('beforeend',html),markup)
 await inject()
 await expect(notice).toHaveCount(1)
 await expect(page.locator('#tryAgain')).toHaveCount(0)
 await inject()
 await expect(notice).toHaveCount(1)
 await expect(page.locator('#site')).toHaveCount(0)
 await notice.getByRole('button').click({timeout:3000})
 await expect(notice).toHaveCount(0)
 await inject()
 await expect(notice).toHaveCount(1)
 await help.getByText('Donations',{exact:true}).click({timeout:4000})
 await expect(page).toHaveURL(/#donations$/)
 await expect(notice).toHaveCount(0)
 await page.goBack()
 await expect(page.locator('.schoolFund')).toBeVisible()
 await expect(page.locator('#site')).toHaveCount(0)
 await page.locator('.language:visible').first().click()
 await expect(page.locator('.scNav')).toContainText('រៀន')
 await inject()
 await expect(notice).toHaveAttribute('lang','km')
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
 await expect(notice).toHaveCount(0,{timeout:10500})
 await page.evaluate(html=>{
   const lesson=document.createElement('article')
   lesson.id='example'
   lesson.innerHTML=html
   document.querySelector('main').append(lesson)
   document.body.insertAdjacentHTML('beforeend','<section id="auth"><h1>Error 403 - Forbidden</h1><p>Sign in to continue</p><button>Sign in</button></section>')
 },markup)
 await page.waitForTimeout(200)
 await expect(page.locator('#example #tryAgain')).toHaveCount(1)
 await expect(page.locator('#auth button')).toHaveCount(1)
 await expect(notice).toHaveCount(0)
 await page.route(root+'blocked-test',route=>route.fulfill({status:403,contentType:'text/html',body:'<html><body>'+markup+'</body></html>'}))
 const denial=await page.goto(root+'blocked-test')
 expect(denial.status()).toBe(403)
 await page.addScriptTag({content:source})
 await expect(page.locator('#tryAgain')).toBeVisible()
 expect(errors).toEqual([])
 await page.close()
})
