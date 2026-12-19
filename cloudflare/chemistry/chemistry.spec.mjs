import {test,expect} from '@playwright/test'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('chemistry.js',import.meta.url),'utf8')
const links=JSON.parse(source.match(/^const directory=(.*)$/m)[1])
const root='https://schoolconnectcambodia.com/'
for(const width of [1366,390,360])test('Three chemistry labs at '+width,async({browser})=>{
 test.setTimeout(120000)
 const page=await browser.newPage({viewport:{width,height:844},serviceWorkers:'block'})
 const errors=[]
 page.on('pageerror',e=>errors.push(String(e).slice(0,100)))
 if(process.env.SCC_CANDIDATE==='1')await page.route('**/computing-nav-r*.js',async route=>{
   const response=await route.fetch()
   const base=await response.text()
   if(base.includes('scc-chem-setup'))return route.fulfill({response})
   const body=base.replace('const labList=[','const labList=[...'+JSON.stringify(links)+',')+'\n'+source
   await route.fulfill({response,body})
 })
 const lab=page.locator('#scc-labs')
 const action=id=>lab.locator('[data-do="'+id+'"]')
 const size=async()=>expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2)
 const cards=page.locator('#scc-lab-links a')
 await page.goto(root+'#chemistry')
 await expect(cards).toHaveCount(3)
 await size()
 await cards.first().click()
 await expect(lab.locator('canvas')).toBeVisible()
 await expect(lab.locator('#values')).toContainText('3.74 kJ/mol')
 await action('pause').click();await action('turn').click()
 await lab.locator('#temp').press('End')
 await expect(lab.locator('#values')).toContainText('11.22 kJ/mol')
 await lab.locator('#vol').press('Home')
 await lab.locator('#gas').selectOption('0')
 await action('reset').click()
 await size()
 await lab.locator('nav a').nth(1).click()
 await expect(lab.locator('#rx option')).toHaveCount(70)
 await size()
 const solved=await lab.evaluate(host=>{
  const ui=host.shadowRoot,s=ui.querySelector('#rx')
  for(let i=0;i<70;i++){
   s.value=i;s.dispatchEvent(new Event('change'))
   const choices=[...ui.querySelectorAll('.pick')]
   if(new Set(choices.map(c=>c.innerText)).size!==3)throw Error('Choice '+i)
   for(let a of choices){a.click();if(ui.querySelector('.pick.on'))break}
   if(!ui.querySelector('.pick.on')||ui.querySelector('.molecule').innerText.includes('?'))throw Error('Answer '+i)
  }
  return ui.querySelector('#example small').innerText
 })
 expect(solved).toContain('70 / 70')
 await action('lang').click()
 await expect(lab.locator('h1')).toContainText('ប្រតិកម្ម')
 await lab.locator('#search').fill('Aldol')
 await expect(lab.locator('#rx option')).toHaveCount(2)
 await lab.locator('nav a').nth(2).click()
 await expect(lab.locator('#inst option')).toHaveCount(20)
 await expect(lab.locator('h1')).toContainText('ឧបករណ៍')
 await size()
 await action('lang').click()
 for(let i=0;i<20;i++){
  await lab.locator('#inst').selectOption(String(i))
  await action('pin').click()
  await lab.locator('#parameter').press('End')
  await expect(lab.locator('.stat')).toHaveCount(2)
  expect(await lab.locator('.chart').evaluate(el=>/NaN|undefined|Infinity/.test(el.outerHTML))).toBeFalsy()
  await size()
 }
 await lab.locator('.back').click()
 await expect(cards).toHaveCount(3)
 await expect(lab).toHaveCount(0)
 await page.goto(root+'#learn/physical/organic-chemistry')
 await expect(cards).toHaveCount(3)
 await page.goto(root)
 await page.locator('.lookup input').fill('HPLC')
 await expect(page.locator('.scPopup a').first()).toHaveAttribute('href','#instruments')
 for(let [id,title] of links){
   await page.goto(root+id)
   await page.reload()
   await expect(lab.locator('h1')).toHaveText(title)
   await size()
 }
 await page.goto(root+'#titration')
 await expect(page.locator('main')).toContainText('Unknown sample')
 await expect(lab).toHaveCount(0)
 expect(errors).toEqual([])
 await page.close()
})
