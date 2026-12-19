import {test,expect} from '@playwright/test'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('waterfall.js',import.meta.url),'utf8')
const root='https://schoolconnectcambodia.com/'
for(const [width,height] of [[1366,844],[390,844],[360,740],[1920,1080],[820,1180],[320,640]])test('Decorative waterfall at '+width,async({browser})=>{
 test.setTimeout(90000)
 const page=await browser.newPage({viewport:{width,height},serviceWorkers:'block',reducedMotion:'no-preference',hasTouch:width<600})
 const errors=[]
 page.on('pageerror',e=>errors.push(String(e).slice(0,100)))
 if(process.env.SCC_CANDIDATE==='1')await page.route('**/computing-nav-r*.js',async route=>{
   const response=await route.fetch()
   const base=await response.text()
   const at=base.indexOf('// SCC homepage • Monsoon falls.')
   if(at<0)throw Error('Expected the current waterfall module')
   await route.fulfill({response,body:base.slice(0,at)+source})
 })
 const falls=page.locator('#scc-falls')
 const water=falls.locator('canvas')
 const moving=async c=>{await expect(c).toBeVisible();await expect.poll(()=>c.evaluate(async el=>{
    const before=el.toDataURL()
    await new Promise(resolve=>setTimeout(resolve,220))
    return before!==el.toDataURL()
 })).toBe(true)}
 await page.goto(root)
 await expect(page.locator('main .hero')).toBeVisible()
 await expect(page.locator('#scc-falls.loaded')).toHaveCount(1)
 await expect(falls).toHaveAttribute('aria-hidden','true')
 await expect(falls).toHaveCSS('pointer-events','none')
 await moving(water)
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2)
 const discovery=page.locator('main>.discover17')
 const bounds=await discovery.boundingBox()
 if([1366,390].includes(width)){
   console.log('Layout '+width,await page.evaluate(()=>[...document.querySelectorAll('main > *, main>.discover17 *, main .hero > *,main .scene > *,main>.cxEntry *,main .hero .controls,main .lookup,main .hero a,main .desktop h2,main .desktop a,main .desktop button')].filter(el=>el.clientWidth&&el.getBoundingClientRect().y<innerHeight).map(el=>{
     const {x,y,width,height}=el.getBoundingClientRect(),style=getComputedStyle(el)
     return [el.tagName,el.className, ...[x,y,width,height].map(Math.round),style.backgroundColor, style.color,style.zIndex].join(' ')
   })))
 }
 const frame=async()=>page.screenshot({type:'png'})
 const a=await frame()
 await page.waitForTimeout(250)
 const b=await frame()
 const report=await page.evaluate(async({a,b,bounds})=>{
    const decode=async data=>{ const img=new Image();img.src='data:image/png;base64,'+data;await img.decode();return img}
    const s=document.createElement('canvas')
    s.width=innerWidth;s.height=innerHeight
    const ctx=s.getContext('2d',{willReadFrequently:true})
    async function pixels(pic){
     ctx.drawImage(await decode(pic),0,0)
     return ctx.getImageData(0,0,innerWidth,innerHeight).data
    }
    const first=await pixels(a),second=await pixels(b)
    const x0=Math.floor(bounds.x+bounds.width*(innerWidth<600?.48:.62)),x1=Math.floor(bounds.x+bounds.width)
    const y0=Math.max(0,Math.floor(bounds.y)-10),y1=Math.min(innerHeight,Math.ceil(bounds.y+bounds.height)+18)
    let n=0,moved=0,total=0
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
      const p=(y*innerWidth+x)*4,d=Math.abs(first[p+1]-second[p+1])
      n++;if(d>12)moved++;total+=d
    }
    const preview=document.createElement('canvas')
    preview.width=innerWidth<600?innerWidth:810;preview.height=preview.width*innerHeight/innerWidth
    preview.getContext('2d').drawImage(s,0,0,preview.width,preview.height)
    return {preview:preview.toDataURL('image/jpeg',.68),motion:moved/n,mean:total/n}
 },{a:a.toString('base64'),b:b.toString('base64'),bounds})
 console.log('Change in visible water',width,report.motion,report.mean)
 if([820,1366].includes(width))for(const chunk of report.preview.match(/.{1,4000}/g))console.log('View'+width+' '+chunk)
 expect(report.motion).toBeGreaterThan(.06)
 const pause=page.getByRole('button',{name:'Pause backgrounds',exact:true})
 await pause.click({timeout:5000})
 await expect(water).toHaveCount(0)
 await expect(falls.locator('img')).toBeVisible()
 await page.getByRole('button',{name:'Play backgrounds',exact:true}).click({timeout:5000})
 await moving(water)
 await page.locator('.lookup input').fill('transistor')
 await expect(page.locator('.scPopup a').first()).toHaveAttribute('href',/computing.*#mos$/)
 await page.locator('.lookup input').fill('')
 await page.locator('.scNav a[href="#subjects"]').click()
 await expect(falls).toHaveCount(0)
 await page.goto(root+'#home')
 await expect(falls).toHaveCount(1)
 await page.emulateMedia({reducedMotion:'reduce'})
 await expect(water).toHaveCount(0)
 await expect(falls.locator('img')).toBeVisible()
 await page.emulateMedia({forcedColors:'active'})
 await expect(falls).toHaveCount(0)
 expect(errors).toEqual([])
 await page.close()
})
