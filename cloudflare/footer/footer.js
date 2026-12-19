// SCC footer recovery. Handle a detached service error over an otherwise working
// learning page. Do not intercept requests, change permissions or replace a 403 page.
;(()=>{
'use strict'
const root=document.getElementById('root')
if(!root||!document.body)return
const norm=s=>s.replace(/\s+/g,' ').trim()
const title=/^Error 403 [-–—] Forbidden$/i
const reason=/^The web app you have attempted to reach has blocked your access\.?$/i
let message,timer
function clear(){
 clearTimeout(timer)
 message?.remove()
 message=null
}
function inform(footer){
 if(message?.isConnected)return
 const khmer=/[ក-៿]/.test(footer.textContent)
 message=document.createElement('div')
 message.id='scc-link-notice'
 message.setAttribute('role','status')
 message.lang=khmer?'km':'en'
 message.style.cssText='position:static;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 14px;font:inherit;line-height:1.6;margin:10px 0;padding:8px 14px;border-radius:12px;background:#143934;color:white'
 const label=document.createElement('span')
 label.style.flex='1 1 190px'
 label.textContent=khmer?'មិនអាចបង្ហាញមាតិកាមួយផ្នែកបានទេ (403)។ អ្នកអាចបន្តរៀនបាន។':'Some content could not load (403). You can keep using this page.'
 const dismiss=document.createElement('button')
 dismiss.type='button'
 dismiss.textContent=khmer?'បិទ':'Dismiss'
 dismiss.style.cssText='background:#ffe1a0;color:#12352f;min-height:44px;min-width:44px;padding:6px 12px;border:0;border-radius:8px;font:inherit;cursor:pointer'
 dismiss.onclick=clear
 message.append(label,dismiss)
 footer.after(message)
 timer=setTimeout(clear,8000)
}
function recover(h){
 if(!h.isConnected||!title.test(norm(h.textContent)))return
 const p=h.nextElementSibling
 if(!p||p.tagName!=='P'||!reason.test(norm(p.textContent)))return
 const footer=root.querySelector('nav.help17')
 if(!footer||!root.querySelector('.scNav')||h.closest('article,pre,code,form,dialog,[contenteditable]'))return
 // A real error page, a lesson discussing HTTP, and a permission prompt must
 // remain intact. Only a separate two-line error panel can be detached.
 let panel=h.parentElement
 if(!panel||panel===document.body||panel===root||panel.children.length!==2)return
 if(root.contains(panel)&&!(p.id==='tryAgain'&&panel.id==='content'))return
 if(panel.querySelector('a,button,input,select,textarea,iframe,video'))return
 const text=norm(panel.textContent)
 while(panel.parentElement?.matches('div,section,aside')&&panel.parentElement!==root&&
   panel.parentElement.children.length===1&&norm(panel.parentElement.textContent)===text)
   panel=panel.parentElement
 if(panel.contains(root)||panel.contains(footer))return
 const floating=[panel,h.parentElement,h].some(el=>['fixed','absolute','sticky'].includes(getComputedStyle(el).position))
 if(!floating&&p.id!=='tryAgain')return
 panel.remove()
 inform(footer)
}
function inspect(node){
 if(node.nodeType!==1)return
 if(node.matches('h1'))recover(node)
 else if(node.matches('p')){const before=node.previousElementSibling;if(before?.matches('h1'))recover(before)}
 else if(node.childElementCount)node.querySelectorAll('h1').forEach(recover)
}
const watcher=new MutationObserver(changes=>{
 for(const change of changes){
  for(const node of change.addedNodes){
   if(node.nodeType===1)inspect(node)
   else if(node.nodeType===3&&node.parentElement?.matches('h1,p'))inspect(node.parentElement)
  }
 }
})
watcher.observe(document.body,{childList:true,subtree:true})
function reset(){clear();inspect(document.body)}
addEventListener('pagehide',clear)
addEventListener('pageshow',reset)
addEventListener('hashchange',reset)
reset()
})()
