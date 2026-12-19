import worker from './worker.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const live=process.argv.includes('--live')
const strip=h=>h.replace(/<script defer src="\/scc-study\/computing-dna-v\d+.js"><\/script>/,'').replace(/<script defer src="\/scc-study\/computing-nav-r\d+\.js"( data-trial)?( data-biology)?><\/script>/,'')
let calls=[]
const handle=(path,method='GET')=>worker.fetch(new Request('https://schoolconnectcambodia.com'+path,{method,headers:{Cookie:'private'}}),{LEARNING:{fetch:async(...args)=>{calls.push(args);return new Response('<head><title>SCC</title></head><body>Original</body>',{headers:{'content-type':'text/html','etag':'test'}})}}})
const pc=await (await handle('/scc-study/computing?lang=km')).text()
assert.equal(pc!==strip(pc),live)
assert.equal(strip(pc),readFileSync('../../artifacts/chuy-sala/public/computing.html','utf8'))
assert.deepEqual(Buffer.from(await (await handle('/scc-study/computing.webp')).arrayBuffer()),readFileSync('../../artifacts/chuy-sala/public/computing.webp'))
const script=await(await handle('/scc-study/computing-link.js')).text()
for(let path of ['/','/scc-study/computing-preview']){
 const home=await handle(path)
 assert.equal(home.headers.get('etag'),null)
 const h=await home.text()
 assert.equal(h!==strip(h),live||path!=='/')
 assert.equal(strip(h).replace('<script>history.replaceState(null,"","/"+location.hash)</script>',''),'<head><title>SCC</title><script defer src="/scc-study/computing-link.js"></script></head><body>Original</body>')
}
assert.deepEqual(calls,[['https://schoolconnectcambodia.com/'],['https://schoolconnectcambodia.com/']])
const fallback=await worker.fetch(new Request('https://schoolconnectcambodia.com/'),{})
assert.equal(fallback.headers.get('Location'),'/scc-study/')
for(let route of ['#learn/computing','#subjects','#learn/chemistry','#learn/computing/lab']){
 let anchor={after:link=>anchor.nextElementSibling=link},document={documentElement:{lang:'en'},querySelector:s=>s==='main .exCatalog h1'?anchor:s.startsWith('main .cxGrid')?{parentElement:anchor}:null,createElement:()=>({style:{},dataset:{},append(){}})}
 const sandbox={document,location:{hash:route},Image:class{style={}},MutationObserver:class{observe(){}},addEventListener(){},window:{}}
 vm.runInNewContext(script,sandbox)
 
 assert.equal(anchor.nextElementSibling?.href,['#learn/computing','#subjects'].includes(route)?'/scc-study/computing?lang=en':undefined)
}
assert.equal((await handle('/scc-study/computing','POST')).status,405)
assert.equal((await handle('/login')).status,404)
console.log('Worker response, asset integrity, no cookie forwarding, HTML preservation and route isolation passed')
