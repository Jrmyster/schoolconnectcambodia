const plates=/*PLATES*/
const localStyle=/*TIME_CSS*/
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData
function orbit(root,km,run){
 const label=(a,b)=>km?b:a
 const canvas=root.querySelector('canvas'),draw=renderer(canvas)
 let drag=null,turn=0,tilt=0,zoom=1,visible=false,raf=0,previous=0,off=false,dirty=true
 const action=k=>root.querySelector('[data-c="'+k+'"]')
 function move(h,v=0){turn+=h;tilt=min(.84,max(-.55,tilt+v));dirty=true;start()}
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>drag=null
 canvas.onpointermove=e=>{if(drag){move((e.clientX-drag[0])*.014,(e.clientY-drag[1])*.008);drag=[e.clientX,e.clientY]}}
 canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();move(e.key==='ArrowLeft'?-.22:e.key==='ArrowRight'?.22:0,e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0)}}
 action('l').onclick=()=>move(-.38);action('r').onclick=()=>move(.38)
 function home(){turn=0;tilt=0;zoom=1;action('z').setAttribute('aria-pressed','false');move(0)}
 action('home').onclick=home
 action('z').onclick=()=>{zoom=zoom===1?1.34:1;action('z').setAttribute('aria-pressed',zoom!==1);move(0)}
 function start(){if(visible&&!raf&&!off)raf=requestAnimationFrame(tick)}
 function tick(now){
  raf=0
  if(!visible||off)return
  if(!dirty&&now-previous<47){start();return}
  const dt=previous?min(.15,(now-previous)/1000):0;previous=now;dirty=false
  let [i,t,a,b,s,state,again]=run(dt)
  const w=max(260,min(1024,Math.round(canvas.clientWidth*min(devicePixelRatio||1,2))))
  if(canvas.width!==w){canvas.width=w;canvas.height=Math.round(w*9/16)}
  draw(i,t,turn+a,b+tilt,s*zoom,state)
  if(again)start()
  else previous=0
 }
 const view=new IntersectionObserver(([e])=>{visible=e.isIntersecting;previous=0;dirty=true;start()})
 const size=new ResizeObserver(()=>move(0))
 size.observe(canvas);view.observe(canvas)
 return {home,paint:()=>move(0),remove(){off=true;view.disconnect();size.disconnect();cancelAnimationFrame(raf)}}
}
function controls(t,lab=false){
 return '<div class="tools"><button class="arr" data-c="l" aria-label="'+t('Turn left','បង្វិលឆ្វេង')+'">↶</button><button data-c="home">'+t('Center','កណ្ដាល')+'</button><button class="arr" data-c="r" aria-label="'+t('Turn right','បង្វិលស្ដាំ')+'">↷</button><button data-c="z" aria-pressed="false">'+t('Zoom','ពង្រីក')+'</button>'+(lab?'<button data-c="motion"></button>':'')+'</div>'
}
function wingView(root,km,read){
 let time=0,active=!still()
 const view=orbit(root,km,dt=>[21,time+=active?dt:0,0,0,1,read(),active])
 const motion=root.querySelector('[data-c="motion"]')
 function name(){motion.textContent=active?km?'ផ្អាក':'Pause':km?'លេង':'Play'}
 motion.onclick=()=>{active=!active;name();view.paint()};name()
 return view
}
function gallery(root,km,t,state){
 const $=id=>root.querySelector('#'+id),title=r=>r[km?2:1],caption=r=>r[km?4:3]
 const paperTitles=[t('Rock record','កំណត់ត្រាថ្ម'),t('Life’s branches','មែកធាងជីវិត'),t('Human relatives','សាច់ញាតិមនុស្ស')]
 const notes=[t('The Britannica chart covers only the last 650 million years. Read upward from the bottom. Its dates are older estimates. Our film uses updated dates and expands recent time.','តារាង Britannica គ្របដណ្ដប់ត្រឹម ៦៥០ លានឆ្នាំចុងក្រោយ។ អានពីក្រោមឡើងលើ។ ភាពយន្តនេះប្រើកាលបរិច្ឆេទថ្មី និងពង្រីកពេលវេលាថ្មីៗ។'),
 t('The Visual Capitalist illustration follows one winding route. A real family tree branches. The fish, mammals and primates here illustrate groups, not an unbroken list of direct ancestors.','រូបរបស់ Visual Capitalist បង្ហាញផ្លូវកោងមួយ។ មែកធាងខ្សែពូជពិតមានច្រើនសាខា។ ត្រី ថនិកសត្វ និងព្រីម៉ាតនៅទីនេះតំណាងឱ្យក្រុមផ្សេងៗ មិនមែនសុទ្ធតែជាបុព្វបុរសផ្ទាល់ទេ។'),
 t('This familiar line of walkers leaves out cousins. Several human species lived at the same time. People and living chimpanzees share an older ancestor. Compare the hip, arms and stride.','រូបមនុស្សដើរជាជួរមិនបង្ហាញសាខាផ្សេងទៀតទេ។ មនុស្សច្រើនប្រភេទធ្លាប់រស់នៅស្របពេលគ្នា។ មនុស្សនិងស្វាស៊ីមប៉ង់សេមានបុព្វបុរសរួម។ ប្រៀបធៀបត្រគាក ដៃ និងជំហាន។')]
 root.innerHTML=`<div class="headline"><div><div class="kicker">${t('Evolution · 3D film','ការវិវត្តន៍ · ភាពយន្ត 3D')}</div><h2>${t('Life across 4.6 billion years','ជីវិតក្នុងរយៈពេល ៤,៦ ពាន់លានឆ្នាំ')}</h2></div><button id="go" class="watch"></button></div>
 <div class="story"><div class="viewport"><canvas tabindex="0"></canvas><span class="yr" id="age"></span>
 <div class="track"><span id="fill"></span>${chapters.map((r,i)=>r[6]?'<em style="left:'+((i+.5)/22*100)+'%"></em>':'').join('')}</div>${controls(t)}</div>
 <aside><div class="kicker" id="kind"></div><h3 id="subject"></h3><p id="info"></p>
 <label>${t('Choose a scene','ជ្រើសឈុត')}<select id="era">${chapters.map((r,i)=>'<option value="'+i+'">'+(i+1)+' · '+title(r)+'</option>').join('')}</select></label>
 <div class="row"><button id="prev">← ${t('Back','ថយ')}</button><button id="next">${t('Next','បន្ទាប់')} →</button></div>
 <small>${t('Drag to rotate. Pause to inspect a trait.','អូសដើម្បីបង្វិល។ ផ្អាកដើម្បីមើលលក្ខណៈ។')}</small></aside></div>
 <div class="epochs"><button id="testMoths">${t('Try natural selection · Change the habitat ↓','សាកជម្រើសធម្មជាតិ · ប្ដូរទីជម្រក ↓')}</button><strong>${t('The five major mass extinctions','ការផុតពូជធំៗទាំងប្រាំ')}</strong>
 <div class="jumps">${chapters.map((r,i)=>r[6]?'<button data-jump="'+i+'"><b>'+age(r,km)+'</b>'+title(r)+'</button>':'').join('')}</div>
 <p>${t('The scenes show different branches of life. Each lasts five seconds, so the gaps in time vary. Ages are approximate. Models, clothing and colors are illustrative.','ឈុតទាំងនេះបង្ហាញសាខាផ្សេងៗនៃជីវិត។ ឈុតនីមួយៗមានរយៈពេលប្រាំវិនាទី តែចន្លោះពេលពិតខុសៗគ្នា។ អាយុជាតម្លៃប្រហែល។ គំរូ សម្លៀកបំពាក់ និងពណ៌គ្រាន់តែជាឧទាហរណ៍។')}</p></div>
 <details><summary>${t('Explore the three original illustrations','ស្វែងយល់ពីរូបដើមទាំងបី')}</summary>
 <div class="papers">${plates.map((p,i)=>'<button data-sheet="'+i+'"><img loading="lazy" alt="" src="'+p+'">'+paperTitles[i]+'</button>').join('')}</div>
 <div class="reader"><p id="note"></p><div><img id="sheet" tabindex="0" role="button" aria-pressed="false"></div><p><button id="match"></button></p></div></details>
 <details><summary>${t('Evidence and dates','ភស្តុតាង និងកាលបរិច្ឆេទ')}</summary>
 <div class="sources"><a href="https://naturalhistory.si.edu/education/teaching-resources/life-science/early-life-earth-animal-origins">${t('Smithsonian · First life','Smithsonian · ជីវិតដំបូង')}</a><a href="https://www.nps.gov/subjects/fossils/mass-extinctions-through-geologic-time.htm">${t('NPS · Extinctions','NPS · ការផុតពូជ')}</a><a href="https://humanorigins.si.edu/education/introduction-human-evolution">${t('Smithsonian · Human origins','Smithsonian · ដើមកំណើតមនុស្ស')}</a></div></details>`
 const video=state.film??={n:10,sec:0,poster:true,ended:false}
 let playing=false,loop=0,moving=!still(),page=0
 const canvas=root.querySelector('canvas')
 function update(){
 const r=chapters[video.n]
 $('era').selectedIndex=video.n
 $('age').textContent=age(r,km)
 $('subject').textContent=title(r);$('info').textContent=caption(r)
 canvas.setAttribute('aria-label',title(r)+' · '+t('3D model. Use arrow keys to turn.','គំរូ 3D។ ប្រើព្រួញដើម្បីបង្វិល។'))
 $('kind').classList.toggle('hot',!!r[6])
 $('kind').textContent=r[6]?t('Mass extinction ','ការផុតពូជធំ ')+r[6]+' / 5':t('Scene ','ឈុត ')+(video.n+1)+' / 22'
 $('prev').disabled=!video.n;$('next').disabled=video.n===21
 root.querySelectorAll('[data-jump]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.jump)===video.n))
 $('go').textContent=playing?t('Ⅱ Pause film','Ⅱ ផ្អាកភាពយន្ត'):video.ended?t('↻ Replay','↻ មើលឡើងវិញ'):video.poster?t('▶ Play film · 1:50','▶ ចាក់ភាពយន្ត · 1:50'):t('▶ Play from here','▶ ចាក់ពីទីនេះ')
 }
 const view=orbit(root,km,dt=>{
 if(playing){
  video.sec+=dt
  if(video.sec>=5){
   if(video.n<21){video.n++;video.sec-=5}
   else{video.ended=true;video.sec=5;playing=false}
   update()
  }
 }else if(moving)loop+=dt
 $('fill').style.width=(video.poster?0:(video.n+video.sec/5)*100/22)+'%'
 const frame=shot(video.n,video.poster?2.6:video.sec)
 if(!playing&&moving)frame[1]+=loop
 return [...frame,playing||moving]
 })
 function seek(i,start=false){video.n=min(21,max(0,i));video.poster=video.ended=false;video.sec=0;loop=0;moving=!still()&&!start;playing=start;view.home();update()}
 canvas.addEventListener('pointerdown',()=>{if(playing){playing=false;moving=false;update()}})
 $('go').onclick=()=>{
 if(video.poster||video.ended){seek(0,true);return}
 playing=!playing;moving=false;loop=0;update();view.paint()
 }
 $('era').onchange=e=>seek(+e.target.value)
 $('prev').onclick=()=>seek(video.n-1);$('next').onclick=()=>seek(video.n+1)
 root.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{seek(+b.dataset.jump);canvas.scrollIntoView({block:'center'})})
 $('testMoths').onclick=()=>{
  playing=false;moving=false;update()
  const destination=root.nextElementSibling
  destination.scrollIntoView({block:'start'});destination.querySelector('canvas').focus({preventScroll:true})
 }
 const papers=Array.from(root.querySelectorAll('[data-sheet]'))
 function select(i){
 page=i;papers.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 $('sheet').src=plates[i];$('sheet').alt=paperTitles[i]+' · '+t('Tap to enlarge','ចុចដើម្បីពង្រីក')
 $('sheet').className='';$('sheet').setAttribute('aria-pressed','false')
 $('note').textContent=notes[i];$('match').textContent=t('View in 3D ↑','មើលជា 3D ↑')
 }
 papers.forEach((b,i)=>b.onclick=()=>select(i))
 $('match').onclick=()=>{seek([3,5,15][page]);canvas.scrollIntoView({block:'center'})}
 $('sheet').onclick=()=>{$('sheet').setAttribute('aria-pressed',$('sheet').classList.toggle('full'))}
 $('sheet').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('sheet').click()}}
 update();select(0)
 return view
}
class NaturalView extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'})}
 disconnectedCallback(){this.wing?.remove();this.wing=null}
 show(km,step){
  const t=(a,b)=>km?b:a,r=this.shadowRoot
  if(!this.wing||this.lang!==(km?'km':'en')){
   this.wing?.remove();this.lang=km?'km':'en';this.step=0
   r.innerHTML='<style>'+css+localStyle+'</style><div class="mini"><canvas tabindex="0" aria-label="'+t('Rotate the moth population','បង្វិលក្រុមមេអំបៅ')+'"></canvas>'+controls(t,true)+'<p></p>'+(step===null?'<div class="row">'+[0,1,2].map(n=>'<button>'+t('Generation ','ជំនាន់ទី ')+n+'</button>').join('')+'</div>':'')+'</div>'
   this.wing=wingView(r,km,()=>({mode:0,pale:6+this.step*2,gen:this.step}))
   r.querySelectorAll('.row button').forEach((el,n)=>el.onclick=()=>this.show(km,n))
  }
  const n=step??this.step
  if(this.step===n&&r.querySelector('p').textContent)return
  this.step=n
  r.querySelector('p').textContent=t('Example · Pale ','ឧទាហរណ៍ · ស្រាល ')+(6+2*n)+' / 12 · '+[t('Both colors are inherited.','ពណ៌ទាំងពីរមានតំណពូជ។'),t('More pale parents leave young here.','នៅទីនេះ មេអំបៅស្រាលបន្សល់កូនច្រើនជាង។'),t('Pale wings have become more common.','ស្លាបពណ៌ស្រាលកាន់តែទូទៅ។')][n]
  r.querySelectorAll('.row button').forEach((b,i)=>b.setAttribute('aria-pressed',n===i))
  this.wing.paint()
 }
}
customElements.define('scc-moth-view',NaturalView)
function diagrams(on,km){
 const targets=on?[...document.querySelectorAll('.courses .exLesson .mxBoard>.mxStage,.courses .sixSplit .sixBox>.cxViewport')]:[]
 for(const item of document.querySelectorAll('scc-moth-view'))if(!targets.includes(item.nextElementSibling))item.remove()
 for(const el of targets){
  let view=el.previousElementSibling
  if(view?.localName!=='scc-moth-view'){view=new NaturalView();el.before(view)}
  const box=el.closest('.sixBox')
  view.show(km,box?Number(box.querySelector('input[type=range]')?.value||0):null)
 }
}
const rules=document.createElement('style')
rules.textContent='scc-moth-view+.mxStage,scc-moth-view+.cxViewport{display:none!important} .courses .sixBox:has(scc-moth-view){min-width:0} .courses .mxBoard:has(scc-moth-view){align-items:center} @media(max-width:760px){.courses .sixSplit:has(scc-moth-view),.courses .mxBoard:has(scc-moth-view){grid-template-columns:minmax(0,1fr)!important}}'
document.head.append(rules)
document.addEventListener('input',e=>{if(e.target.matches('.sixBox input[type=range]'))queue()})
