import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
const html=readFileSync('../../artifacts/chuy-sala/public/computing.html','utf8')
const js=html.split('<script>')[1].split('</script>')[0]
new vm.Script(js)
const data=js.slice(0,js.indexOf('// Orthographic'))
const mos=js.match(/function mos\(\).*$/m)[0]
const seq=js.slice(js.indexOf('const flows='),js.indexOf('function route'))
const {courses,flows,group}=vm.runInNewContext(data+seq+';({courses,flows,group})')
assert.equal(courses.length,22)
assert.deepEqual([0,1,2,3,4].map(n=>courses.filter((_,i)=>group(i)===n).length),[4,6,3,7,2])
for (let c of courses){
 for(let i of [0,2,3,4,6])assert.match(c[i],/\|.*[ក-៿]/)
 assert.equal(new Set(c[5]).size,3)
}
assert.equal(flows[0].length,5)
assert.equal(flows[1].length,4)
for(let flow of flows)for(let [a,b,title,detail] of flow){
 assert.ok(a!==b&&a>=0&&b>=0&&a<5&&b<5);assert.ok(title.includes('|')&&detail.includes('|'))
}
const current=vm.runInNewContext('(gate,drain)=>{'+mos+';return mos().current}')
for(let v=0;v<34;v++){
 let last=0
 for(let d=0;d<34;d++){
 let i=current(v/10,d/10)
 assert.ok(Number.isFinite(i)&&i>=last-1e-8)
 if(v<=10||!d)assert.equal(i,0)
 if(d>=v-10)assert.ok(Math.abs(i-Math.max(0,v/10-1)**2)<1e-8)
 last=i
 }}
assert.equal(current(2,1),1)
assert.equal(current(2,.5),.75)
assert.match(html,/data:image\/webp;base64,UklG/)
assert.ok(!html.includes('/*MODEL*/'))
console.log('Passed: JS parse, artwork, 22 bilingual lessons, 9 transfer stages, 1,156 voltage pairs.')

const study=js.slice(js.indexOf('const levelName='),js.indexOf('function drawStudy'))
const models=js.slice(js.indexOf('const tiers='),js.indexOf('const $=s=>'))
const stub={window:{devicePixelRatio:1},load:(k,d)=>d,clamp:(v,a,b)=>Math.max(a,Math.min(v,b)),tx:x=>x.split('|')[0]}
const sim=vm.runInNewContext([data,models,study,';({labs,depth,scene,trial,scenario})'].join('\n'),stub)
assert.equal(sim.labs.length,22)
assert.equal(sim.depth.length,22)
const drawStub=new Proxy({createRadialGradient:()=>({addColorStop(){}}),measureText:t=>({width:t.length*7})},{get:(o,p)=>o[p]||((...args)=>{for(let x of args)if(typeof x==='number')assert.ok(Number.isFinite(x))})})
let scenes=0,quizCases=0
for(let i=0;i<22;i++){
 let [title,la,minA,maxA,lb,minB,maxB,m,fn,f,guide]=sim.labs[i]
 assert.equal(sim.depth[i].length,3)
 for(let x of [title,la,lb,m,guide])assert.match(x,/\|.*[ក-៿]/)
 for(let r of sim.depth[i]){
  assert.equal(r.length,5)
  for(let t of r.slice(0,2))assert.match(t,/\|.*[ក-៿]/)
  assert.equal(new Set(r.slice(2)).size,3)
 }
 let initial=new Set()
 for(let lv=0;lv<4;lv++)for(let round=0;round<8;round++){
  let k=sim.trial(i,lv,round)
  if(!round)initial.add(k.a+'-'+k.b)
  assert.equal(new Set(k.answers).size,3,i+' / '+lv+' / '+JSON.stringify(k))
  assert.equal(k.answers[0],String(Math.round(fn(k.a,k.b)*100)/100))
  quizCases++
 }
 assert.equal(initial.size,4,'duplicate transfer item in '+i)
 for(let a=minA;a<=maxA;a++)for(let b=minB;b<=maxB;b++){
  let v=fn(a,b);assert.ok(Number.isFinite(v))
  for(let ph of [0,.51,.999]){
   sim.scene({getContext:()=>drawStub,clientWidth:340,clientHeight:285},i,a,b,ph,ph*2-1,.57,1)
   scenes++
  }
 }
}
console.log('Passed: 88 level quizzes, '+quizCases+' question variants checked and '+scenes+' model evaluations across all input pairs.')

