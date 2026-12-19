// Run from this directory using @playwright/test with Chromium installed.
// Defaults to the isolated preview. Set SCC_LIVE=1 to check production.
import { test, expect } from '@playwright/test'
import {readFileSync} from 'node:fs'
const db=JSON.parse(readFileSync(new URL('./subjects.json',import.meta.url)))
const origin='https://schoolconnectcambodia.com'
const live=process.env.SCC_LIVE==='1'
const base=origin+(live?'/':'/scc-study/computing-preview')
const cs=origin+'/scc-study/computing'+(live?'':'-pilot')
for(const width of [1366,390,360]){
 test.describe('Navigation at '+width,()=>{
  test.use({viewport:{width,height:844}})
  test.beforeEach(async({page})=>{
   await page.goto(base)
   await expect(page.locator('.scNav')).toBeVisible()
  })
  test('Home, language, link target and quizzes',async({page})=>{
   await expect(page.locator('a[href*="gofundme.com"]')).toHaveCount(1)
   await expect(page.locator('.scNav a[href="#subjects"]')).toBeVisible()
   for(let query of ['transistor','ត្រង់ស៊ីស្ទ័រ','transsistor']){
    await page.locator('.lookup input').fill(query)
    await expect(page.locator('.scPopup a').first()).toHaveAttribute('href',/computing.*#mos$/)
    await expect(page.locator('.scPopup a').first()).toBeVisible()
   }
   await page.locator('.scPopup a').first().click()
   await expect(page.locator('#status')).toContainText('nMOS')
   await page.goto(cs+'?lang=km#lesson-3')
   await expect(page.locator('#lessonTitle')).toHaveText(/[ក-៿]/)
   await expect(page.locator('#lesson .levels button')).toHaveCount(4)
   await expect(page.locator('#quiz fieldset')).toHaveCount(2)
   await expect(page.locator('#studyWorld')).toBeVisible()
   await page.locator('#lesson [data-action=close]').click()
   await expect(page.locator('.brand')).toHaveAttribute('href',live?'/':'/scc-study/computing-preview')
   await expect(page.locator('#cards a')).toHaveCount(22)
  })
  test('Subject indexes and visible media',async({page})=>{
   test.setTimeout(150000)
   await page.locator('.scNav a[href="#subjects"]').click()
   await expect(page.locator('.cxCard')).toHaveCount(16)
   await expect(page.locator('[data-scc-computing-link]')).toBeHidden()
   for(let i=0;i<db.subjects.length;i++){
    const id=db.subjects[i][0]
    await page.goto(base+id)
    await expect(page.locator('#scGuide > .scGuide')).toBeVisible()
    await expect(page.locator('.cxTopics a')).toHaveCount(db.topics[i].length-1)
    const refs=await page.locator('.cxTopics a,.cxLabLink').evaluateAll(el=>el.map(a=>a.getAttribute('href')))
    expect(refs.sort()).toEqual(db.topics[i].map(a=>a[0]).sort())
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
    await expect.poll(()=>page.locator('main img:visible').evaluateAll(images=>images.filter(i=>i.complete&&!i.naturalWidth).length)).toBe(0)
   }
  })
  test('Existing labs, language and games remain available',async({page})=>{
   await page.locator('.language:visible').first().click()
   await expect(page.locator('.scNav')).toContainText('រៀន')
   await page.locator('.language:visible').first().click()
   for(const [hash,text] of [['#learn/math/trigonometry','Unit circle'],['#learn/computing/lab','Binary register'],['#titration','Unknown sample'],['#arcade','Angkor Spelling Bee'],['#race','Mekong Math Race']]){
    await page.goto(base+hash)
    await expect(page.locator('main')).toContainText(text)
   }
   await page.goto(origin+'/login')
   await expect(page.locator('body')).toContainText('School & Student Portal')
  })
 })
}
test('Legacy local links do not disappear or redirect to the old homepage',async({request})=>{
 test.setTimeout(150000)
 for(const [path] of [...db.games,['/needs'],['/login'],['/school-inbox'],['/exam-prep']]){
  if(!path.startsWith('/'))continue
  const res=await request.get(origin+path,{timeout:15000})
  expect(new URL(res.url()).pathname,path).not.toBe('/')
  expect([200,401,403],path).toContain(res.status())
 }
})


for(const width of [1366,390,360]){
 test('DNA lab and expression sequence at '+width,async({browser})=>{
  const page=await browser.newPage({viewport:{width,height:844}})
  await page.goto(base+'#learn/life/molecular-biology')
  const lab=page.locator('#dna-lab')
  await expect(lab.locator('svg')).toBeVisible()
  await expect(lab.locator('svg')).toContainText('Sugar')
  const tab=async n=>lab.locator('[data-bio="tab'+n+'"]').click()
  for(const [i,label] of ['Inside a cell','DNA double helix','One nucleotide','Transcription','Translation'].entries()){
   await tab(i)
   await expect(lab.locator('h3')).toHaveText(label)
   await expect(lab.locator('svg')).toBeVisible()
   if(i===1){
     const svg=lab.locator('svg')
     await svg.scrollIntoViewIfNeeded()
     const box=await svg.boundingBox(), before=await svg.innerHTML()
     const center=[box.x+box.width/2,box.y+box.height/2]
     await page.mouse.move(...center)
     await page.mouse.down()
     await page.mouse.move(center[0]+35,center[1],{steps:4})
     await page.mouse.up()
     expect(await svg.innerHTML()===before).toBeFalsy()
     await svg.click({position:{x:box.width/2,y:box.height*59/520}})
     await expect(lab.locator('output')).toHaveText('Pair 1 / 18')
   }
   await expect(lab.locator('button[data-bio=answerYes]')).toHaveCount(1)
   await lab.locator('button[data-bio=answerYes]').click()
   await expect(lab.locator('.feedback')).toContainText('Correct')
   await lab.locator('input[type=range]').press('End')
   if(i===3)await expect(lab.locator('.seq')).toContainText('AUG GCU UUC AAG GGU UAA')
   if(i===4)await expect(lab.locator('svg')).toContainText('Met – Ala – Phe – Lys – Gly')
   expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
  }
  await page.locator('.language:visible').first().click()
  await expect(lab.locator('h2')).toContainText('ប្រូតេអ៊ីន')
  await page.close()
 })
}


const checkedResources={
  "/disaster-prep": [
    [
      "http://ffw.mrcmekong.org/",
      "https://www.mrcmekong.org/flood-and-drought-forecasting/"
    ],
    [
      "https://ncdm.gov.kh/",
      "https://cambodia.peopleinneed.net/en/ews1294-alerts-for-all-13441gp"
    ]
  ],
  "/charities": [
    [
      "https://www.egets.com.kh/",
      "https://play.google.com/store/apps/details?hl=en&id=com.egets.takeaways"
    ],
    [
      "https://www.sabbay.com/",
      "https://www.thefairtradevillage.com/"
    ]
  ],
  "/launchpad": [
    ["https://kh.usembassy.gov/education-culture/fulbright-program/","https://kh.usembassy.gov/fulbright-foreign-student-program/"],
    [
      "https://www.kh.emb-japan.go.jp/itpr_en/jis_mext.html",
      "https://www.kh.emb-japan.go.jp/itpr_en/11_000001_01278.html"
    ]
  ]
}
for(const width of [1366,390,360]){
 test('Public resources and legacy Biology at '+width,async({browser})=>{
   test.setTimeout(90000)
   const page=await browser.newPage({viewport:{width,height:844}})
   try{
     for(const [path,links] of Object.entries(checkedResources)){
       await page.goto(origin+path)
       for(const [before,after] of links){
         await expect(page.locator('a[href="'+after+'"]').first()).toBeVisible()
         await expect(page.locator('a[href="'+before+'"]')).toHaveCount(0)
         if(path!='/launchpad'){
           // Reproduce an earlier cached module repainting the outdated href.
           await page.locator('a[href="'+after+'"]').first().evaluate((a,href)=>a.href=href,before)
           await expect(page.locator('a[href="'+after+'"]').first()).toBeVisible()
           await expect(page.locator('a[href="'+before+'"]')).toHaveCount(0)
         }
       }
       expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
     }
     await page.goto(origin+'/biology')
     const lab=page.locator('#dna-lab')
     await lab.locator('[data-bio="tab2"]').click()
     await expect(lab.locator('svg')).toContainText('Phosphate')
     await expect(lab.locator('h3')).toHaveText('One nucleotide')
     expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
   }finally{await page.close()}
 })
}
