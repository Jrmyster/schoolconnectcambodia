import {test,expect} from '@playwright/test'
import {deflateRawSync} from 'node:zlib'
test('Map data and lesson layout',async({page})=>{
 test.setTimeout(90000)
 await page.goto('https://schoolconnectcambodia.com/#learn/earth/geology')
 await expect(page.locator('.courses .cxNav')).toBeVisible()
 await page.waitForTimeout(1500)
 console.log('Content',await page.locator('.courses').innerText().then(s=>s.slice(0,2000)))
 console.log('Tree',await page.evaluate(()=>Array.from(document.querySelectorAll('.courses *')).filter(e=>e.tagName!=='path'&&e.tagName!=='svg').slice(0,125).map(e=>[e.tagName,e.className,e.parentElement.className,(e.firstChild?.nodeType===3?e.firstChild.textContent:'').slice(0,40)].join(' '))))
 for(const u of ['https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson','https://cdn.jsdelivr.net/gh/vasturiano/three-globe@fe672d0d5cd1c501966e64eeb8014c3e1374ed76/example/img/earth-blue-marble.jpg','https://raw.githubusercontent.com/vasTURiano/three-globe/fe672d0d5cd1c501966e64eeb8014c3e1374ed76/example/img/earth-blue-marble.jpg']){
  console.log('feed',u,await page.evaluate(async u=>{try{let r=await fetch(u,{signal:AbortSignal.timeout(8500)});if(u.endsWith('json')){const j=await r.json();return [r.status,j.metadata?.count,j.metadata?.generated,Date.now(),j.features?.[0]?.properties?.title]}let b=await r.blob();let img=await createImageBitmap(b);return [r.status,b.size,img.width,img.height]}catch(e){return e.message}},u))
 }
 const get=async name=>{let r=await fetch('https://raw.githubusercontent.com/fraxen/tectonicplates/339b0c56563c118307b1f4542703047f5f698fae/GeoJSON/PB2002_'+name+'.json');return (await r.json()).features}
 const plates=await get('plates'),steps=await get('steps')
 const names=Object.fromEntries(plates.map(e=>[e.properties.Code,e.properties.PlateName]))
 console.log('Source',steps.length,names,[...new Set(steps.map(e=>e.properties.STEPCLASS))], [...new Set(steps.map(e=>e.properties.PLATEBOUND))].join(' '))
 const rows=steps.map(({properties:p})=>[p.PLATEBOUND,p.STEPCLASS,...[p.STARTLONG,p.STARTLAT,p.FINALLONG,p.FINALLAT].map(v=>Math.round(v*1000))])
 const data=deflateRawSync(Buffer.from(JSON.stringify({names,rows}))).toString('base64')
 for(const chunk of data.match(/.{1,3000}/g)) console.log('PBdata '+chunk)
})
