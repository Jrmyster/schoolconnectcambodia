import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import worker from './worker.mjs'
const req=async(path,env={})=>worker.fetch(new Request('https://schoolconnectcambodia.com'+path),env)
const staged=await (await req('/scc-study/computing-preview',{LEARNING:{fetch:async()=>new Response('<head></head>',{headers:{'Content-Type':'text/html'}})}})).text()
const asset=staged.match(/src="([^"]*computing-dna-v\d+.js)"/)[1]
const code=await (await req(asset)).text()
new vm.Script(code)
const snippet=code.slice(code.indexOf('const dna='),code.indexOf('let ui'))
const model=vm.runInNewContext(snippet+';({dna,template,rna,chain,draw:(i,j,k)=>{lang=k;stage=i;pos=j;return [cell,helix,nucleotide,transcription,translation][i]()+note()+data()}})')
assert.equal(model.template,'TACCGAAAGTTCCC AATT'.replace(' ',''))
assert.equal(model.rna,'AUGGCUUUCAAGGGUUAA')
assert.equal(model.chain.join(' '),'Met Ala Phe Lys Gly Stop')
let frames=0
for(let i=0;i<5;i++)for(let j=0;j<[4,18,18,19,7][i];j++)for(const k of [false,true]){
 const out=model.draw(i,j,k)
 assert.doesNotMatch(out,/NaN|undefined|Infinity/)
 if(k)assert.match(out,/[ក-៿]/)
 frames++
}
const original='https://www.kh.emb-japan.go.jp/itpr_en/jis_mext.html'
const after=await req('/assets/career-data-DLZXjhC9.js',{LEGACY:{fetch:async url=>{assert.equal(url,'https://schoolconnectcambodia.com/assets/career-data-DLZXjhC9.js');return new Response('before '+original+' after',{headers:{'Content-Type':'application/javascript'}})}}})
assert.equal(await after.text(),'before https://www.kh.emb-japan.go.jp/itpr_en/11_000001_01278.html after')
console.log('Passed',frames,'English and Khmer DNA model states, complementary sequences, peptide and scholarship correction.')

