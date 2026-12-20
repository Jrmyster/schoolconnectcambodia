import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import worker from './worker.mjs'
const req=async(path,env={})=>worker.fetch(new Request('https://schoolconnectcambodia.com'+path),env)
const staged=await (await req('/scc-study/computing-preview',{LEARNING:{fetch:async()=>new Response('<head></head>',{headers:{'Content-Type':'text/html'}})}})).text()
const asset=staged.match(/src="([^"]*computing-dna-v\d+.js)"/)[1]
const code=await (await req(asset)).text()
new vm.Script(code)
const snippet=code.slice(code.indexOf('const dna='),code.indexOf('let ui'))
const model=vm.runInNewContext(snippet+';({dna,template,rna,chain,draw:(i,j,k)=>{lang=k;stage=i;pos=j;return [cell,helix,nucleotide,transcription,translation][i]()+note()+data()}})')
assert.equal(model.template,'TACCGAAAGTTCCC AATT'.replace(' ',''))
assert.equal(model.rna,'AUGGCUUUCAAGGGUUAA')
assert.equal(model.chain.join(' '),'Met Ala Phe Lys Gly Stop')
let frames=0
for(let i=0;i<5;i++)for(let j=0;j<[4,18,18,19,7][i];j++)for(const k of [false,true]){
 const out=model.draw(i,j,k)
 assert.doesNotMatch(out,/NaN|undefined|Infinity/)
 if(k)assert.match(out,/[ក-៿]/)
 frames++
}
const env={LEGACY:{fetch:async url=>new Response('<html><head></head><body><div id="root"></div></body></html>',{headers:{'Content-Type':'text/html'}})}}
for(const route of ['/biology','/launchpad'])assert.ok((await (await req(route,env)).text()).includes(asset))
assert.ok(code.includes("https://www.kh.emb-japan.go.jp/itpr_en/11_000001_01278.html"))
const fixtures={"/assets/DisasterPrepPage-B9ZnIAOo.js":[["Direct links to real-time data from the Mekong River and Cambodia's National Committee for Disaster Management. Check your area before the rainy season arrives!","Explore Mekong river data and learn how flood warnings reach communities in Cambodia."],["ភ្ជាប់ដោយផ្ទាល់ទៅទិន្នន័យពេលបច្ចុប្បន្នពីច្រាំងទន្លេមេគង្គ និងគណៈកម្មាធិការជាតិគ្រប់គ្រងគ្រោះមហន្តរាយ។ ពិនិត្យតំបន់របស់អ្នក មុនពេលរដូវវស្សាមកដល់!","ស្វែងយល់ពីទិន្នន័យទន្លេមេគង្គ និងរបៀបដែលសហគមន៍នៅកម្ពុជាទទួលការព្រមានអំពីទឹកជំនន់។"],["អាជ្ញាធរផ្លូវការនៃកម្ពុជាសម្រាប់គ្រោះមហន្តរាយ — ការព្រមាន ព័ត៌មាន និងការជូនដំណឹងតាមខេត្ត។","ស្វែងយល់ពីរបៀបដែលសហគមន៍ទទួលការព្រមានអំពីព្យុះ និងទឹកជំនន់។"],["Real-time water levels at Stung Treng, Kratie, Kompong Cham, Phnom Penh, and more.","Learn how the Mekong River Commission forecasts floods and droughts."],["កម្រិតទឹកពេលបច្ចុប្បន្ននៅស្ទឹងត្រែង ក្រចេះ កំពង់ចាម ភ្នំពេញ និងកន្លែងជាច្រើនទៀត។","ស្វែងយល់ពីការព្យាករណ៍ទឹកជំនន់ និងគ្រោះរាំងស្ងួតនៅទន្លេមេគង្គ។"],["Cambodia's official disaster authority — alerts, news, and provincial warnings.","People in Need explains how communities receive storm and flood alerts."],["ឧបករណ៍តាមដានទឹកជំនន់ និងគ្រោះមហន្តរាយពេលបច្ចុប្បន្ន","ការព្យាករណ៍ទឹកជំនន់ និងការព្រមានជាមុន"],["National Committee for Disaster Management (NCDM)","EWS1294 · Cambodia’s early warning system"],["គណៈកម្មាធិការជាតិគ្រប់គ្រងគ្រោះមហន្តរាយ (NCDM)","EWS1294 · ប្រព័ន្ធប្រកាសឱ្យដឹងមុននៅកម្ពុជា"],["Real-time Flood & Disaster Trackers","Flood forecasts and early warnings"],["http://ffw.mrcmekong.org/","https://www.mrcmekong.org/flood-and-drought-forecasting/"],["ទិន្នន័យពេលបច្ចុប្បន្ន","ធនធាន"],["https://ncdm.gov.kh/","https://cambodia.peopleinneed.net/en/ews1294-alerts-for-all-13441gp"],["ទិន្នន័យបន្តផ្ទាល់","ធនធាន"],["Live Data","Resources"],["Official","Guide"],["ផ្លូវការ","មគ្គុទ្ទេសក៍"]],"/assets/CharityDirectory-ayLRlZYl.js":[["A community-driven Cambodian shopping platform celebrating local crafts, fashion, and lifestyle products.","Explore locally made Cambodian handicrafts from artisans in Siem Reap."],["A growing Cambodian e-commerce platform offering a wide range of products from local sellers and brands.","Find the E-GetS food and drink delivery app on Google Play."],["វេទិកាពាណិជ្ជកម្មឌីជីថលកម្ពុជាដែលកំពុងរីកចម្រើន ផ្តល់ជម្រើសផលិតផលចម្រុះពីអ្នកលក់ និងម៉ាកក្នុងស្រុក។","ស្វែងរកកម្មវិធីដឹកជញ្ជូនអាហារ និងភេសជ្ជៈ E-GetS នៅលើ Google Play។"],["វេទិកាទិញទំនិញតាមសហគមន៍ខ្មែរ លើកកម្ពស់សិល្បៈ ម៉ូដ និងផលិតផលរបៀបរស់នៅក្នុងស្រុក។","ស្វែងយល់ពីសិប្បកម្មខ្មែរដែលផលិតដោយសិប្បករនៅខេត្តសៀមរាប។"],["https://www.egets.com.kh/","https://play.google.com/store/apps/details?hl=en&id=com.egets.takeaways"],["https://www.sabbay.com/","https://www.thefairtradevillage.com/"],["Sabbay — ទំនិញសប្បាយ","Fair Trade Village — សិប្បកម្មខ្មែរ"],["Sabbay","Fair Trade Village"]]}
for(const [path,changes] of Object.entries(fixtures)){
 const body=JSON.stringify(changes.map(x=>x[0]))
 const expected=changes.map(x=>x[1])
 const res=await req(path,{LEGACY:{fetch:async url=>{assert.equal(url,'https://schoolconnectcambodia.com'+path);return new Response(body,{headers:{'Content-Type':'application/javascript'}})}}})
 assert.deepEqual(JSON.parse(await res.text()),expected)
}
console.log('Passed',frames,'English and Khmer DNA model states, complementary sequences, peptide and resource checks.')
for(const route of ['/disaster-prep','/charities']){
 const html=await (await req(route,env)).text()
 assert.ok(html.includes('/scc-study/computing-resources-v1.js'))
 assert.equal(html.includes(asset),false)
}
new vm.Script(await (await req('/scc-study/computing-resources-v1.js')).text())

