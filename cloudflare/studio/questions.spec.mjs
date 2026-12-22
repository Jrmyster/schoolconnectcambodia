// Run from the studio directory with Node and Playwright installed.
// Use CHROMIUM_PATH to select a system Chromium if desired.
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {chromium} from 'playwright'
import {studio} from './build.mjs'
const rows=vm.runInNewContext(studio.match(/^const labs=(.+?),groups=/m)[1])
assert.equal(new Set(rows.flatMap(r=>r.study.map(q=>q.lead))).size,1412)
assert(!studio.includes('Calibrate a simulated instrument'))
for(const r of rows){
 if(!r.controls)continue
 const [a,b]=r.controls
 for(let i=0;!r.solution&&i<=Math.round((a.max-a.min)/a.step);i++){
  for(let j=0;j<=(b?Math.round((b.max-b.min)/b.step):0);j++){
   const x=+(a.min+i*a.step).toFixed(6),y=b?+(b.min+j*b.step).toFixed(6):0
   if(r.calculate(x,y)[1]){r.solution=b?[x,y]:[x];break}
  }
 }
 for(const q of r.study)if(q.mark){
  const [a,b]=q.mark.points.map(p=>r.calculate(...p)[0])
  q.answer=b==null?a:q.mark.ratio?b/a:b-a
 }
}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--disable-gpu','--disable-accelerated-2d-canvas']})
try{
 const page=await browser.newPage({reducedMotion:'reduce',viewport:{width:375,height:780}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('https://studio.test/',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><body></body>'}))
 await page.goto('https://studio.test/')
 await page.addScriptTag({content:studio})
 await page.evaluate(data=>{window.keys=data;window.SCCstudio.open(43,{km:false})},JSON.parse(JSON.stringify(rows)))
 for(let i=0;i<rows.length;i++){
  const result=await page.evaluate(([start,end])=>{
 let r,L
 try{
 const $=s=>document.getElementById('l'+s),assert=(x,msg)=>{if(!x)throw Error(msg)}
 function input(el,text){el.value=String(text);el.dispatchEvent(new Event('input',{bubbles:true}))}
 function select(i){const label=r.choices[i][0],b=Array.from($('inputs').querySelectorAll('button')).find(e=>e.lastChild.textContent===label);assert(b,'missing '+label);b.click()}
 function change(id){$('list').value=''+id;$('list').dispatchEvent(new Event('change'))}
 for(r of keys.slice(start,end)){
  change(r.id)
  for(L of [0,1,2,3]){
   document.querySelectorAll('.labTiers button')[L].click()
   const q=r.study[L]
   assert($('pquestion').textContent===q.lead,'wrong prompt')
   assert($('goal').hidden&&$('check').hidden,'conflicting instructions')
   const pass=()=>$('presult').classList.contains('yes')
   const click=()=>$('pvalidate').click()
   click();assert(!pass(),'blank answer accepted')
   if(r.controls){
    if(L===1){
     r.solution.forEach((v,j)=>input($('v'+j),v))
     if(r.id===351)for(let j=0;j<3;j++)$('press').click()
    }else{
     q.mark.points.forEach((p,j)=>{
      $('ptrial'+j).click();p.forEach((v,k)=>assert(+$('v'+k).value===v,'load failed '+v))
      if(r.id===351)for(let k=0;k<3;k++)$('press').click()
      assert($('pseen'+j).textContent.includes('✓'),'trial absent')
     })
     input($('pvalue'),q.answer+1);click();assert(!pass(),'wrong numeric accepted')
     input($('pvalue'),String(+q.answer.toFixed(3)).replace('-','−'))
     if($('preserve'))input($('preserve'),L===2?5000:20000)
     if($('pnet'))input($('pnet'),L===2?60.5:17.1)
    }
   }else if(r.order&&L===1){
    select(1);click();assert(!pass(),'wrong sequence accepted');$('undo').click()
    r.choices.forEach((_,i)=>select(i))
   }else{
    const target=L===1?0:q.mark
    select((target+1)%r.choices.length);click();assert(!pass(),'wrong choice accepted');select(target)
    if(L===1){document.querySelector('input[name="lpwhy"][value="1"]').click();click();assert(!pass(),'wrong reason accepted');document.querySelector('input[name="lpwhy"][value="0"]').click()}
   }
   if(L>=2){
    click();assert(!pass()&&$('presult').textContent.includes('reasoning'),'missing note check '+$('presult').textContent)
    input($('response').querySelector('textarea'),q.note)
   }
   click();assert(pass(),'failed key '+$('presult').textContent)
   assert(document.querySelectorAll('.labTiers button')[L].textContent.includes('✓'),'missing progress')
  }
  $('pclassic').click();assert(!$('goal').hidden&&$('goal').textContent===r.task,'missing original')
  if(r.choices){if(r.order)r.choices.forEach((_,i)=>select(i));else select(0);$('check').click();assert($('feedback').classList.contains('yes'),'original check')}
  $('pclassic').click();assert($('pquestion').textContent===r.study[3].lead,'restore')
 }
 return ''
 }catch(e){return [r?.id,L,String(e),e.stack]}
  },[i,i+1])
  assert.deepEqual(result,'','lab '+(i+1)+' '+JSON.stringify(result))
  assert.deepEqual(errors,[])
 }
 assert.match(await page.locator('#lcount').innerText(),/353 \/ 353/)
 console.log('Passed all 1,412 level checks and 353 switches to original controls')
}finally{await browser.close()}
