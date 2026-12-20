import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {curriculum} from '../computing/knowledge/build.mjs'
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8'),table=f=>read(f).trim().split('\n').map(s=>s.split('|'))
const catalog=[0,207].flatMap(n=>JSON.parse(read('catalog'+n+'.json')))
const steps=curriculum.steps.slice()
for(let [i,...r] of table('cases.txt'))steps[i]=r.map(z=>[z])
curriculum.cases.forEach((r,i)=>{assert(catalog[i+307][0].endsWith('/'+r[0]));steps[307+i]=[[r[4],r[5]],[r[8],r[9]],[r[6]]]})
const clusters=[0,8,0,1,1,7,11,3,2,0,2,13,15,6,3,15,10,8,9,0,0,4,10,2,14,14,8,8,8,8,8,6,8,8,2,0,1,1,1,2,4,4,1,1,1,1,1,1,1,6,1]
const maps=Object.fromEntries(read('scenes.txt').trim().split('\n').map(s=>{const [i,...items]=s.split(' ');return [i,items]}))
const backdrop="const story=(()=>{\n"+read('../studio/models.js').split(' const objs=row.scene')[0]+read('story.js')+'\nreturn render})()\n'
const pack={maps,catalog,steps,subjects:table('subjects'),clusters,css:read('style.css')}
const common=read('laws.js')+'\n'+read('rules.js')+'\n'
const engine=read('engine.js').replace('/*PAINT*/',()=>read('paint.js').replace('/*GEOMETRY*/',()=>read('geometry.js'))).replace('/*PLOT*/',()=>read('plot.js'))
export const progression=";(()=>{'use strict';\nconst {maps,catalog,steps,subjects,clusters,css}="+JSON.stringify(pack)+'\n'+common+backdrop+engine+'\n'+read('river.js')+'\n'+read('access.js').replace('/*LAKECSS*/',()=>JSON.stringify(read('access.css')))+'\n'+read('darwin.js').replace('/*BOOK*/',()=>JSON.stringify(read('origin.webp.b64').trim()))+'\n'+read('mount.js')+'\n})()'
new vm.Script(progression)
const keys=vm.runInNewContext(common+'Object.keys(custom).map(Number)')
assert.equal(catalog.length,406)
assert.equal(clusters.length,51)
catalog.forEach((r,i)=>assert(r.length===8&&(steps[i]?.length===3&&maps[i]?.length===3||keys.includes(i)||r[0].endsWith('/lab')),i+' '+r[1]))
const paths=JSON.parse(read('../studio/routes.json')).slice(0,304).map(r=>r[0])
export const boot=`;(()=>{
 if(window.sccTierLoad)return
 const legacy=${JSON.stringify(paths)},games=${JSON.stringify(catalog.map(r=>r[0]).filter(x=>!x.includes('#')))}
 let busy=false
 function check(){
  const path=location.pathname.replace(/[/]$/,''),n=legacy.indexOf(path+location.hash)+1||legacy.indexOf(path)+1
  const old=document.querySelector('#sccLevelsClassic')
  if(old&&old.dataset.track!==String(n))old.remove()
  if(n&&!old?.isConnected){
   const title=document.querySelector('main')
   if(title){
    const a=document.createElement('a');a.id='sccLevelsClassic';a.href='/#lab3-'+n;a.textContent=document.documentElement.lang==='km'?'◈  3D · ៤ កម្រិត':'◈  3D lab · Four levels'
    a.style.cssText='display:inline-block;margin:8px 0;padding:12px 17px;border-radius:14px;background:#104b43;color:#ffe198;font:bold 16px/1.5 system-ui'
    a.dataset.track=n;title.prepend(a)
   }
  }
  if(busy||!(/^#(learn[/]|inquiry[/]|arcade[/]|race|light|fractions|pendulum|flight|waves|titration|matter[/]|reactions|instruments|periodic)/.test(location.hash)||games.includes(path)||path==='/scc-study/computing'))return
  busy=true
  const script=document.createElement('script');script.src='/scc-study/computing-levels-v2.js'
  script.onerror=()=>{busy=false;script.remove()}
  document.head.append(script)
 }
 window.sccTierLoad=check
 addEventListener('hashchange',check);addEventListener('pageshow',check);addEventListener('popstate',check)
 if(location.pathname!=='/'&&!location.pathname.startsWith('/scc-study/')){
  let last,queued
  new MutationObserver(()=>{if(!queued&&(last!==location.href||!document.querySelector('#sccLevelsClassic')&&legacy.includes(location.pathname))){queued=requestAnimationFrame(()=>{queued=0;last=location.href;check()})}}).observe(document.body,{subtree:true,childList:true})
 }
 check();setTimeout(check,800);setTimeout(check,3000)
})()`
new vm.Script(boot)
console.log(keys.length+16,'numeric,',390-keys.length,'reasoning')