// Verify the two selective environments and a neutral comparison for every starting mix.
const fragment=code.slice(code.indexOf('const N=12\nfunction probability'),code.indexOf('const chapters=',code.indexOf('function lightWing(')))
const mothLab=vm.runInNewContext(fragment+';({probability,offspring,lightWing})')
for(let i=0;i<=12;i++)for(let m=0;m<3;m++){
 const p=mothLab.probability(i,m)
 assert.equal(p,[2*i/(12+i),i/(24-i),i/12][m])
 assert.equal(mothLab.offspring(i,m,()=>0),i?12:0)
 assert.equal(mothLab.offspring(i,m,()=>.99999),i===12?12:0)
 for(let j=0;j<12;j++){
  assert.equal(Array.from({length:12},(_,k)=>mothLab.lightWing(k,i,j)).filter(Boolean).length,i)
 }
}
const {chapters,plates}=await import('./time/assemble.mjs')
assert.equal(chapters.length,22)
assert.deepEqual(chapters.map(r=>r[6]).filter(Boolean),['1','2','3','4','5'])
assert.ok(chapters.every(row=>row[1]&&row[2]&&row[3]&&/[ក-៿]/.test(row[4])))
assert.equal(plates.length,3)
assert.ok(plates.every(p=>code.includes(p)))
console.log('Verified 39 moth starting states, inheritance, 22 scenes, 5 extinction markers and 3 source illustrations.')
