// Run after building the production worker. Does not write to any real browser storage.
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {day,resources} from './build.mjs'
import worker from '../computing/worker.mjs'
const env={window:{},document:{createElement:()=>({}),head:{append(){}},documentElement:{dataset:{}}},location:{pathname:'/'},localStorage:{getItem(k){return this[k]??null}},addEventListener(){}}
const code=day.replace(/if\(document.body\)init\(\);else.*/, 'return {days,cards,subjects,parcels,timeInCambodia,collections,landscape,studio,pathIds}')
const {days,cards,subjects,parcels,timeInCambodia,collections,landscape,studio,pathIds}=vm.runInNewContext(code,env)
assert.equal(studio.length,353)
assert.equal(pathIds.length,406)
assert.equal(new Set(days.map(x=>x[0])).size,14)
for(const [i,[id]] of subjects.entries())assert(cards['#learn/'+id+'/'+parcels[i][2]],id)
for(let [hour,p] of [[0,0],[5,1],[8,2],[12,3],[16,4],[18,5],[21,0]]){
 const instant=Date.UTC(2026,11,19,hour-7)
 assert.equal(timeInCambodia(instant).period,p)
 const art=landscape(Array(16).fill(6),p)
 assert(!/NaN|undefined/.test(art))
}
assert.equal(timeInCambodia(Date.UTC(2026,11,19,17)).day-timeInCambodia(Date.UTC(2026,11,19,16,59)).day,1)
assert(collections().every(n=>!n))
Object.assign(env.localStorage,{'scc.nav.finished':'["#learn/history/the-khmer-empire"]','scc.path.v1.2.1':'true','scc.353.progress.325.2':'true','scc.cs.earned':'["0-1","0-1"]','scc.day.cards.1':'[0,0,10000]'})
let counts=collections()
assert.equal(counts[0],2)
assert.equal(counts[10],1)
assert.equal(counts[4],1)
assert.equal(counts[1],1)
for(const [key,data] of Object.entries(resources)){
 const req=new Request('https://schoolconnectcambodia.com/scc-study/computing-day/'+key)
 const resp=await worker.fetch(req,{})
 assert.equal(resp.status,200)
 assert(Buffer.from(await resp.arrayBuffer()).equals(Buffer.from(data,key.endsWith('.txt')?'utf8':'base64')))
}
console.log('Clock boundaries, all city links, counts, daily cards, fonts, licenses and illustration verified.')
