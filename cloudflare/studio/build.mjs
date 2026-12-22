import {attachQuestions} from './bank.mjs'
import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')
const data=JSON.parse(read('data.json')),routes=JSON.parse(read('routes.json')), groups=JSON.parse(read('groups.json'))
const trials=read('experiments.txt').trim().split(/\r?\n/)
assert.equal(data.length,353)
assert.equal(new Set(routes.map(x=>x[0])).size,353)
assert.equal(new Set(data.map(r=>r.scene)).size,353)
assert.equal(trials.length,data.length)
let count=0,tries=0,solutions={}
for(const r of data){
 const n=r.id,raw=trials[n-1],id=raw.split(' ')[0]
 assert.equal(+id,n)
 ;[r.path,r.kh]=routes[n-1]
 assert(r.path&&r.kh&&groups[r.cat])
 const fields=raw.slice(id.length+1).split('|')
 let q=fields.shift()
 if(q[0]==='#'){
  r.task=q.slice(1)
  r.why=fields.pop().trim()
  let check=fields.pop();r.unit=fields.pop()
  const expr=fields.pop()
  r.controls=fields.map(l=>{const [name,min,max,start,step]=l.split(',');assert(+min<=+start&&+max>=+start&&name);return {name,min:+min,max:+max,start:+start,step:+step||1}})
  assert([1,2].includes(r.controls.length))
  r.calculate='@calc(a,b)=>{const v='+expr+';return [v,'+check+']}@end'
  const fn=vm.runInNewContext(r.calculate.slice(5,-4))
  function vals({min,max,step}){return Array.from({length:Math.round((max-min)/step)+1},(_,i)=>Number((min+i*step).toFixed(6)))}
  const [x,y]=r.controls
  const best=[]
  for(let a of vals(x))for(let b of (y?vals(y):[0])){
   const [v,win]=fn(a,b)
   assert(Number.isFinite(v)&&typeof win==='boolean',String(n))
   tries++;if(win)best.push([a,b])
  }
  assert(best.length>0,'unsolvable lab '+n)
  if(fn(x.start,y?.start??0)[1]){console.log('start wins',n);x.start=vals(x).find(a=>!fn(a,y?.start??0)[1]);assert(x.start!=null)}
  solutions[n]=best[0];count++
 }else{
  r.order=q[0]==='>';r.task=r.order?q.slice(1):q
  r.choices=fields.map(f=>{const j=f.indexOf('=');assert(j>0&&j<f.length-1,n+' '+f);return [f.slice(0,j),f.slice(j+1)]})
  assert(r.choices.length>=3&&r.choices.length<=4)
 }
}
console.log(count+' quantitative labs, '+tries+' states, '+data.filter(x=>x.order).length+' sequences, '+data.filter(x=>x.choices&&!x.order).length+' decision activities')
attachQuestions(data)
const code=JSON.stringify(data).replace(/"@calc([^"]+)@end"/g,'$1')
export const studio=read('app.js').replace('/*TIERS*/',()=>read('tiers.js')).replace('/*CONTROLS*/',()=>read('controls.js')).replace('/*MODELS*/',()=>read('models.js')).replace('/*DATA*/',()=>code).replace('/*GROUPS*/',()=>JSON.stringify(groups)).replace('/*STYLE*/',()=>JSON.stringify(read('style.css')))
export const opener=read('loader.js').replace('/*ROUTES*/',()=>JSON.stringify(routes.map(a=>a[0])))
new vm.Script(studio)
new vm.Script(opener)
if(process.argv.includes('--qa'))fs.writeFileSync(new URL('../../qa/solutions.json',import.meta.url),JSON.stringify(solutions))

