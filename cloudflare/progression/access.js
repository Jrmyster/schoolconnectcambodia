const lakeCSS=/*LAKECSS*/
function controls(root,scene,t,compact=false){
 const art=riverArt(root.querySelector('canvas'),scene),button=(k)=>root.querySelector('[data-view="'+k+'"]')
 for(const k of [-1,0,1])button(k).onclick=()=>art.move(k)
 const paint=()=>{button('play').textContent=art.playing?t('Pause','ផ្អាក'):t('Play','លេង')}
 button('play').onclick=()=>{art.motion();paint()};paint()
 return art
}
function view(t,scene){
 const text=scene?t('Village network','បណ្ដាញភូមិ'):t('Riverside school','សាលាមាត់ទន្លេ')
 return '<div class="view"><canvas tabindex="0" role="img" aria-label="'+text+' · '+t('Drag or use arrow keys to turn','អូសឬប្រើព្រួញដើម្បីបង្វិល')+'"></canvas><div class="key"><span><i></i>'+t('Watching','កំពុងមើល')+'</span><span><i></i>'+t('Waiting','កំពុងរង់ចាំ')+'</span></div><div class="toolbar">'+[-1,0,1].map((k,i)=>'<button data-view="'+k+'" aria-label="'+[t('Rotate left','បង្វិលឆ្វេង'),t('Reset view','ទិដ្ឋភាពដើម'),t('Rotate right','បង្វិលស្ដាំ')][i]+'">'+['↶',t('Recenter','កណ្ដាល'),'↷'][i]+'</button>').join('')+'<button data-view="play"></button></div></div>'
}
const waterIcon='<svg class="gem" viewBox="0 0 40 40" fill="none" stroke="#ffda83" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19L20 6l17 13H3M9 19v10m22-10v10M17 29v-6h6v6M20 6V2M3 33q4-4 8 0t9 0t9 0t8 0M10 13l-3-4m23 4 3-4"/></svg>'
function classroom(host,L,km,choose,open){
 host.lang=km?"km":"en"
 const r=host.shadowRoot,t=(a,b)=>km?b:a,$=k=>r.getElementById(k)
 const title=t('The riverside school','សាលាមាត់ទន្លេ')
 const lv=km?['មធ្យមសិក្សាបឋមភូមិ','មធ្យមសិក្សាទុតិយភូមិ','បរិញ្ញាបត្រ','ស្រាវជ្រាវ']:['Lower secondary','Upper secondary','Undergraduate','Research']
 const step=(k,txt)=>'<div class="step"><b>'+txt+'</b><button id="'+k+'Less" aria-label="'+t('Fewer ','បន្ថយ ')+txt+'">−</button><span id="'+k+'"></span><button id="'+k+'More" aria-label="'+t('More ','បន្ថែម ')+txt+'">+</button></div>'
 const goal=[t('Give every student a tablet.','ចែកថេប្លេតឱ្យសិស្សគ្រប់គ្នា។'),t('Can all 12 watch at once?','តើសិស្ស១២នាក់អាចមើលព្រមគ្នាទេ?'),t('Teach 12 with 8 credits.','បង្រៀនសិស្ស១២នាក់ដោយប្រើ៨ពិន្ទុ។'),t('Keep all 12 watching after a fault.','ធានាឱ្យសិស្ស១២នាក់មើលបានពេលមានបញ្ហា។')][L]
 const hint=[t('The video is free. Add four tablets at a time and watch the screens light up.','វីដេអូឥតគិតថ្លៃ។ បន្ថែមថេប្លេតម្ដង៤ រួចមើលអេក្រង់ភ្លឺ។'),t('Each student needs a tablet and one live stream. Copying the lesson costs nothing.','សិស្សម្នាក់ត្រូវការថេប្លេតមួយនិងការផ្សាយមួយ។ ចម្លងមេរៀនឥតថ្លៃ។'),t('Four tablets cost 2 credits. Four streams cost 1. Saving the video offline on all tablets costs 2 once.','ថេប្លេត៤តម្លៃ២ពិន្ទុ។ ការផ្សាយ៤តម្លៃ១។ ទុកវីដេអូក្រៅបណ្ដាញលើគ្រប់ថេប្លេតចំណាយ២ម្ដង។'),t('A network fault removes four streams. Compare spare capacity with advance downloads on a 9-credit budget.','បណ្ដាញខូចបាត់ការផ្សាយ៤។ ប្រៀបធៀបសមត្ថភាពបម្រុងនិងការទាញទុកមុនដោយថវិកា៩ពិន្ទុ។')][L]
 r.innerHTML='<style>'+lakeCSS+'</style><details '+(open?'open':'')+'><summary>'+waterIcon+'<span>'+title+'<small>3D · '+lv[L]+'</small></span></summary><nav id="levels"></nav><div class="board">'+view(t,false)+'<div class="work"><h3>'+goal+'</h3><p class="desc">'+hint+'</p><div class="counts">'+t('Watching now','កំពុងមើល')+'<strong id="now"></strong></div><div class="meter" id="meter"></div>'+step('devices',t('Tablets','ថេប្លេត'))+(L?step('streams',t('Live streams','ការផ្សាយផ្ទាល់')):'')+(L>=2?'<div class="switches"><button id="live">'+t('Stream','ផ្សាយផ្ទាល់')+'</button><button id="offline">'+t('Save offline','ទាញទុកមុន')+'</button></div><b id="price"></b>':'')+'<p class="insight" aria-live="polite" id="why"></p>'+(L>=2?'<label>'+t('Explain the trade-off','ពន្យល់ជម្រើស')+'<textarea id="reason" maxlength="450"></textarea></label>':'')+'<div class="switches"><button id="check" class="cta">'+t('Check','ពិនិត្យ')+'</button><button id="reset">'+t('Restart','ចាប់ផ្ដើមម្ដងទៀត')+'</button></div><p id="feedback" role="status" class="result"></p></div></div></details>'
 const art=controls(r,0,t);host.dispose=art.dispose
 const key=i=>'path.v1.281.'+i
 function menu(){
  $('levels').innerHTML=lv.map((label,i)=>'<button aria-pressed="'+(i===L)+'">'+(get(key(i),false)?'✓ ':'')+label+'</button>').join('')
  Array.from($('levels').children).forEach((e,i)=>e.onclick=()=>choose(281,i))
 }
 menu()
 let devices,streams,offline,ok
 function refresh(){
  const active=offline?12:Math.max(0,streams-(L===3?4:0)),served=Math.min(devices,active),cost=devices/2+(offline?2:streams/4),budget=6+L
  ok=served===12&&(L<2||cost<=budget)
  $('now').textContent=served+' / 12'
  $('meter').innerHTML=Array.from({length:12},(_,n)=>'<i class="'+(n<served?'lit':'')+'"></i>').join('')
  for(const [k,v] of [['devices',devices],['streams',streams]])if($(k)){
   $(k).textContent=offline&&k==='streams'?'—':v
   $(k+'Less').disabled=v<=0||offline&&k==='streams'
   $(k+'More').disabled=v>=(k==='streams'&&L===3?16:12)||offline&&k==='streams'
  }
  if(L>=2){
   $('price').textContent=t('Cost','ចំណាយ')+' · '+cost+' / '+budget+(L===3&&!offline?t('   (2 per 4 tablets, 1 per 4 streams)','   (ថេប្លេត៤តម្លៃ២ ការផ្សាយ៤តម្លៃ១)'):L===3?t('   (offline fee 2)','   (ថ្លៃទាញទុក២)'):'')
   $('live').setAttribute('aria-pressed',!offline);$('offline').setAttribute('aria-pressed',offline)
  }
  const cause=served===12?(ok?t('All 12 have access.','ទាំង១២នាក់អាចមើលបាន។'):t('Everyone can watch, but you are over budget.','គ្រប់គ្នាមើលបាន តែលើសថវិកា។')):devices===active?t('Both limits matter. Increase tablets and streams.','កត្តាទាំងពីរមានកំណត់។ បន្ថែមថេប្លេតនិងការផ្សាយ។'):devices<active?t('More students need tablets.','សិស្សនៅខ្វះថេប្លេត។'):t('The network is full. Extra tablets alone cannot help.','បណ្ដាញពេញ។ បន្ថែមតែថេប្លេតមិនគ្រប់ទេ។')
  $('why').textContent=(served<12?(12-served)+t(' waiting. ',' នាក់កំពុងរង់ចាំ។ '):'')+cause+(L===3&&!offline?' '+active+t(' streams still work.',' ការផ្សាយនៅដំណើរការ។'):'')
  $('feedback').textContent=''
  art.show({devices,served})
 }
 function reset(){devices=L?8:4;streams=L?L===3?12:4:12;offline=false;if($('reason'))$('reason').value='';refresh()}
 for(let k of ['devices','streams'])for(let side of ['Less','More'])if($(k+side))$(k+side).onclick=()=>{const d=side==='Less'?-4:4;if(k==='devices')devices+=d;else streams+=d;refresh()}
 if(L>=2){$('live').onclick=()=>{offline=false;refresh()};$('offline').onclick=()=>{offline=true;refresh()}}
 $('reset').onclick=reset
 $('check').onclick=()=>{
  if(!ok){$('feedback').textContent=t('Try again. Check the limit above.','ព្យាយាមម្ដងទៀត។ ពិនិត្យកត្តាកំណត់ខាងលើ។');return}
  if(L>=2&&!$('reason').value.trim()){$('feedback').textContent=t('Write down why your choice worked.','សរសេរមូលហេតុដែលជម្រើសនេះជោគជ័យ។');$('reason').focus();return}
  const prior=get(key(L),false)
  if(save(key(L),true)){menu();if(!prior)window.dispatchEvent(new CustomEvent('scc-achievement',{detail:['path',281]}))}
  $('feedback').textContent=t('✓ Goal reached. Free copies still need equipment.','✓ បានសម្រេច។ ច្បាប់ចម្លងឥតថ្លៃក៏ត្រូវការឧបករណ៍។')+(L>=2?t(' Discuss your reasoning with a partner.',' ពិភាក្សាហេតុផលជាមួយមិត្ត។'):'')
 }
 reset()
}
class VillageView extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'})}
 disconnectedCallback(){this.art?.dispose();this.art=null}
 draw(km,step){
  const r=this.shadowRoot,t=(a,b)=>km?b:a,mini=step!==null
  if(this.km!==km||!this.art||mini!==this.mini){
   this.art?.dispose();this.km=km;this.lang=km?'km':'en';this.mini=mini
   r.innerHTML='<style>'+lakeCSS+'</style><div class="lake"><div class="work"><h3>'+t('One lesson, three homes','មេរៀនមួយ ផ្ទះបី')+'</h3></div>'+view(t,true)+'<div class="work"><div class="counts">'+t('Homes watching','ផ្ទះកំពុងមើល')+'<strong></strong></div>'+(mini?'':'<div class="switches"><button>'+t('1 stream','ផ្សាយ១')+'</button><button>'+t('2 streams','ផ្សាយ២')+'</button><button>'+t('3 streams','ផ្សាយ៣')+'</button></div>')+'<p class="desc" aria-live="polite"></p></div></div>'
   this.scenario=null;this.art=controls(r,true,t)
   r.querySelectorAll('.switches button').forEach((b,i)=>b.onclick=()=>this.display(i+1))
   this.display(1)
  }
  if(mini && this.scenario!==step){this.scenario=step;this.display(3-step)}
 }
 display(n){
  const r=this.shadowRoot,t=(a,b)=>this.km?b:a
  this.art.show({served:n*4,offline:this.mini&&n===3})
  r.querySelector('strong').textContent=n+' / 3'
  r.querySelectorAll('.switches button').forEach((b,i)=>b.setAttribute('aria-pressed',i+1===n))
  r.querySelector('p').textContent=this.mini?[t('A call uses one of the two streams. Two homes must wait.','ការហៅវីដេអូប្រើមួយក្នុងចំណោមពីរ។ ផ្ទះពីរត្រូវរង់ចាំ។'),t('Two live streams for three homes. One home must wait.','អាចផ្សាយផ្ទាល់បានពីរសម្រាប់ផ្ទះបី។ ផ្ទះមួយត្រូវរង់ចាំ។'),t('All three homes saved a free copy earlier. No live stream is needed.','ផ្ទះទាំងបីបានទាញវីដេអូឥតគិតថ្លៃទុកមុន។ មិនត្រូវការការផ្សាយផ្ទាល់ទេ។')][n-1]:n<3?t('Each home shares one screen. '+(3-n)+' still waiting. Try a wider network.','ផ្ទះមួយប្រើអេក្រង់មួយ។ នៅសល់ '+(3-n)+' ផ្ទះរង់ចាំ។ សាកបង្កើនសមត្ថភាពបណ្ដាញ។'):t('All three homes can watch together. No extra copies were needed.','ផ្ទះទាំងបីអាចមើលព្រមគ្នា។ មិនចាំបាច់ចម្លងបន្ថែមទេ។')
 }
}
customElements.define('scc-village-view',VillageView)
function lakeside(km){
 const on=location.hash==='#learn/future/post-scarcity-economics'&&!document.querySelector('.cxPlay')
 const targets=on?[...document.querySelectorAll('.courses .exLesson .mxBoard>.mxStage,.courses .sixSplit .sixBox>.cxViewport')]:[]
 for(let el of document.querySelectorAll('scc-village-view'))if(!targets.includes(el.nextElementSibling))el.remove()
 for(const node of targets){
  let el=node.previousElementSibling
  if(el?.localName!=='scc-village-view'){el=new VillageView();node.before(el)}
  const box=node.closest('.sixBox'),input=box?.querySelector('input[type=range]')
  el.draw(km,box?Number(input?.value||0):null)
 }
}
const lakeStyle=document.createElement('style')
lakeStyle.textContent='scc-village-view+.mxStage,scc-village-view+.cxViewport{display:none!important} .courses .sixBox:has(>scc-village-view){min-width:0} .courses .mxBoard:has(>scc-village-view){align-items:center} @media(max-width:760px){.courses .sixSplit:has(scc-village-view),.courses .mxBoard:has(scc-village-view){grid-template-columns:minmax(0,1fr)!important}}'
document.head.append(lakeStyle)
document.addEventListener('input',e=>{if(e.target.matches('.sixBox input[type=range]'))requestAnimationFrame(schedule)})
