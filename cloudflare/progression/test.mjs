import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)('playwright')
let failures=0
const code=(await import('./build.mjs')).progression
.replace('const menu=()=>','host.data={board,law,secret};const menu=()=>')
.replace('const question=[','host.data.order=options;host.data.begin=initial.length;const question=[')
.replace("if(customElements.get('scc-progression'))","window.sim={start,catalog};if(customElements.get('scc-progression'))")
await (async()=>{
let b=await chromium.launch({executablePath:process.env.CHROMIUM})
for(let w of [360,1366]){
let p=await b.newPage({viewport:{width:w,height:810},hasTouch:w===360,isMobile:w===360,reducedMotion:'reduce'})
p.on('pageerror',e=>{failures++;console.error(e)})
await p.route('https://test.local/',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><meta name="viewport" content="width=device-width"><body></body>'}))
await p.goto('https://test.local/')
await p.addScriptTag({content:code})
for(let base=0;base<406;base+=15){const errors=await p.evaluate(({base,w})=>{
let errors=[]
for(let n=base;n<Math.min(406,base+15);n++)for(let l=0;l<4;l++){
 const h=document.createElement('scc-progression')
 document.body.append(h)
 try{
 sim.start(h,n,l,w===360,()=>{},[n],true)
 const $=s=>h.shadowRoot.getElementById(s),{board,law,secret,order,begin}=h.data
 if(h.shadowRoot.querySelector('details').scrollWidth>h.clientWidth+1)throw Error('overflow '+h.shadowRoot.querySelector('details').scrollWidth)
 if(!($('world').width>200))throw Error('canvas')
 if(l>=2)$('note').value='Test'
 if(board){for(let i=begin;i<(l===3?6:3);i++)$('bank').children[order.indexOf(i)].click()}
 else{
 const set=(x,y)=>{$('x').value=x;if($('y'))$('y').value=y;$('x').oninput()}
 const fmt=x=>String(Math.round(x*100)/100)
 if(l===0)set(3,3)
 if(l===1){set(4,2);$('guess').value=fmt(law[3](4,2))}
 if(l===2){
 let best=11,q
 for(let i=1;i<=5;i++)for(let j=1;j<=5;j++)if(i+j<best&&fmt(law[3](i,j))===fmt(law[3](4,3))){best=i+j;q=[i,j]}
 set(...q);if(n===228)$('feasible').selectedIndex=2
 }
 if(l===3){for(let i of [1,2,3]){set(i,2);$('record').click()}
 $('rule').selectedIndex=secret+1;$('guess').value=fmt(law[2+secret](5,4))}
 }
 $('check').click()
 if($('msg').dataset.ok!=='true')throw Error($('msg').textContent)
 }catch(e){errors.push([n,l,e.message.slice(0,120)])}finally{h.remove()}
}
return errors
},{base,w});failures+=errors.length;if(errors.length)console.error(w,base,errors)}
await p.close()
}
await b.close();assert.equal(failures,0);console.log('406 activities × four levels × two layouts passed')})()
