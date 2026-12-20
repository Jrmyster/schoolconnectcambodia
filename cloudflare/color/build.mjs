import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')
const routes=JSON.parse(read('../studio/routes.json'))
const labs=JSON.parse(read('../studio/data.json'))
const legacy=Object.fromEntries(routes.slice(0,304).map(([path],i)=>[path,labs[i].cat]))
const inquiries=Object.fromEntries(read('../computing/knowledge/lessons.txt').trim().split('\n').map((r,i)=>[r.split('|')[0],Math.floor(i/3)]))
const panels=Object.fromEntries(['chem','progress','bio','geo'].map(k=>[k,read(k+'.css')]))
assert.equal(Object.keys(legacy).length,304)
assert.equal(Object.keys(inquiries).length,48)
const theme=read('palette.js').replace('/*LEGACY*/',()=>JSON.stringify(legacy)).replace('/*INQUIRIES*/',()=>JSON.stringify(inquiries)).replace('/*CSS*/',()=>JSON.stringify(read('site.css'))).replace('/*PANELS*/',()=>JSON.stringify(panels))
export const colors=";(()=>{'use strict';\n"+read('art.js')+'\n'+theme+'\n})()'
new vm.Script(colors)
