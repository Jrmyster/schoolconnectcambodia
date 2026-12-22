
// Keep the original React viewer available as a fallback and a separate challenge.
;(()=>{
'use strict'
const paths=/*ROUTES*/
const $=s=>document.querySelector(s), cs=!!$('#tierPicker')
if(window.SCCstudioEntry || (!cs&&!$('#root')))return
const km=()=>cs?document.documentElement.lang==='km':/[ក-៿]/.test($('.sixBar a, aside nav a')?.textContent||'')||document.documentElement.lang==='km'
const route=()=>cs?'@'+(location.hash.slice(1)||'pc'):location.hash
let api,load,token=0,last,frame,chem
const watch=new MutationObserver(()=>{if(!frame)frame=requestAnimationFrame(sync)})
const entry=document.createElement('button')
entry.type='button';entry.id='lab353Entry'
entry.style.cssText='display:flex;justify-content:center;align-items:center;gap:10px;max-width:100%;flex-wrap:wrap;margin:10px 0 14px;padding:10px 17px;min-height:46px;border:1px solid #8ff4d8;border-radius:14px;background:linear-gradient(115deg,#053b39,#10634c);color:#fff9df;font:700 16px/1.6 system-ui;cursor:pointer'
const number=p=>paths.indexOf(p)+1
const linked=btn=>btn?.closest('.lesson')?.querySelector('a[href]')?.getAttribute('href')
function sync(){
 frame=0
 const shadow=$('#scc-labs')?.shadowRoot
 if(chem!==shadow){watch.disconnect();chem=shadow;if(shadow)watch.observe(shadow,{subtree:true,childList:true})}
 const p=route(),n=number(p),host=cs?(p.startsWith('@lesson-')?$('#lesson[open] .courseHead'):$('#tabs')):(shadow?.querySelector('h1')||$('#scBar')||$('main h1'))
 if(n>304&&host){
  if(host.nextElementSibling!==entry)host.after(entry)
  let label=(km()?'◈  ពិសោធន៍ 3D ថ្មី':'◈  Try the 3D challenge')+'  ·  '+n+'  →'
  if(entry.textContent!==label)entry.textContent=label
  entry.dataset.project=n
 }else entry.remove()
}
new MutationObserver(()=>{if(!frame)frame=requestAnimationFrame(sync)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open','lang']})
addEventListener('hashchange',()=>{
 token++
 if(!sharedLab())api?.dismiss()
 sync()
})
function classic(path){const e=new CustomEvent('scc:open3d',{detail:path});e.sccClassic=true;window.dispatchEvent(e)}
function fetchStudio(){
 if(api)return Promise.resolve(api)
 if(!load)load=new Promise((res,rej)=>{
   let script=document.createElement('script')
   script.src='/scc-study/computing-studio-v7.js'
   script.onload=()=>window.SCCstudio?res(api=window.SCCstudio):rej()
   script.onerror=()=>rej()
   document.head.append(script)
 }).catch(e=>{load=null;throw e})
 return load
}
function start(id,btn){
 const t=++token
 btn?.setAttribute('aria-busy','true')
 fetchStudio().then(ui=>{if(t===token)ui.open(id,{km:km(),classic,btn,cs})})
 .catch(()=>{if(t===token){api?.dismiss();if(!cs)classic(paths[(id||1)-1].split('#')[0]||'/chemistry');else entry.textContent=km()?'សាកល្បងម្ដងទៀត':'Could not load. Tap to retry.'}})
 .finally(()=>btn?.removeAttribute('aria-busy'))
}
entry.onclick=()=>start(+entry.dataset.project,entry)
document.addEventListener('click',e=>{last=e.target.closest?.('.s3Launch');setTimeout(()=>{last=null},0)},true)
window.addEventListener('scc:open3d',e=>{
 if(e.sccClassic)return
 const id=number(linked(last))||number(e.detail)||number(route())
 e.stopImmediatePropagation()
 start(id,last)
},true)
window.SCCstudioEntry=start
sync()
// Query strings on the bare domain take the legacy shell route. Use a fragment.
function sharedLab(){
 const hash=/^#lab3-(\d{1,3})$/.exec(location.hash)
 const id=Number(hash?.[1]||new URL(location.href).searchParams.get('lab3'))
 if(!Number.isInteger(id)||id<1||id>paths.length)return false
 if(hash){const u=new URL(location.href);u.hash='';history.replaceState(history.state,'',u)}
 start(id)
 return true
}
sharedLab()
})()
