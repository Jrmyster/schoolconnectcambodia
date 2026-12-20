if(customElements.get('scc-progression'))return
let watched,shadowWatch=new MutationObserver(()=>schedule())
let active,frame=0,pending,openByPath=new Map()
class Stage extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'})}
 disconnectedCallback(){this.dispose?.()}
}
customElements.define('scc-progression',Stage)
const q=s=>document.querySelector(s)
function sync(){
 frame=0
 const cs=!!q('#tierPicker'),hash=location.hash,classic=location.pathname.replace(/\/$/,'')
 let path=cs?'/scc-study/computing'+(hash||'#pc'):catalog.some(r=>r[0]===classic)?classic:'/'+hash
 const ids=[]
 catalog.forEach((a,i)=>{if(a[0]===path)ids.push(i)})
 const first=ids[0],root=q('#scc-labs')?.shadowRoot
 if(root!==watched){
  shadowWatch.disconnect();watched=root
  if(root)shadowWatch.observe(root,{childList:true,subtree:true})
 }
 let anchor,buttons=[],km=document.documentElement.lang==='km'||(!cs&&/[ក-៿]/.test(q('.sixBar a, aside nav a')?.textContent||''))
 lakeside(km)
 if(first<285){
  if(!q('.cxPlay'))anchor=q('.courses .cxNav')||q('.courses .cxLevels')
  buttons=document.querySelectorAll('.cxLevels button')
 }else if(first<307){
  anchor=q('#lesson[open] .levels');buttons=document.querySelectorAll('#lesson[open] .levels button')
 }else if(first<355){
  anchor=q('#kPage .kLead');buttons=document.querySelectorAll('#kPage [data-k=grade]')
 }else if(ids.length){
  if(cs){anchor=q('#lab353Entry')||q('#tabs');buttons=document.querySelectorAll('#tierPicker button')}
  else if(first>=398&&first<=400){anchor=root?.querySelector('#lab353Entry')||root?.querySelector('h1');km=root?.querySelector('section')?.lang==='km'}
  else if(path.includes('#'))anchor=q('main #lab353Entry')||q('#scBar')||q('main h1')
  else anchor=q('main')
 }
 if(!anchor||!anchor.parentElement){active?.remove();active=null;return}
 const selected=Array.from(buttons).findIndex(b=>b.matches('.active,[aria-pressed=true],[aria-selected=true]'))
 const index=ids.includes(pending?.n)?pending.n:ids.includes(active?.n)?active.n:first
 let level=selected<0?get('nav.level',0):selected
 if(![0,1,2,3].includes(level))level=0
 const key=[path,index,level,km].join('|')
 if(active?.isConnected&&active.key===key&&active.anchor===anchor&&!pending)return
 const opened=pending||openByPath.get(path)||!openByPath.has(path)&&first<355
 pending=null
 active?.remove()
 const el=new Stage()
 active=el;el.key=key;el.n=index;el.anchor=anchor
 if(!path.includes('#')){
  el.style.cssText='display:block;max-width:min(980px,96vw);width:96%;margin:10px auto'
  anchor.prepend(el)
 }else anchor.after(el)
 const choose=(n,l,restart)=>{
  pending={n};openByPath.set(path,true)
  if(!restart&&l!==level){
   save('nav.level',l)
   if(buttons[l])buttons[l].click()
  }
  schedule()
 }
 try{
  if(index===41&&level===3)darwinSeminar(el,km,choose,!!opened)
  else if(index===281)classroom(el,level,km,choose,!!opened)
  else start(el,index,level,km,choose,ids,!!opened)
  // Leave a single visible picker. Reflect completed challenge levels in the accessible status.
  if(selected>=0&&buttons.length===4&&Array.from(buttons).some(b=>b.getClientRects().length)||selected>=0&&q('.shortLevel')?.getClientRects().length){
   const levels=el.shadowRoot.getElementById('levels')
   levels.hidden=true
   const progress=document.createElement('span')
   progress.className='sdPassed'
   el.shadowRoot.querySelector('summary span').append(progress)
   const reflect=()=>{const count=levels.querySelectorAll('button').length
    const passed=Array.from(levels.children).filter(b=>b.textContent.includes('✓')).length
    progress.textContent=passed?' · ✓ '+passed+' / '+count:''
   }
   reflect();new MutationObserver(reflect).observe(levels,{childList:true})
  }
  el.shadowRoot.querySelector('details').ontoggle=e=>{if(active===el)openByPath.set(path,e.currentTarget.open)}
 }catch(e){el.remove();console.error('3D activity',index,e)}
}
function schedule(){if(!frame)frame=requestAnimationFrame(sync)}
new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','lang','aria-pressed','aria-selected']})
addEventListener('hashchange',()=>{pending=null;schedule()})
addEventListener('popstate',schedule)
addEventListener('pageshow',schedule)
schedule()
