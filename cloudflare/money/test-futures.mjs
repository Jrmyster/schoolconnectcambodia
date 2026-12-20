// Run with node cloudflare/money/test-futures.mjs, no browser or network needed.
import assert from 'node:assert/strict'
import vm from 'node:vm'
import fs from 'node:fs'
import {moneyData} from './build.mjs'
const modules=['base','catalog','city','policies','meaning','civ-model','atlas-relief','atlas-engine','machines','tech-landscape','tech-district','tech-lab','atlas-city','atlas-view','atlas-activities','civ-render','civ-game','challenges']
const src=modules.map(n=>fs.readFileSync(new URL('./futures/'+n+'.js',import.meta.url),'utf8')).join('\n')
for (const lang of ['en','km']){
 const html=moneyData[lang]
 assert(html.indexOf('id="futures"')>html.indexOf('id="quiz"'))
 assert(html.indexOf('bfiworldgame.com')>html.indexOf('id="futures"'))
 assert(html.includes('computing-automation-next-v1.js'))
 assert(html.includes('id="cgLink" href="#future-game"'))
 assert(html.includes(lang==='km'?'របៀបលេង':'How to play'))
 assert(html.indexOf('id="civGuide"')>html.indexOf('id="fxQuestion"'))
 assert(html.indexOf('id="civGuide"')<html.indexOf('id="fxPanel"'))
 const root={dataset:{},querySelector:()=>({})}
 const document={documentElement:{lang},getElementById:()=>root,querySelector:()=>({})}
 vm.runInNewContext(src+`
  const PI=Math.PI,T=2*PI,sin=Math.sin,cos=Math.cos
  let scene,output,yaw,zoom,clock=1,paused=false
  view=(...args)=>output=args.join(' ')
  assert.equal(stages.length,6)
  assert.equal(tech.length,15)
  assert.equal(inventions.length,11)
  assert.equal(inventionStatus.length,11)
  for(let i=0;i<11;i++){
   assert.equal(inventions[i].length,5)
   const [city,j]=inventionViews[i]
   assert(technologyRoutes(city)[j]||i===4)
   const drawings=[false,true].map(on=>{
    const m=atlasMesh(false)
    experimentModel(m,i,2.61,on,2.61)
    const v=m.data()
    assert(v.length>1000&&v.every(Number.isFinite))
    return v
   })
   assert.notDeepEqual(drawings[0],drawings[1])
  }
  assert.equal(industry.length,10)
  assert.equal(worlds.length,6)
  assert.equal(models.length,10)
  assert.equal(ideas.length,16)
  assert.equal(events.length,10)
  assert.equal(projects.length,30)
  assert.equal(civEffects.length,30)
  assert.equal(places.length,6)
  for(let j=0;j<10;j++){
   const outcomes=new Set()
   for(let k=0;k<3;k++){
    let moves=[...Array(j).fill(1),k],d=civState(moves)
    assert.equal(d.builds.at(-1),j*3+k)
    assert.equal(d.year,yearsGame[j+1])
    assert(d.local.every(n=>n>=0&&n<=100))
    assert(d.econ.every(Number.isFinite))
    outcomes.add(d.econ.join('/'))
   }
   assert.equal(outcomes.size,3)
  }
  assert.equal(indicators.length,11)
  assert.equal(hazards.length,9)
  assert.equal(safeguards.length,10)
  for(const x of [tasks,checks])assert(x.length===6&&x.every(r=>r.length===4))
  const display=fn=>{
   handlers=[];output=''
   fn()
   assert(output.length>50&&!/undefined|NaN|Infinity/.test(output))
  }
  for(L=0;L<4;L++){
   assert.equal(survey.length,6)
   for(let i=0;i<6;i++){
    assert.equal(survey[i].length,7)
    assert(Array.from({length:8},(_,k)=>k).some(k=>[true,false].every(r=>evaluateDistrict(i,k,r).ok)))
    assert(!evaluateDistrict(i,7,false).ok)
    assert(!evaluateDistrict(i,0,false).ok)
    assert(!/undefined|NaN/.test(missionUI(i)))
   }
   for(tab=0;tab<6;tab++)for(sub=0;sub<tabs[tab].length;sub++)
    display([cityLab,worldsLab,shareLab,riskLab,spaceLab,gameLab][tab])
   tab=5;sub=0
   for(const [target,moves] of ['0201110010','2001201121','1222221100'].entries()){
    games[L]={target,moves:moves.split('').map(Number),previous:[]}
    display(gameLab)
    assert(output.includes(t('Goal reached','សម្រេចគោលដៅ')))
    const results=playState(games[L].moves)
    assert.equal(results.rows.length,10)
    assert.equal(results.rows[9][0],2100)
    assert(results.score.every(x=>x>=30&&x<=100))
   }
  }
  for(const row of presets){
   const e=economy(row,100,12)
   assert(e.values.every(Number.isFinite))
   assert.equal(e.trend.length,11)
   assert(row[0]+row[1]<=100)
  }
 })()`,{document,assert,clearInterval})
 console.log(lang,'passed all 4 levels, 10 economies and 3 winning game strategies')
}
