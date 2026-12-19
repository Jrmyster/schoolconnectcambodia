const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict')
const path='./cloudflare/studio/'
const labs=require('../'+path+'data.json'),routes=require('../'+path+'routes.json'),src=fs.readFileSync(path+'experiments.txt','utf8').trim().split('\n'),targets=require('./solutions.json')
const base=process.env.ORIGIN||'https://schoolconnectcambodia.com'
const exe=process.env.CHROMIUM||undefined
;(async()=>{
 const b=await chromium.launch({executablePath:exe,args:['--enable-unsafe-swiftshader']})
 let failed=[]
 for(const width of (process.env.WIDTH?[+process.env.WIDTH]:[1366,360])){
 const m=width<600
 let page=await b.newPage({viewport:{width,height:m?800:846},hasTouch:m,isMobile:m,reducedMotion:'reduce'})
 page.setDefaultTimeout(7200)
 page.on('pageerror',e=>{console.log('ERROR',String(e).slice(0,160),String(e.stack).slice(0,260));failed.push(e.message)})
 await page.goto(base+'/#subject-2',{waitUntil:'domcontentloaded'})
 const loc=s=>page.locator(s),click=async s=>m?loc(s).tap():loc(s).click()
 await click('.lesson .s3Launch[data-model3="/english/collaborative-mad-libs"]')
 await loc('#lview').waitFor()
 assert.equal(await loc('#llist').inputValue(),'37')
 console.log(width,'English lab opened')
 await page.screenshot({path:"qa/initial"+width+".png"})
 await click('#litem1');await click('#lcheck')
 await click('#llang');await click('#llang')
 await page.screenshot({path:'qa/english'+width+'.png'})
 await click('#lclose')
 await click('.lesson:has(a[href*="family-vocabulary"]) .s3Launch')
 assert.equal(await loc('#llist').inputValue(),'253')
 await click('#lold')
 await loc('.s3Dialog[open]').waitFor()
 await loc('.s3Dialog .s3Head button').first().click()
 if(m){await click('.scNav [data-sc=explore]');await click('[data-sc=launch]')}else await click('.portalAccess .s3Launch')
 await loc('#lview').waitFor()
 assert.equal(await loc('#llist option').count(),353)
 await loc('#llist').selectOption('3')
 await page.screenshot({path:'qa/plane'+width+'.png'})
 await click('#lplay')
 await click('#lplay')
 await click('#lcamera');await click('#lplus');await click('#lminus');await click('#lhome')
 await loc('#lv0').fill('2');await click('#lcheck');assert(await loc('#lfeedback').evaluate(t=>t.classList.contains('yes')))
 await click('#lsave');await click('#lreset')
 console.log(width,'Touch/click, choice, exact entry, animation, reset, legacy and family routes OK')
 let totals=0
 for(let chunk=0;chunk<labs.length;chunk+=16){
 let result=await page.evaluate(({start,rows,src,targets})=>{
   const $=s=>document.querySelector('#l'+s),errors=[]
   const set=(el,v,event='input')=>{el.value=v;el.dispatchEvent(new Event(event,{bubbles:true}))}
   for(let r of rows){
    try{
     set($('list'),String(r.id),'change')
     if($('title').textContent!==r.title)throw Error('wrong title')
     if($('view').width!==880)throw Error('no canvas')
     const correct=src[r.id-1].split('|').slice(1).map(t=>t.split('=')[0])
     if(targets[r.id]){
       const fields=document.querySelectorAll('#linputs input')
       if(document.querySelector('#scc353 input[type=range]'))throw Error('unexpected slider')
       for(let i=0;i<fields.length;i++){
         const el=fields[i],opts=$('field'+i).querySelectorAll('[data-opt]')
         if(opts.length){
           for(let j of [0,opts.length-1]){opts[j].click();if(el.value!==opts[j].dataset.opt||opts[j].getAttribute('aria-pressed')!=='true')throw Error('tap option mismatch')}
         }else{
           set(el,el.min);if(!$('sub'+i).disabled)throw Error('lower bound')
           $('add'+i).click()
           if(Math.abs(+el.value-Number(el.min)-Number(el.step))>1e-6)throw Error('step size')
           set(el,el.max);if(!$('add'+i).disabled)throw Error('upper bound')
           set(el,'');if(!$('check').disabled||$('err'+i).hidden)throw Error('blank input')
           set(el,el.min)
         }
       }
       for(let i=0;i<fields.length;i++){let el=fields[i];set(el,el.min);set(el,el.max);set(el,targets[r.id][i])}
       if(r.id===351)for(let k=0;k<3;k++)$('press').click()
       if(!$('output').innerText.trim()||/NaN|undefined|Infinity/.test($('output').innerText))throw Error('output malformed')
       $('save').click()
     }else{
       const find=x=>[...document.querySelectorAll('#linputs button')].find(y=>y.lastChild.textContent===x)
       if(src[r.id-1].split(' ')[1].startsWith('>')){
         for(let a of correct)find(a).click()
       }else{
         for(let a of correct.slice(1)){find(a).click();$('check').click();if($('feedback').classList.contains('yes'))throw Error('accepted distractor')}
         find(correct[0]).click()
       }
     }
     $('check').click()
     if(!$('feedback').classList.contains('yes')||$('feedback').hidden)throw Error('goal failed '+$('feedback').textContent.slice(0,65))
     const d=document.getElementById('scc353')
     if(d.scrollWidth>d.clientWidth+2)throw Error('overflow '+d.scrollWidth+'>'+d.clientWidth)
     if(Array.from(d.querySelectorAll('button')).filter(x=>x.offsetWidth>0&&x.scrollWidth>x.clientWidth+3&&x.id!=='llist').length)throw Error('button clipped')
    }catch(e){errors.push([r.id,String(e).slice(0,105)])}
   }return errors
 },{start:chunk,rows:labs.slice(chunk,chunk+16),src,targets})
 if(result.length){console.log('Bad',result.slice(0,3));failed.push(...result)}
 totals+=Math.min(16,labs.length-chunk)
 }
 console.log(width,'exercised',totals,await loc('#lcount').innerText())
 await click('#lclose')
 for(let [n,[route]] of routes.entries()){
  if(n<304)continue
  const link=base+(route.startsWith('@')?'/scc-study/computing#'+route.slice(1):'/'+route)
  await page.goto(link,{waitUntil:'domcontentloaded'})
  try{
   await loc('#lab353Entry[data-project="'+(n+1)+'"]').waitFor({timeout:4300})
   if([304,319,320,321,322,323,324,327,330,331,352].includes(n)){
    await click('#lab353Entry')
    await loc('#lview').waitFor()
    assert.equal(await loc('#llist').inputValue(),String(n+1));await click('#lclose')
   }
  }catch(e){failed.push([n+1,route]);console.log('route failure',n+1,route,String(e).slice(0,160))}
 }
 console.log(width,'49 lesson routes checked')
 await page.close()
 }
 await b.close()
 console.log('failures',failed.length,failed.slice(0,6))
 if(failed.length)process.exitCode=1
})().catch(e=>{console.log(e);process.exit(1)})
