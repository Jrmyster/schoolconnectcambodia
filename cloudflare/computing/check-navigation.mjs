import {strict as assert} from 'node:assert'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import worker from './worker.mjs'
const live=process.argv.includes('--live')
const root='https://schoolconnectcambodia.com'
const fetchPage=async(path,method='GET')=>worker.fetch(new Request(root+path,{method}),{LEARNING:{fetch:async()=>new Response('<html><head></head><body><main>SCC</main></body></html>',{headers:{'Content-Type':'text/html'}})}})
let asset
for(const path of ['/','/scc-study/computing','/scc-study/computing-preview','/scc-study/computing-pilot']){
 const res=await fetchPage(path)
 assert.equal(res.status,200)
 const html=await res.text()
 const scripts=[...html.matchAll(/src="(\/scc-study\/computing-nav-r\d+.js)"( data-trial)?( data-biology)?/g)]
 const staged=path.endsWith('preview')||path.endsWith('pilot')
 assert.equal(scripts.length,Number(live||staged))
 if(scripts.length){assert.equal(!!scripts[0][2],staged);asset=scripts[0][1]}
 if(path.endsWith('pilot'))assert.equal(html.replace(/<script defer src="[^"]+dna-v\d+.js"><\/script>/,'').replace(/<script defer src="[^"]+" data-trial data-biology><\/script>/,''),readFileSync('../../artifacts/chuy-sala/public/computing.html','utf8'))
}
const res=await fetchPage(asset)
assert.equal(res.status,200)
const code=await res.text()
new vm.Script(code)
assert.match(res.headers.get('content-type'),/javascript/)
const cut=(a,b)=>{assert.ok(code.indexOf(a)>=0&&code.indexOf(b)>code.indexOf(a),a);return code.slice(code.indexOf(a),code.indexOf(b))}
const script=[cut('const db=','const $='),'let trial=false,isCS=false,biologyOn=true;const home="/",comp="/scc-study/computing";',cut('let km=false','const titles='),cut('const corePlan=i=>','const finished='),';({db,cs,byId,labs,rank,plan,subjectIndex,category,canonical,uni})'].join('\n')
const {db,cs,byId,labs,rank,plan,subjectIndex,category,canonical,uni}=vm.runInNewContext(script,{location:{origin:root},make:()=>({}),document:{head:{append(){}}}})
const seriesId='#learn/math/sequences-and-series'
assert.equal(plan(0)[plan(0).indexOf('#learn/math/calculus-ii')+1],seriesId)
for(const query of ['Sequences and Series','ស្វ៊ីត និងស៊េរី','geometric series'])assert.equal(rank(query)[0]?.[0],seriesId)
assert.equal(uni.lookup.size,193)
for(const [id,u] of uni.lookup){
 assert.ok(byId.has(id),id)
 assert.ok(plan(u.science?1:0).includes(id),id)
 assert.equal(subjectIndex(id),u.science?1:0,id)
 assert.ok(rank(u.row[1]).some(r=>r[0]===id),id)
 assert.ok(rank(u.row[2]).some(r=>r[0]===id),id)
}
assert.equal(cs.length,22)
assert.equal(db.subjects.length,16)
assert.equal(db.games.length,39)
assert.equal(db.topics.flat().length,285)
assert.equal(labs.length,27)
for(const list of [db.subjects,db.topics.flat(),cs,db.games,labs]){
 assert.equal(new Set(list.map(r=>r[0])).size,list.length)
 for(const [id,en,km] of list){
 assert.match(id,/^(?:#[a-z0-9-]+(?:\/[a-z0-9-]+)*|\/[a-z0-9/-]+|@(?:lesson-\d+|mos|pc))$/i)
 assert.ok(en&&km&&/[ក-៿]/.test(km),id)
 assert.ok(byId.has(id))
 for(const q of [en,km])assert.ok(rank(q).some(r=>r[0]===id),q)
 }
}
for(let i=0;i<16;i++){
 const route=plan(i)
 assert.equal(route.length,new Set(route).size)
 for(let id of route.concat(db.topics[i].map(r=>r[0]))){assert.equal(subjectIndex(id),i);assert.ok(byId.has(id))}
}
for(const [q,expected] of [['transistor','@mos'],['ត្រង់ស៊ីស្ទ័រ','@mos'],['transsistor','@mos'],['RAM','@pc'],['unit circle','#learn/math/trigonometry'],['cpu','@pc'],['titration','#titration']]){
 assert.equal(rank(q)[0]?.[0],expected,q)
}
assert.equal(canonical('@lesson-3'),root+'/scc-study/computing?lang=en#lesson-3')
assert.equal((await fetchPage(asset,'HEAD')).body,null)
assert.equal((await fetchPage(asset,'POST')).status,405)
console.log('Navigation checks passed for '+byId.size+' destinations, 16 guided paths, bilingual discovery, preview isolation and direct links.')
