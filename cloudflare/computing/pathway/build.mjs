import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8').trim()
const lines=f=>read(f).split(/\r?\n/).map(x=>x.split('|'))
const {topics}=JSON.parse(read('../subjects.json'))
const methods=lines('methods.txt'),en=lines('projects.en'),km=lines('projects.km'),cards={}
assert.equal(methods.length,16)
topics.forEach((r,i)=>{assert.equal(en[i].length,r.length);assert.equal(km[i].length,r.length);assert.equal(methods[i].length,8)})
for(const [file,n] of [['focus',14],['cases',6]])for(const [id,...fields] of lines(file+'.txt')){
 assert.equal(fields.length,n);assert(!cards[id]);cards[id]=fields
}
assert.equal(Object.keys(cards).length,32)
const texts=km.flat()
export const pathway=read('tools.js')+'\n'+read('lesson.js').replace('/*LESSONS*/',()=>JSON.stringify({methods,cards,legacyIds:JSON.parse(read('legacy.json')),projects:en.flat().map((v,i)=>[v,texts[i]])}))
export const pathStyle=read('style.css')
