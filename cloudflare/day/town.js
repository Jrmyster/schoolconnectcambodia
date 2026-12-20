let activeTown
function townState(scores){
 const goals=Array.from({length:12},(_,i)=>[0,1,2].filter(j=>read('future.work.1.goal.'+(i*3+j),false)===true).length)
 const policy=Array.from({length:6},(_,i)=>{const n=read('future.work.1.priority.'+i,-1);return n===0||n===1?n:-1})
 return {scores,goals,policy}
}
function mountTown(el,scores){
 if(activeTown?.host===el){activeTown.refresh(scores);return}
 activeTown?.dispose()
 const $=id=>q('#'+id,el)
 const name=i=>label(plans[i>>1][1+i%2][0],0)
 const action=(id,title,icon=title)=>'<button type="button" id="'+id+'" aria-label="'+title+'" title="'+title+'">'+icon+'</button>'
 const tools=[
  ['ctLeft',t('Rotate left','បង្វិលឆ្វេង'),'↶'],['ctRight',t('Rotate right','បង្វិលស្ដាំ'),'↷'],
  ['ctLess',t('Zoom out','បង្រួម'),'−'],['ctMore',t('Zoom in','ពង្រីក'),'+'],
  ['ctHome',t('Whole city','ទីក្រុងទាំងមូល')],['ctPause',t('Pause','ផ្អាក')],['ctNight',t('Night','យប់')]
 ]
 let state=townState(scores),base=false,mode=0,choice=read('future.work.1.project',0)
 if(!Number.isInteger(choice)||choice<0||choice>11)choice=0
 let selected=choice,night=false
 const quiet=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||html.hasAttribute('data-sd-quiet')||lite
 let paused=quiet(),visible=false,frame=0,prev=0,time=0,last=0,valid=true,renderer,dirtyMesh=true
 let rot=-.23,tilt=.67,zoom=1,cx=0,cz=0,cy=1.2,projection,pointers=new Map(),drag=false
 let growStart=-1,building=-1,lastBuilt=-1,drawNext=true
 const buildStages=[t('Open site','ទីតាំងទំនេរ'),t('Foundation','គ្រឹះ'),t('Under construction','កំពុងសាងសង់'),t('Complete','បានបញ្ចប់')]
 const groupNames=[t('Projects','គម្រោង'),t('Decisions','ការសម្រេចចិត្ត'),t('Landmarks','សំណង់')]
 const opt=(i,s)=>'<option value="'+i+'">'+s+'</option>'
 const changeBtn=t('Change this decision','ប្ដូរការសម្រេចចិត្ត')
 el.innerHTML=`<div class="ctHead"><h2>${t('My city in 3D','ទីក្រុងខ្ញុំជា 3D')}</h2><div id="ctStats"></div></div>
 <div class="ctBody"><div class="ctMain"><div id="ctStage">
 <canvas id="ctView" tabindex="0" aria-label="${t('City map. Drag to rotate, tap a site or use the controls below.','ផែនទីទីក្រុង។ អូសដើម្បីបង្វិល ប៉ះទីតាំង ឬប្រើប៊ូតុងខាងក្រោម។')}"></canvas>
 <div class="ctCompare"><button id="ctBase">${t('Starting city','ទីក្រុងដំបូង')}</button><button id="ctNow">${t('My city','ទីក្រុងខ្ញុំ')}</button></div>
 <div id="ctPin" aria-hidden="true"><span></span></div>
 <div id="ctTip">${t('Drag to rotate · Tap a site','អូសដើម្បីបង្វិល · ប៉ះទីតាំង')}</div>
 </div><div class="ctTools">${tools.map(r=>action(...r)).join('')}</div></div>
 <div class="ctPanel"><div class="ctTabs">${groupNames.map((s,j)=>action('ctTab'+j,s)).join('')}</div>
 <div id="ctDetails"></div>
 <div id="ctMessage" role="status"></div></div></div>`
 const view=$('ctView'),stage=$('ctStage'),pin=$('ctPin')
 function updateStats(){
  $('ctStats').textContent=state.goals.filter(x=>x===3).length+' / 12 '+groupNames[0]+'   ·   '+state.policy.filter(n=>n!==-1).length+' / 6 '+groupNames[1]+'   ·   '+state.scores.filter(Boolean).length+' / 16 '+groupNames[2]
 }
 function focusSite(){
  const [x,z]=townSites[selected]
  cx=x*.88;cz=z*.89;cy=1.08;zoom=2.32;tilt=.8;rot=-.24;wake()
 }
 function home(){
  zoom=1;rot=-.23;tilt=.67;cx=cz=0;cy=1.2;wake()
 }
 function setMotion(){
  const title=paused?t('Play','លេង'):t('Pause','ផ្អាក')
  const b=$('ctPause');b.textContent=title;b.title=title;b.setAttribute('aria-label',title)
 }
 function changeComparison(flag){
  base=flag
  $('ctBase').setAttribute('aria-pressed',String(flag))
  $('ctNow').setAttribute('aria-pressed',String(!flag))
  $('ctMessage').textContent=flag?t('Starting view only. Your progress is safe.','ទិដ្ឋភាពដំបូង។ លទ្ធផលអ្នកនៅដដែល។'):''
  dirtyMesh=true;growStart=-1;wake()
 }
 function animation(id){
  changeComparison(false)
  if(!paused&&id>=0){building=id;growStart=time}
  wake()
 }
 function details(){
  updateStats()
  mode=selected<12?0:selected>=28?1:2
  groupNames.forEach((_,j)=>$('ctTab'+j).setAttribute('aria-pressed',String(j===mode)))
  let content='',title=''
  const visit=action('ctFocus',t('Zoom to site','ពង្រីកទីតាំង'))
  if(mode===0){
   const n=state.goals[selected]
   title=name(selected)
   content=`<label for="ctChoose">${t('Project site','ទីតាំងគម្រោង')}</label><select id="ctChoose">${state.goals.map((k,i)=>opt(i,(k===3?'✓ ':'')+name(i))).join('')}</select>
   <h3>${buildStages[n]} · ${n}/3</h3>
   <div class="ctPhases">${buildStages.slice(1).map((s,i)=>'<span class="'+(i<n?'ctLit':'')+'">'+(i<n?'✓ ':'')+s+'</span>').join('')}</div>
   <p>${n===3?t('All three goals are checked. Explore another site or choose what to fund.','បានបំពេញគោលដៅទាំងបី។ មើលទីតាំងផ្សេង ឬជ្រើសគម្រោងដែលត្រូវផ្ដល់ថវិកា។'):t('Complete the work and check a goal to build one stage.','បំពេញកិច្ចការ ហើយគូសគោលដៅដើម្បីសាងសង់មួយដំណាក់កាល។')}</p>
   <div class="ctActions">${action('ctDo',t('Open project','បើកគម្រោង')+' ↓')+visit}</div>`
  }else if(mode===1){
   const i=selected-28,n=state.policy[i],choices=outlook.slice(i*3,i*3+3)
   title=n===-1?label(plans[i][0],0):label(choices[n],0)
   content=`<label for="ctChoose">${t('Funding priority','អាទិភាពថវិកា')}</label><select id="ctChoose">${plans.map(([r],j)=>opt(28+j,label(r,0))).join('')}</select>
   <div class="ctPolicies" role="group" aria-label="${changeBtn}">${choices.slice(0,2).map((r,j)=>'<button aria-pressed="'+(n===j)+'">'+label(r,0)+'</button>').join('')}</div>
   <p aria-live="polite">${n===-1?t('Choose a priority to see what changes. You can switch at any time.','ជ្រើសអាទិភាពដើម្បីមើលការផ្លាស់ប្ដូរ។ អ្នកអាចប្ដូរជម្រើសបានគ្រប់ពេល។'):label(choices[n],2)}</p>${visit}`
  }else{
   const i=selected-12,n=state.scores[i]
   title=label(parcels[i],0)
   content=`<label for="sdPlot">${t('Subject landmark','សំណង់តាមមុខវិជ្ជា')}</label><select id="sdPlot">${subjects.map((r,j)=>opt(j,(state.scores[j]?'✓ ':'')+label(parcels[j],0))).join('')}</select>
   <h3>${label(subjects[i],1)}</h3>
   <p>${t('Achievements','សមិទ្ធផល')} · ${n}</p><progress value="${Math.min(n,6)}" max="6" aria-label="${title}"></progress>
   <div class="sdSteps">${[t('1 · Build','១ · សាងសង់'),t('3 · Plant','៣ · ដាំដើមឈើ'),t('6 · Light','៦ · បំភ្លឺ')].map((s,j)=>'<span class="'+(n>=[1,3,6][j]?'lit':'')+'">'+s+'</span>').join('')}</div>
   <p>${t('Finish lessons, labs or daily questions in this subject.','បញ្ចប់មេរៀន លំហាត់ ឬសំណួរប្រចាំថ្ងៃក្នុងមុខវិជ្ជានេះ។')}</p>
   ${visit}<div><a href="#learn/${subjects[i][0]}/${parcels[i][2]}">${t('Start a lesson','ចាប់ផ្ដើមមេរៀន')} →</a> <a href="#learn/${subjects[i][0]}">${t('All topics','គ្រប់ប្រធានបទ')} →</a></div>`
  }
  $('ctDetails').innerHTML=content
  q('span',pin).textContent=title
  $('ctFocus').onclick=()=>{if(base)changeComparison(false);focusSite()}
  if(mode===2){
   $('sdPlot').value=String(selected-12)
   $('sdPlot').onchange=e=>{place=+e.target.value;write('day.plot',place);pick(12+place);$('sdPlot').focus({preventScroll:true})}
  }else{
   $('ctChoose').value=String(selected)
   $('ctChoose').onchange=e=>{pick(+e.target.value);$('ctChoose').focus({preventScroll:true})}
   if(mode===0)$('ctDo').onclick=()=>el.openProject(selected)
   else el.querySelectorAll('.ctPolicies button').forEach((b,j)=>b.onclick=()=>{
    el.setPolicy(selected-28,j)
    el.querySelectorAll('.ctPolicies button')[j].focus({preventScroll:true})
   })
  }
  wake()
 }
 function pick(id,focus=false){
  selected=id
  if(id<12)choice=id
  if(zoom>1.1||focus)focusSite()
  details()
 }
 function refresh(newScores,id=-1){
  const next=townState(newScores)
  if(id<0){
   let k=next.scores.findIndex((s,i)=>s!==state.scores[i])
   if(k>=0)id=k+12
  }
  const changed=JSON.stringify(state)!==JSON.stringify(next)
  state=next
  if(id>=0){
   lastBuilt=id;selected=id
   if(id<12)choice=id
   if(zoom>1.1)focusSite()
   animation(id)
  }else if(changed)animation(-1)
  if(changed||id>=0)details()
 }
 el.cityAction=id=>refresh(state.scores,id)
 el.visitSite=id=>{
  if(id!==undefined){if(base)changeComparison(false);pick(id)}
  if(lastBuilt>=0&&lastBuilt===selected){animation(lastBuilt);lastBuilt=-1}
 }
 $('ctBase').onclick=()=>changeComparison(true)
 $('ctNow').onclick=()=>{changeComparison(false);if(!paused){building=-2;growStart=time}}
 $('ctTab0').onclick=()=>pick(choice)
 $('ctTab1').onclick=()=>pick(28+(choice>>1))
 $('ctTab2').onclick=()=>pick(place+12)
 $('ctLeft').onclick=()=>{rot-=.42;wake()}
 $('ctRight').onclick=()=>{rot+=.42;wake()}
 $('ctHome').onclick=home
 const scaleBy=f=>{zoom=Math.min(4,Math.max(1,zoom*f));if(zoom===1){cx=cz=0;cy=1.2}wake()}
 $('ctMore').onclick=()=>{if(zoom===1){const [x,z]=townSites[selected];cx=x*.43;cz=z*.43}scaleBy(1.34)}
 $('ctLess').onclick=()=>scaleBy(1/1.34)
 $('ctPause').onclick=()=>{paused=!paused;growStart=-1;setMotion();wake()}
 $('ctNight').onclick=()=>{night=!night;stage.classList.toggle('ctNight',night);$('ctNight').setAttribute('aria-pressed',String(night));wake()}
 $('ctNight').setAttribute('aria-pressed','false')
 setMotion()
 view.onkeydown=e=>{
  const act={ArrowLeft:'ctLeft',ArrowRight:'ctRight','+':'ctMore','=':'ctMore','-':'ctLess',Home:'ctHome',' ':'ctPause'}[e.key]
  if(act){e.preventDefault();$(act).click()}
 }
 function distance(){
  const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)
 }
 view.onpointerdown=e=>{
  if(!pointers.size)drag=false
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  view.setPointerCapture(e.pointerId)
 }
 view.onpointermove=e=>{
  const last=pointers.get(e.pointerId)
  if(!last)return
  const dx=e.clientX-last.x,dy=e.clientY-last.y
  if(!drag&&Math.abs(dx)+Math.abs(dy)<5)return
  drag=true
  const d=pointers.size===2?distance():0
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(d)scaleBy(distance()/d)
  else{rot+=dx*.009;tilt=Math.max(.34,Math.min(1.36,tilt+dy*.006));wake()}
 }
 view.onlostpointercapture=view.onpointercancel=e=>pointers.delete(e.pointerId)
 view.onpointerup=e=>{
  if(!pointers.delete(e.pointerId)||drag||!projection)return
  const r=view.getBoundingClientRect()
  let hit=-1,best=Math.max(23,r.width*.05)
  townSites.forEach(([x,z],i)=>{
   for(const y of [0,.8]){
    const [u,v]=projection.project(x,y,z,r.width,r.height),d=Math.hypot(e.clientX-r.left-u,e.clientY-r.top-v)
    if(d<best){best=d;hit=i}
   }
  })
  if(hit>=0)pick(hit)
 }
 function paint(){
  const W=view.clientWidth,H=view.clientHeight
  if(!W||!H)return
  if(!renderer){
   renderer=townRenderer(view)
   if(renderer.paper){paused=true;setMotion()}
  }
  const ratio=Math.min(1.75,devicePixelRatio||1,Math.sqrt(1500000/(W*H)))
  if(view.width!==Math.round(W*ratio)||view.height!==Math.round(H*ratio)){
   view.width=Math.round(W*ratio);view.height=Math.round(H*ratio)
  }
  if(dirtyMesh){
   renderer.set(townModel(base?{scores:Array(16).fill(0),goals:Array(12).fill(0),policy:Array(6).fill(-1)}:state,lite||renderer.paper))
   dirtyMesh=false
  }
  const C=Math.cos(rot),S=Math.sin(rot),T=Math.sin(tilt),U=Math.cos(tilt)
  const units=Math.min(W/(31.7*Math.abs(C)+21.7*Math.abs(S)),H/((31*Math.abs(S)+21*Math.abs(C))*T+6*U))*zoom
  const sx=units/W*2,sy=units/H*2
  projection={center:[cx,cy,cz],rot:[C,S,T,U],scale:[sx,sy],project(x,y,z,w,h){
   x-=cx;y-=cy;z-=cz
   const a=x*S+z*C
   return [(1+sx*(x*C-z*S))*w/2,(1-sy*(y*U-a*T))*h/2,y*T+a*U]
  }}
  const delta=time-growStart
  const growth=b=>{
   if(growStart<0||paused||b.id<0||building!==-2&&b.id!==building||b.motion)return 1
   const phase=Math.min(1,Math.max(0,(delta-(building===-2?b.id*.037:0))/.82))
   return phase*phase*(3-2*phase)
  }
  growth.moving=growStart>=0&&!paused&&delta<(building===-2?2.1:.83)
  if(!growth.moving)growStart=-1
  renderer.draw(projection,time,night,growth)
  const [x,z]=townSites[selected],height=selected<12?[1.16,.65,1.36,2.23][base?0:state.goals[selected]]:1.7
  const [a,b]=projection.project(x,height,z,W,H)
  pin.hidden=base||a<0||a>W||b<0||b>H
  pin.style.left=Math.max(65,Math.min(W-65,a))+'px'
  pin.style.top=Math.max(93,b)+'px'
 }
 function run(now){
  frame=0
  if(!valid||!visible||document.hidden||!el.isConnected)return
  const interval=renderer?.paper?170:1000/30
  if(drawNext||now-last>=interval-1){
   if(!paused)time+=Math.min(.12,(now-(prev||now))/1000)
   last=prev=now;drawNext=false;paint()
  }
  if(!paused)frame=requestAnimationFrame(run)
 }
 function wake(){drawNext=true;if(!frame&&visible&&valid)frame=requestAnimationFrame(run)}
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;prev=0;if(visible)wake()},{rootMargin:'66px'})
 const resize=new ResizeObserver(wake)
 view.onwebglcontextlost=e=>{e.preventDefault();valid=false}
 view.onwebglcontextrestored=()=>{renderer=null;dirtyMesh=true;valid=true;wake()}
 observer.observe(stage);resize.observe(stage)
 document.addEventListener('visibilitychange',wake)
 activeTown={host:el,refresh,dispose(){
  valid=false;cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();renderer?.dispose()
  document.removeEventListener('visibilitychange',wake);view.onwebglcontextrestored=null
 }}
 changeComparison(false);details()
}
