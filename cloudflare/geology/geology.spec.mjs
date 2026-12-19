import {test,expect} from '@playwright/test'
test('Lesson controls and sphere texture',async({page})=>{
 test.setTimeout(70000)
 await page.goto('https://schoolconnectcambodia.com/#learn/earth/geology')
 await expect(page.locator('.exLesson .mxBoard')).toBeVisible()
 const info=async title=>{await page.waitForTimeout(500);console.log(title,await page.evaluate(()=>[...document.querySelectorAll('.courses > *, .exLesson > *, .cxNav button, .lessonTools button, .cxLevels button, dialog[open]')].filter(el=>el.tagName!=='STYLE').map(el=>[el.tagName,el.className,el.getAttribute('aria-pressed'),el.clientWidth,el.innerText.slice(0,25)].join(' '))))}
 await info('initial')
 const img=await page.evaluate(async()=>{let r=await fetch('https://cdn.jsdelivr.net/gh/vasturiano/three-globe@fe672d0d5cd1c501966e64eeb8014c3e1374ed76/example/img/earth-blue-marble.jpg');let i=await createImageBitmap(await r.blob());const c=document.createElement('canvas');c.width=1152;c.height=576;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);return c.toDataURL('image/webp',.81)})
 for(const chunk of img.match(/.{1,3000}/g))console.log('Atlas '+chunk)
 await page.locator('.cxLevels button').last().click()
 await info('Research')
 await page.locator('.cxNav button').nth(1).click()
 await info('Quiz')
 await page.locator('.cxNav button').first().click()
 await page.locator('.cxNav button').last().click()
 await info('Compare')
})
