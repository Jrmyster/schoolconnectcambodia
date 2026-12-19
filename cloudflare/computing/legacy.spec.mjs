import {test,expect} from '@playwright/test'
const origin='https://schoolconnectcambodia.com'
const safe=p=>p&&!/logout|sign-?out|delete|unsubscribe|reset.*token/i.test(p)
test('Audit all original entries and their public links',async({browser,request})=>{
 test.setTimeout(1500000)
 const context=await browser.newContext({locale:'en-US',reducedMotion:'reduce'})
 const index=await context.newPage()
 await index.goto(origin+'/#original')
 const cards=index.locator('.oldGrid a')
 await expect(cards).toHaveCount(371)
 const routes=await cards.evaluateAll(els=>els.map(e=>new URL(e.href).pathname+new URL(e.href).search+new URL(e.href).hash))
 expect(new Set(routes).size).toBe(routes.length)
 const links=new Map(),problems=[],protectedPages=new Set(),codes=new Map(),ex=new Set()
 async function visit(p,id,width){
  const target=new URL(id,origin).href
  let response
  try{
   response=await p.goto(target,{waitUntil:'domcontentloaded',timeout:18000})
   if(response)codes.set(id,response.status())
   if(response&&[401,403].includes(response.status())){protectedPages.add(id);return}
   if(response&&response.status()>=400)throw Error('HTTP '+response.status())
   await p.waitForFunction(()=>document.body.innerText.trim().length>45&&!/^(Loading|Preparing)[… .]*$/i.test(document.body.innerText.trim()),undefined,{timeout:6500}).catch(()=>{})
   await p.waitForTimeout(350)
   const state=await p.evaluate(()=>{
    let t=document.body.innerText.trim(),seen=[]
    for(const a of document.querySelectorAll('a[href]')){
     const u=new URL(a.href,location.href)
     if(!['https:','http:'].includes(u.protocol))continue
     if(u.origin!==location.origin)seen.push('ext:'+u.origin+u.pathname)
     else if(u.pathname==='/'&&u.hash)seen.push('/'+u.hash)
     else seen.push(u.pathname)
    }
    const bad=[...document.images].filter(i=>i.currentSrc&&i.complete&&!i.naturalWidth&&i.getBoundingClientRect().height>0&&i.currentSrc.startsWith(location.origin)).map(i=>new URL(i.currentSrc).pathname)
    const delta=document.documentElement.scrollWidth-innerWidth
    return {path:location.pathname+location.search+location.hash,title:document.querySelector('h1')?.innerText?.slice(0,60),empty:t.length<12,fail:/page not found|404 page|page doesn.t exist|404 not found|cannot get \/|something went wrong|failed to fetch dynamically imported/i.test(t.slice(0,1000)),loading:/^(Loading|Preparing)[… .]*$/i.test(t),seen,bad,delta}
   })
   if(state.path.startsWith('/login')&&id!='/login'){protectedPages.add(id);return}
   let failure=state.empty?'blank':state.fail?'error':state.loading?'loading':(['/','/#home'].includes(state.path)||state.title==='What do you want to learn?')?'home':null
   if(failure||state.delta>2||state.bad.length)problems.push([id,width,failure,state.delta,state.bad.slice(0,3),state.title,state.path===id?'':state.path])
   for(const u of state.seen){if(u.startsWith('ext:'))ex.add(u.slice(4));else if(!links.has(u))links.set(u,id)}
  }catch(e){problems.push([id,width,e.message.split('\n')[0].slice(0,99)])}
 }
 const pages=await Promise.all([0,1,2].map(()=>context.newPage()))
 for(const width of [1366,390]){
  let next=0
  await Promise.all(pages.map(async p=>{
   await p.setViewportSize({width,height:844})
   while(next<routes.length){
    const id=routes[next++]
    if(safe(id))await visit(p,id,width)
    if(next%60===0)console.log('Progress',width,next)
   }
  }))
  console.log('AUDIT',width,routes.length,'visited',links.size,'local links',ex.size,'external URL paths')
  for(let x of problems.filter(x=>x[1]===width))console.log('FINDING '+JSON.stringify(x))
 }
 const extra=[...links.keys()].filter(u=>u!=='/'&&!routes.includes(u)&&safe(u)&&!u.startsWith('/#')&&u.startsWith('/')&&!u.startsWith('//'))
 let errors=[]
 for(const u of extra){
  try{
   let res=await request.get(origin+u,{timeout:10000,failOnStatusCode:false})
   if(res.status()>=400&&![401,403].includes(res.status())||new URL(res.url()).pathname==='/')errors.push([u,res.status(),links.get(u)])
   await res.dispose()
  }catch{errors.push([u,'connection',links.get(u)])}
 }
 console.log('AUTH',JSON.stringify([...protectedPages]))
 console.log('ADDITIONAL',extra.length,JSON.stringify(errors))
 console.log('FRAGMENTS',JSON.stringify([...links.keys()].filter(l=>l.startsWith('/#')).slice(0,100)))
 console.log('EXTERNAL ORIGINS',JSON.stringify([...new Set([...ex].map(u=>new URL(u).origin))].slice(0,40)))
 console.log('SUMMARY',routes.length*2,problems.length,errors.length)
 await context.close()
 expect(problems.length+errors.length).toBe(0)
})

