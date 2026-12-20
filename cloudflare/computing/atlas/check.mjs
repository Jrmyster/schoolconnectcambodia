import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const read=f=>fs.readFileSync(new URL(f, import.meta.url),'utf8')
const concepts=JSON.parse(read('concepts.json'))
const {picture,topics}=vm.runInNewContext(read('figures.js')+';({picture,topics})')
assert.equal(concepts.length,54)
assert.equal(new Set(concepts.map(k=>picture(k).art)).size,54)
for (const k of [...concepts,...Object.values(topics).map(t=>t[0]),'goal','harbor']){
 const {formula,art}=picture(k)
 assert.ok(formula && art.includes('viewBox') && !/NaN|undefined|Infinity/.test(art),k)
 assert.match(art,/maPen|maStep/,k)
}
const lessons=JSON.parse(read('../subjects.json')).topics[0]
for (const [path] of lessons) assert.ok(topics[path.split('/').pop()],path)
console.log('54 different diagrams and all mathematical topic graphics checked')
