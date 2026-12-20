// Keep the feature outside the app's managed lesson and lab controls.
;(()=>{
 if(window.sccAutomationFeature||!document.getElementById('root'))return
 window.sccAutomationFeature=true
 const here='/scc-study/computing-automation'
 const routes=new Set(['#learn/future','#learn/future/post-scarcity-economics','#learn/future/robotics-automation','#learn/future/resource-based-economics','#learn/future/automated-manufacturing','#original/transition'])
 let queued=false
 function update(){
  queued=false
  const hash=location.hash, old=document.getElementById('sccAutomation')
  const anchor=routes.has(hash)&&document.querySelector(hash==='#original/transition'?'.oldLib #end-of-scarcity':'main .courses .cxLevels')
  if(!anchor){old?.remove();return}
  const km=/[ក-៿]/.test((document.querySelector('.sixBar a')||document.querySelector('aside nav a'))?.textContent||'')||document.documentElement.lang==='km'
  const key=hash+km
  if(old?.dataset.key===key&&old.parentNode===anchor.parentNode)return
  old?.remove()
  const host=document.createElement('div')
  host.id='sccAutomation';host.dataset.key=key;host.lang=km?'km':'en'
  host.style.cssText='display:block;position:relative;margin:18px 0 23px;min-width:0;max-width:100%;isolation:isolate'
  // A shadow tree keeps both the legacy theme and 3D challenge CSS independent.
  const root=host.attachShadow({mode:'open'})
  root.innerHTML=`<style>
   a{display:grid;grid-template-columns:clamp(180px,25%,320px) 1fr auto;align-items:center;overflow:hidden;background:linear-gradient(118deg,#134746,#072e32 75%);color:#fff9e3;border:1px solid #759c86;border-radius:19px;text-decoration:none;font:600 16px/1.55 var(--sd-face,system-ui),sans-serif;box-shadow:0 6px 19px #0327271f}
   a:focus-visible{outline:3px solid #fcd36e;outline-offset:3px}a:hover{border-color:#ffda8c}
   img{width:100%;height:100%;min-height:136px;max-height:220px;object-fit:cover;object-position:72% 42%}
   div{padding:17px clamp(15px,2vw,28px)}small{color:#83ecd0;font-size:13px;letter-spacing:.04em}
   b{display:block;font-size:clamp(19px,1.8vw,26px);font-weight:800;line-height:1.42;margin:3px 0}
   span{color:#daeee9;font-size:15px}strong{font-size:15px;color:#123731;background:#ffe195;border-radius:13px;padding:12px 17px;margin:0 19px 0 0;white-space:nowrap}
   :host([lang=km]) *{line-height:1.9;letter-spacing:0}
   @media(max-width:1000px){a{grid-template-columns:32% 1fr}img{grid-row:1/3;max-height:none}strong{justify-self:start;margin:0 16px 16px}}
   @media(max-width:620px){a{display:block}img{height:134px;object-position:70% 45%;display:block}strong{display:block;text-align:center}div{padding:11px 16px}span{font-size:14px}}
  </style>
  <a href="${here}${km?'?lang=km':''}"><img alt="" src="${here}-v2.webp" width="320" height="176"><div><small>${km?'អរិយធម៌ជឿនលឿន · វីដេអូ':'ADVANCED CIVILIZATION · VIDEO'} · 2:38</small>
  <b>${km?'ស្វ័យប្រវត្តិកម្ម ប្រាក់ឈ្នួល និងអនាគតនៃប្រាក់':'Automation, wages and the future of money'}</b>
  <span>${km?'បើអាវចុះថ្លៃ ហេតុអ្វីបានជាកម្មករទិញបានតិចជាងមុន?':'If shirts get cheaper, why might a worker afford fewer of them?'}</span></div>
  <strong>▶ &nbsp;${km?'មើល និងសាកល្បង':'Watch & experiment'}</strong></a>`
  anchor.before(host)
 }
 function schedule(){
  if(queued||(!routes.has(location.hash)&&!document.getElementById('sccAutomation')))return
  queued=true;requestAnimationFrame(update)
 }
 addEventListener('hashchange',schedule)
 new MutationObserver(schedule).observe(document.getElementById('root'),{childList:true,subtree:true,characterData:true})
 schedule()
})()
