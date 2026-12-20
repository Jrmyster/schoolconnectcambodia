;(()=>{
 if(!document.querySelector('script[src^="/assets/shell-"]'))return
 const edits=/*EDITS*/
 const sources=/*REFERENCES*/
 const normalize=s=>s.replace(/[\u200b-\u200d]/g,'').replace(/\s+/g,' ').trim()
 const pages=new Map(Object.entries(edits).map(([k,pairs])=>[k,new Map(Object.entries(pairs).map(([s,r])=>[normalize(s),r]))]))
 const citations={
 '/technology/water-filtration':['filter','groundwater'],'/well-being/survival-skills':['safe','groundwater'],
 '/physics/waves':['sound2','radio-sky'],'/space':['boil','space-weather'],'/fossil-fuels':['bond','life-cycle'],
 '/science/biology/genetics-explorer':['eyes','drift'],'/biology':['gene','drift'],'/science/architecture':['beam','drainage'],
 '/study-center/philosophy':['phil','environment-ethics'],'/science':['frame','causality']
 }
 function revise(n,table){
  const old=n.data,key=normalize(old)
  const next=table.get(key)
  if(next!==undefined&&old!==next)n.data=next
 }
 function inspect(n,table){
  if(n.nodeType===3)return revise(n,table)
  if(n.nodeType!==1||n.matches('script,style,textarea,input'))return
  const walk=document.createTreeWalker(n,NodeFilter.SHOW_TEXT)
  let t
  while((t=walk.nextNode()))if(!t.parentElement.closest('textarea,script,style,[contenteditable=true]'))revise(t,table)
 }
 let last
 function correct(changes=[]){
  const path=location.pathname.replace(/\/$/,'')
  const table=pages.get(path),record=citations[path]
  if(path!==last){
   document.getElementById('scSourceNote')?.remove()
   if(table)inspect(document.querySelector('main')||document.getElementById('root')||document.body,table)
   last=path
  }
  if(!record)return
  if(table)for(const change of changes){
   if(change.type==='characterData')revise(change.target,table)
   else for(const child of change.addedNodes)inspect(child,table)
  }
  const main=document.querySelector('main')
  if(!main?.querySelector('h1,h2')||document.getElementById('scSourceNote'))return
  const aside=document.createElement('aside')
  aside.id='scSourceNote'
  aside.style.cssText='background:#063f38;color:#ffebae;padding:18px;display:flex;flex-wrap:wrap;gap:18px;justify-content:center;font:600 15px/1.8 system-ui'
  for(const [u,label] of [[sources[record[0]],'Reference · ប្រភព'],['/#inquiry/'+record[1],'Explore a case · សិក្សាករណី'],['/#report','Report a problem · រាយការណ៍បញ្ហា']]){
   const a=document.createElement('a');a.href=u;a.textContent=label;a.style.cssText='text-decoration:underline;color:inherit';aside.append(a)
  }
  main.append(aside)
 }
 new MutationObserver(correct).observe(document.getElementById('root')||document.body,{subtree:true,childList:true,characterData:true})
 addEventListener('pageshow',()=>correct())
 correct()
})()
