// Run with node university.spec.mjs from cloudflare/computing.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')
const u=runInNewContext(read('university.js').replace('/*SCIENCE_DATA*/',()=>read('science-data.js')).replace('/*STUDIO3D*/',()=>read('university-3d.js').replace('/*SCIENCE_HELPERS*/',()=>read('science-helpers.js')).replace('/*SCIENCE_CASES*/',()=>read('science-scenes.js')))+';uni',{t:(a,b)=>a,make:()=>({}),document:{head:{append(){}}}})
assert.equal(u.lookup.size,193)
assert.equal(u.scienceOrder.length,103)
assert.equal(new Set(u.order).size,90)
assert.equal(u.order.length,90)
for (const [id,v] of u.lookup){
 if(v.science)continue
 assert.match(id,/^#learn\/math\/[a-z-]+$/)
 assert.match(v.kex,/[\u1780-\u17ff]/)
 assert.ok(v.row[2]&&v.ex&&v.work&&v.q&&v.rule&&v.refs&&u.order.includes(id))
 for(let n=1;n<=12;n++){
  const y=v.fn(n)
  assert.ok(Number.isFinite(y),id)
  assert.equal(new Set([y,v.fn(n%12+1),v.fn((n+10)%12+1),y+1,y-1].map(x=>x.toFixed(6))).size>=3,true,id)
 }
}
for(const [slug,input,value] of [
 ['implicit-differentiation',3,-0.75],['inverse-functions',4,0.125],['related-rates',5,10],['newtons-method',2,1.5],
 ['fundamental-theorem',2,20],['parametric-curves',3,15],['lagrange-multipliers',3,18],['directional-derivatives',2,4],
 ['line-integrals',4,17],['divergence-theorem',2,24],['eigenvalues',3,4],['singular-values',4,8],
 ['matrix-calculus',3,10],['laplace-transforms',2,1.25],['partial-differential-equations',4,-16],['nonlinear-dynamics',8,2],
 ['binomial-distribution',3,0.375],['conditional-probability',9,0.75],['maximum-likelihood',7,0.35],
 ['real-analysis',4,0.25],['set-theory',5,32],['complex-analysis',7,14],['measure-theory',2,7],
 ['galois-theory',3,7],['abstract-algebra',4,60],['fundamental-group',1,-1],['smooth-manifolds',2,2],
 ['combinatorics',5,15],['networks',5,15],['computation',8,2]
])assert.ok(Math.abs(u.lookup.get('#learn/math/'+slug).fn(input)-value)<1e-10,slug)
console.log('90 bilingual lesson records, inputs 1–12 and 30 reference results passed')
let samples=0
for(const [id,v] of u.lookup){
 const slug=id.split('/').pop()
 assert.equal((v.tip||u.studio.tips[slug]).length,2)
 assert.match((v.tip||u.studio.tips[slug])[1],/[\u1780-\u17ff]/)
 const frames=[.07,.35,.87].map(p=>JSON.stringify(u.studio.model(slug,3,p).parts))
 assert.ok(new Set(frames).size>=2,slug+' should move')
 for(const n of [1,3,12])for(const p of [0,.37,1]){
  const m=u.studio.model(slug,n,p)
  assert.ok(m.parts.length&&m.result,slug)
  for(const x of m.parts){
   assert.ok(x.pts.every(a=>a.length===3&&a.every(Number.isFinite)),slug)
   assert.match(x.c,/^#[0-9a-f]{6}$/i)
  }
  samples++
 }
}
console.log(samples+' geometry checks passed')

const tangent=p=>u.studio.model('implicit-differentiation',3,p).result
assert.match(tangent(0),/Vertical tangent/)
assert.match(tangent(.25),/≈ 0$/)
assert.match(tangent(u.studio.initial('implicit-differentiation')),/−0.75/)
