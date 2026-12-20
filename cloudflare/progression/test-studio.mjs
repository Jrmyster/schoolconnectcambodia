import {studio} from '../studio/build.mjs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
import assert from 'node:assert/strict'
let failures=0
const b=await chromium.launch({executablePath:process.env.CHROMIUM})
for(let w of [390,1366]){
const p=await b.newPage({viewport:{width:w,height:820},reducedMotion:'reduce',hasTouch:w===390,isMobile:w===390})
p.on('pageerror',e=>{failures++;console.error(e)})
await p.route('https://test.local/',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><meta name="viewport" content="width=device-width"><body></body>'}))
await p.goto('https://test.local/')
await p.addScriptTag({content:studio.replace('const [a,b]=r.controls','const [a,b]=r.controls').replace('if(L===0){\n   if(b)','window.numericData={targets,high,low};if(L===0){\n   if(b)').replace('draw=()=>{snapshot(0,display(tr[0]))','window.rd={rule,answer:obs(blind)};draw=()=>{snapshot(0,display(tr[0]))').replace('if(!L){','window.altData=other;if(!L){').replace('const [a,b]=order.filter(i=>i===0||i===other)','const [a,b]=order.filter(i=>i===0||i===other);window.pair=[a,b]').replace('function choose(id){','window.bridge=()=>({r,order,setNumber,st,pick});function choose(id){')})
for(let start=1;start<=353;start+=20){
const errors=await p.evaluate(start=>{
let bad=[]
for(let id=start;id<Math.min(start+20,354);id++)try{
SCCstudio.open(id,{km:false})
for(let L=0;L<4;L++){
document.querySelectorAll('.labTiers button')[L].click()
let d=document.querySelector('#scc353')
if(!d.querySelector('#lpvalidate')||d.scrollWidth>d.clientWidth+2||!d.querySelectorAll('.labTiers button')[L].matches('[aria-pressed=true]'))bad.push([id,L,d.scrollWidth,d.clientWidth])

const {r,st,pick,setNumber,order}=window.bridge()
const el=s=>document.querySelector('#lp'+s),fill=(s,v)=>el(s).value=String(v)
if(L>=2)d.querySelector('textarea').value='A falsifiable statement'
if(id===318){
 setNumber(0,20);setNumber(1,20)
 if(L===1){fill('last',20);fill('room',0)}
 if(L===2){fill('need',60.5);fill('ok',0)}
 if(L===3){fill('model',1);fill('b',22.5);fill('c',20)}
}else if(r.controls){
 if(L===0){const {high,low}=window.numericData;setNumber(0,high[0]);fill('dir',Math.sign(high[2]-low[2]))}
 if(L===1||L===2){
 const {targets}=window.numericData
 if(L===2){[...el('grid').children].find(b=>b.textContent==='✓').click();fill('n',targets.length)}
 else{r.controls.forEach((c,i)=>setNumber(i,targets[0][i]));fill('value',st.value)}
 }
 if(L===3){fill('rule',window.rd.rule);fill('value',window.rd.answer)}
}else{
 const other=window.altData,choose=x=>pick(order.indexOf(x))
 if(!L)choose(0)
 if(L===1){if(r.order){r.choices.forEach((c,i)=>choose(i));fill('last',r.choices.length-1)}else{choose(0);fill('left',window.pair[0]);fill('right',window.pair[1])}}
 if(L===2){if(r.order)r.choices.forEach((c,i)=>choose(i));else choose(other);fill('link',r.order?1:other);fill('reason',r.order?1:0)}
 if(L===3){fill('a',other);fill('b',0)}
}
el('validate').click()
if(!el('result').textContent.startsWith('✓'))bad.push([id,L,'rejected',el('result').textContent.slice(0,36)])
}}
catch(e){bad.push([id,e.message])}
return bad
},start);failures+=errors.length;if(errors.length)console.error(w,start,errors)
}
await p.close()}
await b.close();assert.equal(failures,0);console.log('353 studios × four levels × two layouts passed')
