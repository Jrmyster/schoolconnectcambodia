import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {colors} from './build.mjs'
const read=f=>JSON.parse(fs.readFileSync(new URL('../'+f+'.json',import.meta.url),'utf8'))
const {paint,area,themes}=vm.runInNewContext(colors.replace(/if\(document\.body\)install\(\).*$/m,'return {paint,area,themes}'))
const routes=read('studio/routes'), labs=read('studio/data')
const paths=[...read('progression/catalog0'),...read('progression/catalog207')].map(([key])=>key.replace(/^\/#/,'#').replace(/^\/scc-study\/computing#/,'@'))
const kinds=new Set(),keys=new Set()
function check(path,cat){
 const el={dataset:{},style:{setProperty(k,v){this[k]=v}},removeAttribute(){}}
 const type=area(path,cat)
 assert.ok(type,path)
 const hues=paint(el,path,cat)
 assert.ok(hues.every(Number.isFinite),path)
 assert.ok(el.dataset.sccArt,path)
 assert.ok(el.style['--sc-art'].includes('%3Csvg'),path)
 assert.ok(!JSON.stringify(el.style).includes('NaN'),path)
 kinds.add(themes[type][3])
 keys.add(el.dataset.sccArt)
}
for(const key of paths)check(key)
routes.forEach(([path],i)=>{check(path,labs[i].cat);if(i<304)check(path)})
for(let i=0;i<16;i++)check('#subject-'+i)
assert.equal(area('#home'),'')
console.log(paths.length,'lessons and activities,',routes.length,'studio labs,',kinds.size,'motifs,',keys.size,'distinct background seeds')
