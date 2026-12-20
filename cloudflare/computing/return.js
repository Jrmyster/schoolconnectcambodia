;(()=>{
 if(document.getElementById('sccReturnStyle'))return
 const style=document.createElement('style')
 style.id='sccReturnStyle'
 style.textContent=/*UPCSS*/
 document.head.append(style)
 const up=document.createElement('button')
 up.className='sccUp'
 up.id='sccBackTop'
up.type='button'
up.hidden=true
up.innerHTML='<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="M4 18Q9 18 16 7Q23 18 28 18M16 9V25" stroke-width="3"/><path d="M7 23Q10 22 12 19M25 23Q22 22 20 19" stroke-width="1.8"/><path d="M16 2L18 5L16 7L14 5Z" fill="currentColor" stroke="none"/></svg>'
 let target,host,pending=0
 const eligible=e=>e?.isConnected&&e.clientHeight>80&&e.scrollHeight>e.clientHeight+1&&/auto|scroll|overlay/.test(getComputedStyle(e).overflowY)
 const topLayer=()=>{
  const layers=[...document.querySelectorAll('dialog[open],[role="dialog"][aria-modal="true"]')].filter(e=>e.getClientRects().length)
  return layers.find(e=>e.contains(document.activeElement))||layers.at(-1)||document.fullscreenElement||document.body
 }
 function sync(){
  pending=0
  const parent=topLayer()
  if(host!==parent||!target?.isConnected){
   host=parent
   target=host===document.body?document.scrollingElement:host
  }
  if(up.parentElement!==host)host.append(up)
  const y=target===document.scrollingElement?scrollY:target.scrollTop
  const hidden=y<4
  if(up.hidden!==hidden)up.hidden=hidden
  const khmer=document.documentElement.lang.startsWith('km')||/[ក-៿]/.test(document.querySelector('aside nav a,.sixBar a')?.textContent||'')
  const label=khmer?'ត្រឡប់ទៅខាងលើ':'Back to top'
  if(up.title!==label){up.title=label;up.setAttribute('aria-label',label)}
 }
 function queue(){if(!pending)pending=requestAnimationFrame(sync)}
 document.addEventListener('scroll',e=>{
  const el=e.target
  if(el===document){
   if(host===document.body)target=document.scrollingElement
  }else if(el instanceof HTMLElement&&host?.contains(el)&&!el.closest('aside,nav,textarea,pre,select')&&eligible(el)){
   if(host!==document.body||el.clientHeight>=innerHeight*.45||el.matches('main,[role=main]'))target=el
  }
  queue()
 },{capture:true,passive:true})
 up.addEventListener('click',e=>{
  e.preventDefault()
  e.stopPropagation()
  const win=target===document.scrollingElement
  const start=win?(document.querySelector('main')||document.body):target
  if(!start.hasAttribute('tabindex')){
   start.tabIndex=-1
   start.addEventListener('blur',()=>start.removeAttribute('tabindex'),{once:true})
  }
  start.focus({preventScroll:true})
  const options={top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}
  if(win)window.scrollTo(options)
  else{
   target.scrollTo(options)
   if(target!==host&&host!==document.body)host.scrollTo(options)
  }
 })
 new MutationObserver(records=>{
  if(!up.isConnected||!host?.isConnected||records.some(r=>r.type==='attributes'||[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&(n.matches('dialog,[role=dialog]')||n.querySelector('dialog,[role=dialog]')))))queue()
 }).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['open','lang','aria-modal']})
 for(const name of ['resize','pageshow','hashchange','popstate','fullscreenchange'])addEventListener(name,queue)
 sync()
})();
