;(()=>{
'use strict'
if(window.SCCstudio)return
/*MODELS*/
const labs=/*DATA*/,groups=/*GROUPS*/,css=/*STYLE*/
const style=document.createElement('style')
style.textContent=css
document.head.append(style)
const dlg=document.createElement('dialog')
dlg.id='scc353';dlg.setAttribute('aria-labelledby','ltitle')
document.body.append(dlg)
const $=id=>dlg.querySelector('#l'+id),is=(...ns)=>ns.includes(r.id),num=n=>String(n).padStart(3,'0')
const fmt=n=>String(Math.round(n*1000)/1000),safe=x=>String(x).replace(/[&<>"']/g,a=>'&#'+a.charCodeAt(0)+';')
const get=(key,alt)=>{try{return JSON.parse(localStorage.getItem('scc.353.'+key))??alt}catch{return alt}}
const put=(key,value)=>{try{localStorage.setItem('scc.353.'+key,JSON.stringify(value));return true}catch{return false}}
const solved=new Set([get('done',[])].flat().filter(x=>Number.isInteger(x)&&x>=1&&x<=353))
let r,st,opts,km=false,filter='',list=labs,order=[],steps=[],logs=[],motion,drag,clock,turn,tilt,anim,stamp,choice,angle=0,check,taps=0,miss=0,tapTime=0,match=false,goal=0
const t=(a,b)=>km?b:a,topic=x=>km?x.kh:x.topic,letter=n=>'ABCD'[n],unit=n=>is(324)?(n===0?t('At endpoint','ដល់ចំណុចបញ្ចប់'):Math.abs(n)+(Math.abs(n)===1?' drop':' drops')+(n<0?' to endpoint':' past endpoint')):is(10)?(n===0?'0 m · '+t('Level','ស្មើ'):fmt(Math.abs(n))+' m → '+(n>0?t('Lake','បឹង'):t('Mekong','មេគង្គ'))):fmt(n)+' '+r.unit
const nums=()=>[st.x,st.y].slice(0,r.controls.length)
/*CONTROLS*/
/*TIERS*/
const button=(id,label,title='')=>'<button type="button" id="l'+id+'" '+(title?'aria-label="'+safe(title)+'" title="'+safe(title)+'"':'')+'>'+label+'</button>'
function header(){
 dlg.innerHTML='<div class="ssttop"><strong>◈ '+t('3D Labs','ពិសោធន៍ 3D')+'</strong><span class="sstbadge" id="lcount"></span>'+button('lang',km?'English':'ខ្មែរ')+button('close','✕',t('Close','បិទ'))+'</div>'+
 '<div class="sstfind">'+button('search','⌕',t('Find a lab','រកមេរៀន'))+'<input type="search" id="lquery" aria-label="'+t('Find a lab','រកមេរៀន')+'" placeholder="'+t('Name or number','ឈ្មោះ ឬលេខ')+'">'+button('prev','←',t('Previous lesson','មេរៀនមុន'))+'<select id="llist" aria-label="'+t('Select a 3D lesson','ជ្រើសមេរៀន 3D')+'"></select>'+button('next','→',t('Next lesson','មេរៀនបន្ទាប់'))+'</div><div id="lmain"></div>'
 $('close').onclick=()=>dlg.close()
 $('lang').onclick=()=>{km=!km;header();show(true)}
 $('search').onclick=()=>{$('query').parentElement.classList.toggle('sstopen');$('query').focus()}
 $('list').onchange=()=>{if(+$('list').value)choose(+$('list').value)}
 $('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1)
 $('query').value=filter
 if(filter)$('query').parentElement.classList.add('sstopen')
 $('query').oninput=()=>{filter=$('query').value;populate()}
 $('query').onkeydown=e=>{if(e.key==='Enter'&&list[0]){choose(list[0].id);$('query').blur()}}
}
function populate(){
 let term=filter.toLowerCase().trim()
 list=labs.filter(x=>[x.topic,x.kh,x.title,num(x.id),x.path,groups[x.cat][0]].join(' ').toLowerCase().includes(term))
 let options=list.map(x=>new Option((solved.has(x.id)?'✓ ':'')+num(x.id)+' · '+topic(x),x.id))
 if(!list.includes(r))options.unshift(new Option(list.length?t('Choose a result','ជ្រើសរើស'):t('No matches','គ្មានលទ្ធផល'),0))
 $('list').replaceChildren(...options)
 $('list').value=list.includes(r)?r.id:0
 $('next').disabled=$('prev').disabled=!list.length
 $('count').textContent=filter?list.length+' '+t('found','លទ្ធផល'):'✓ '+solved.size+' / 353'
}
function step(d){if(!list.length)return;let i=list.indexOf(r);choose(list[i<0?(d===1?0:list.length-1):(i+d+list.length)%list.length].id)}
function choose(id){
 r=labs[id-1]||labs[2];put('last',r.id);match=false;goal=0;logs=[];steps=[];choice=-1;check=null
 order=(r.choices||[]).map((_,i)=>i)
 shuffle()
 st={zoom:1,fmt,pick:-1,active:-1,numeric:!!r.controls,hit:[],value:0,fraction:0,x:0,y:0}
 resetPose()
 motion=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.querySelector('.still,[data-motion="off"]')&&!navigator.connection?.saveData
 taps=miss=tapTime=0;show(false)
}
function shuffle(){
 for(let j=order.length-1;j>0;j--){const i=Math.floor(Math.random()*(j+1));[order[i],order[j]]=[order[j],order[i]]}
 if(r.order&&order.every((x,i)=>x===i))order.push(order.shift())
}
function resetPose(){for(let k of ['spread','glass','section']){st[k]=false;$(k)?.setAttribute('aria-pressed','false')}st.focus=-1;st.offset=[];st.moving=false;if($('parts'))$('parts').setAttribute('aria-pressed','false');turn=is(98)?-.63:-.26;tilt=.33;st.zoom=1;clock=is(329)?0:.72;angle=0;drag=null}
function show(keep){
 st.tier=currentTier();st.visit=st.clearStudy=null;st.review=false
 if(keep&&match){match=false;choice=-1;steps=[];check=null}
 st.hues=window.sccIllustrate?.(dlg,r.path,r.cat)
 cancelAnimationFrame(anim);populate()
 const title=safe(r.title),group=groups[r.cat],prev=keep?[st.x,st.y]:[]
 const classic=r.path.startsWith('/')&&!opts.cs
 const hasLink=r.id>=305||r.path.startsWith('/')
 $('main').innerHTML='<div class="sstgrid3"><div class="sstscene"><div class="sststage"><div class="sstroom"><canvas width="880" height="506" id="lview" tabindex="0" aria-label="'+title+' · '+t('Drag or use arrow keys to rotate','អូស ឬប្រើព្រួញដើម្បីបង្វិល')+'"></canvas></div>'+
 '<div class="sstrow sstviewtools">'+button('play','')+button('parts',r.controls?t('Adjust','កែប្រែ'):t('Move','ផ្លាស់ទី'))+button('camera','⊹ '+t('View','មើល'))+button('reset','↺ '+t('Restart','ចាប់ផ្ដើមឡើងវិញ'))+'</div>'+
 '<div class="sstrow cameraTools" id="lcameraPanel" hidden>'+button('left','←',t('Turn left','បង្វិលឆ្វេង'))+button('right','→',t('Turn right','បង្វិលស្ដាំ'))+button('up','↑',t('Tilt up','ផ្អៀងឡើង'))+button('down','↓',t('Tilt down','ផ្អៀងចុះ'))+button('minus','−',t('Zoom out','បង្រួម'))+button('plus','+',t('Zoom in','ពង្រីក'))+button('home','↺',t('Reset view','កំណត់ទិដ្ឋភាពឡើងវិញ'))+'</div></div>'+
 '<div id="lcue" class="sstcue"></div></div>'+
 '<div class="sstside"><div class="ssttopic">'+num(r.id)+' · '+safe(topic(r))+'</div><h2 lang="en" id="ltitle">'+title+'</h2>'+
 '<div class="sstcallout" id="lgoal" lang="en"></div><div id="ltool" class="instrument" hidden></div><div id="lsequence" class="sequence" hidden></div><div id="linputs" class="sstanswers"></div><div id="lextra"></div>'+
 '<div class="measure" id="lmeasure"><div id="loutput" class="sstreading" role="status"></div><div class="sstrow" id="lcompare" hidden><span id="lreference"></span><b id="ldiff"></b>'+button('back','↶ '+t('Restore','ស្ដារ'))+'</div></div>'+
 '<div class="sstrow">'+button('check',t('Check','ពិនិត្យ'))+button('undo',t('Undo','ថយក្រោយ'))+button('save',t('Record trial','កត់ត្រា'))+button('remix',t('New challenge','សាកល្បងបន្ថែម'))+'</div>'+
 '<div class="sstnote" id="lfeedback" role="status" hidden></div><div id="llog" hidden></div>'+
 '<details id="lgraph" hidden><summary>'+t('Explore the graph','ស្វែងយល់ពីក្រាហ្វ')+'</summary><div id="lplot" class="sstplot"></div></details>'+
 '<details id="labout"><summary>'+t('Explore further','ស្វែងយល់បន្ថែម')+'</summary><p lang="en">'+safe(r.idea)+'</p><p style="margin-top:8px" lang="km">'+safe(group[2])+'</p><small>'+safe(group[3])+'</small><p><small>'+t('This is a simplified model. Sizes and timing are illustrative.','នេះជាគំរូសាមញ្ញ។ ទំហំ និងពេលវេលាសម្រាប់បង្ហាញប៉ុណ្ណោះ។')+'</small></p></details></div></div>'+
 '<div class="sstfoot"><div class="sstrow">'+(classic?button('old',t('Original lab & quiz','ពិសោធន៍ និងសំណួរដើម')):'')+(hasLink?button('lesson',t('Open lesson','បើកមេរៀន')):'')+button('copy',t('Copy link','ចម្លងតំណ'))+'</div>'+button('move',t('Next lab →','ពិសោធន៍បន្ទាប់ →'))+'</div>'
 $('check').className='sstgo';$('move').className='sstgo'
 $('goal').textContent=r.task
 $('measure').hidden=!r.controls
 $('sequence').hidden=!sequencing()
 $('graph').hidden=!r.controls
 if(!r.controls)$('measure').classList.add('stepFact')
 if(r.controls&&matchMedia('(min-width:801px)').matches){$('cue').after($('graph'));$('graph').open=innerHeight>=960}
 $('camera').setAttribute('aria-expanded','false')
 $('camera').setAttribute('aria-controls','lcameraPanel')
 viewTools()
 $('undo').hidden=!sequencing()
 $('save').hidden=!r.controls
 $('remix').hidden=!!r.controls||!solved.has(r.id)
 $('move').onclick=()=>step(1)
 $('reset').onclick=()=>choose(r.id)
 $('parts').setAttribute('aria-pressed',String(st.moving))
 const tools=$('cameraPanel')
 const mode=(type,text)=>{
  const btn=document.createElement('button')
  btn.type='button';btn.textContent=text;btn.setAttribute('aria-pressed','false')
  btn.id='l'+type;tools.append(btn)
  btn.onclick=()=>{st[type]=!st[type];btn.setAttribute('aria-pressed',String(!!st[type]));paint()}
 }
 mode('glass',t('Transparent','ថ្លា'))
 if(/\b(cell|earthcut|layers|chip|rocks|filter|stack)\b/.test(r.scene))mode('section',t('Cutaway','មើលផ្នែកខាងក្នុង'))
 if(r.scene.includes(' ')&&![98,309,329,328].includes(r.id))mode('spread',t('Separate parts','បំបែកផ្នែក'))
 $('parts').onclick=()=>{st.moving=!st.moving;$('parts').setAttribute('aria-pressed',String(st.moving));hint();paint()}
 $('home').onclick=()=>{resetPose();hint();paint()}
 $('check').onclick=verify
 $('undo').onclick=()=>{steps.pop();choice=steps.at(-1)??-1;changed();controlsState();paint()}
 $('remix').onclick=()=>{choice=-1;steps=[];shuffle();match=sequencing()?false:!match;goal=match?(goal+1)%order.length:goal;changed();drawChoices();controlsState();paint()}
 $('save').onclick=()=>{
  if(!commitNumbers(true)||st.limit)return
  logs=[...logs.slice(-2),capture()];logView()
 }
 if(classic)$('old').onclick=()=>{dlg.close();opts.classic(r.path.split('#')[0])}
 $('lesson').onclick=()=>{
  const dst=r.path.startsWith('@')?'/scc-study/computing?lang='+(km?'km':'en')+'#'+r.path.slice(1):r.path.startsWith('#')?'/'+r.path:r.path
  dlg.close();if(r.path!==((opts.cs?'@'+location.hash.slice(1):location.hash)))location.assign(dst)
 }
 $('copy').onclick=async()=>{const url=location.origin+'/#lab3-'+r.id;try{await navigator.clipboard.writeText(url);$('copy').textContent=t('Copied ✓','បានចម្លង ✓')}catch{$('copy').textContent=url}}
 if(r.controls){
  controlLayout(prev)
  addExtra();numeric();logView()
 }else{drawChoices();controlsState()}
 if(!r.controls)addExtra()
 hint()

 bindView();levels353();play(motion);dlg.scrollTop=0
}
function drawChoices(){
 $('goal').textContent=match?'Match the observation to a choice. “'+r.choices[goal][1]+'”':r.task
 $('inputs').innerHTML=order.map((x,i)=>'<button type="button" id="litem'+i+'"><span class="sstkey">'+letter(i)+'</span><span lang="en">'+safe(r.choices[x][0])+'</span></button>').join('')
 order.forEach((_,i)=>$('item'+i).onclick=()=>pick(i))
}
function pick(i){
 if(i<0||i>=order.length)return
 let x=order[i]
 if(sequencing()){if(steps.includes(x))return;steps.push(x)}
 choice=x;changed();controlsState();paint()
}
function changed(){st.clearStudy?.();st.focus=-1;check=null;$('feedback').hidden=true;st.reveal=false}
function controlsState(){
 st.pick=choice;st.active=choice<0?-1:choice%r.scene.split(' ').length;st.sequence=steps.slice()
 order.forEach((x,i)=>{
  let active=sequencing()?steps.includes(x):x===choice
  $('item'+i).setAttribute('aria-pressed',String(active))
  if(sequencing()){$('item'+i).disabled=active;$('item'+i).firstChild.textContent=active?String(steps.indexOf(x)+1):letter(i)}
 })
 $('undo').disabled=!steps.length
 $('check').disabled=sequencing()?steps.length!==order.length:choice<0
 sequenceView()
 $('output').textContent=''
 $('measure').hidden=!sequencing()||!steps.length
 $('output').hidden=$('measure').hidden
 if(sequencing()&&choice>=0)$('output').textContent=r.choices[choice][1]
 if(!sequencing()&&choice>=0&&st.review&&!match){
   $('measure').hidden=$('output').hidden=false
   $('output').textContent=r.choices[choice][1]
 }

 hint();if(is(1)){turn=[.6,0,0][choice]??-.26;st.zoom=choice===1?1.4:1}
}
function verify(){

 if($('check').disabled||(r.controls&&(!commitNumbers(true)||st.limit)))return
 let ok,why
 if(r.controls){
  ok=st.win&&(!is(351)||taps>=3);why=r.why
 }else if(sequencing()){
  const error=steps.findIndex((x,i)=>x!==i)
  ok=error<0;why=ok?steps.map(x=>r.choices[x][1]).join(' '):t('Revisit step ','ពិនិត្យជំហានទី ')+(error+1)+'. '+r.choices[error][1]
 }else{
  ok=choice===(match?goal:0)
  why=r.choices[choice][1]
 }
 check=ok;st.reveal=true
 if(r.choices&&!sequencing()){
  $('measure').hidden=true
  if(ok)st.review=true
 }
 $('feedback').hidden=false;$('feedback').className='sstnote'+(ok?' yes':'')
 $('feedback').textContent=(ok?t('✓ Solved! ','✓ ត្រឹមត្រូវ! '):t('Try again. ','សាកល្បងម្ដងទៀត។ '))+why
 if(ok&&r.choices&&!sequencing()&&!match)$('feedback').textContent+=' '+t('Tap another choice to compare.','ចុចចម្លើយផ្សេងដើម្បីប្រៀបធៀប។')
 if(ok){const first=!solved.has(r.id);solved.add(r.id);if(put('done',Array.from(solved))&&first)window.dispatchEvent(new CustomEvent('scc-achievement',{detail:['studio',r.id]}));populate();if(r.choices)$('remix').hidden=false}
 paint()
}
function numeric(){
 const [a,b=0]=r.controls.map((c,i)=>snap(c,parseValue($('v'+i).value)))
 const [val,win]=r.calculate(a,b),c=r.controls[0]
 const limit=(is(145)&&b>a)||(is(193)&&val<0)||(is(318)&&val<0)
 Object.assign(st,{x:a,y:b,value:val,limit,invalid:false,win:win&&!limit,fraction:(a-c.min)/(c.max-c.min)})
 st.start??=capture()
 refreshControls()
 $('output').textContent=limit?t('Exceeds available water','លើសបរិមាណទឹក'):unit(val)+(is(4)?' · '+a+' + '+b+' = '+(a+b):is(10)?'':is(264)?' · '+(7-a)+' in second pile':is(309)?' · '+a.toString(2).padStart(8,'0'):is(163)?' · '+fmt(100-val)+'% second':is(295)?' · '+a*a+'× drag':is(284)?' · '+2**a+' pieces':is(336)?' · '+a+' linear':is(330)&&!Number.isInteger(a)?' · off resonance':'')
 $('check').disabled=$('save').disabled=limit
 trialView()
 renderPlot()
 if(is(309))for(let j=0;j<8;j++){const on=!!(a&(128>>j));$('bit'+j).setAttribute('aria-pressed',String(on));$('bit'+j).lastChild.textContent=on?'1':'0'}
 if(is(351)){if(st.targetSize!==a)taps=miss=tapTime=0;st.targetSize=a;target()}
 st.visit?.();hint()
 paint()
}
function snap(c,x){return +Math.min(c.max,Math.max(c.min,c.min+Math.round((x-c.min)/c.step)*c.step)).toFixed(6)}
function addExtra(){
 const box=$('extra')
 box.hidden=false
 if(is(309)){
  box.className='sstbits'
  for(let j=0;j<8;j++){const btn=document.createElement('button');btn.id='lbit'+j;btn.innerHTML=(128>>j)+'<span></span>';btn.onclick=()=>{$('v0').value=st.x^(128>>j);$('v0').oninput()};box.append(btn)}
 }else if(is(351)){
  box.innerHTML='<div class="ssttryarea" id="larea"><button id="lpress" aria-label="Tap the yellow target">+</button></div><small id="lhits"></small>'
  $('area').onclick=e=>{if(!tapTime)tapTime=performance.now();if(taps>=3)return;if(e.target===$('press'))taps++;else miss++;changed();target();st.visit?.()}
 }else if(is(80,257,269,310,224,137)){
  box.innerHTML=button('tone','♫ '+t('Listen','ស្ដាប់'))+' <small id="laudio"></small>'
  $('tone').onclick=async()=>{
   try{
    const audio=new AudioContext(),out=audio.createGain();out.connect(audio.destination);out.gain.value=.045
    function tone(freq,at,length,type='sine'){
     const o=audio.createOscillator(),amp=audio.createGain();o.frequency.value=freq;o.type=type
     o.connect(amp);amp.connect(out);let s=audio.currentTime+at; amp.gain.setValueAtTime(.001,s);amp.gain.linearRampToValueAtTime(1,s+.014);amp.gain.exponentialRampToValueAtTime(.001,s+length);o.start(s);o.stop(s+length)
    }
    if(is(80,269)){tone(220,0,.85);tone(st.x,.92,.85)}
    if(is(257)){tone(330,0,1);tone(330,1.1,1,'triangle')}
    if(is(224)){[0,.24,.48].forEach(z=>tone(600,z,.12));[0,.48,.96].forEach(z=>tone(600,.6+([3,1,7][choice]||3)*.12+z,.36))}
    if(is(137)){[200,400,600].forEach(q=>{tone(q,0,1);if(q!==[600,200,400][choice])tone(q,1.1,1)})}
    if(is(310)){for(let i=0;i<6;i++)tone(115,i*60/72,.19);$('audio').textContent='6 reference beats'}
    $('tone').disabled=true;let b=$('tone');setTimeout(()=>{audio.close();b.disabled=false},is(310)?4700:3100)
   }catch{$('audio').textContent='Sound unavailable'}
  }
 }else if(is(4,36,37,38,49,50,175,190,204,252,313)&&'speechSynthesis' in window){
  box.innerHTML=button('speak','♫ '+t('Read aloud','អានឮៗ'))
  $('speak').onclick=()=>{const message=is(4)?st.x+' times '+st.y+'. '+st.x+' more than '+st.y+'.':is(252)?'I have a record. We record a song.':is(204)?'From the boat I can see the sea.':r.task+' '+(r.choices[choice]?.[0]||'');const phrase=new SpeechSynthesisUtterance(message);phrase.lang='en-US';phrase.rate=.82;speechSynthesis.cancel();speechSynthesis.speak(phrase)}
 }else box.hidden=true
}
function target(){
 const a=$('press');a.style.width=a.style.height=st.x+'px';a.style.top=[20,40,10,10][taps]+'px'
 a.style.left=['5%','66%','35%','35%'][taps];a.textContent=taps>=3?'✓':'+'
 $('hits').textContent=taps+'/3 · '+miss+' '+t('misses','ខកខាន')+(taps>=3?' · '+fmt((performance.now()-tapTime)/1000)+' s':'')
}
function hint(){
 let el=$('cue')
 if(st.moving)el.textContent=st.numeric?t('Drag across the model to change ','អូសដើម្បីប្ដូរ ')+r.controls[0].name+(r.controls[1]?t('. Drag up or down for ', '។ អូសឡើងចុះដើម្បីប្ដូរ ')+r.controls[1].name:'')+'.':t('Drag a piece to rearrange the scene. Use ↺ to restore it.','អូសដើម្បីផ្លាស់ទីវត្ថុ។ ចុច ↺ ដើម្បីដាក់ទីតាំងដើម។')
 else el.textContent=st.numeric?(
 is(3)?t('Drag the durian to move the load. Drag the sky to rotate.','អូសផ្លែទុរេនដើម្បីផ្លាស់ទី។ អូសផ្ទៃមេឃដើម្បីបង្វិល។'):
 is(309)?t('Tap a lantern to turn its bit on or off.','ចុចចង្កៀងដើម្បីបើក ឬបិទប៊ីត។'):
 is(29,324)?t('Tap the drop to add a dose. Drag the background to rotate.','ចុចដំណក់ដើម្បីបន្ថែម។ អូសផ្ទៃខាងក្រោយដើម្បីបង្វិល។'):
 is(7)?t('Tap the turbine to open or close the channel.','ចុចទួរប៊ីនដើម្បីបើក ឬបិទច្រក។'):
 is(64)?t('Swap the rows and columns. Does the total change?','ប្ដូរជួរដេក និងជួរឈរ។ តើចំនួនសរុបប្រែប្រួលទេ?'):
 is(264)?t('Tap the mango to move one fruit to the left.','ចុចផ្លែស្វាយដើម្បីផ្លាស់ទីមួយទៅឆ្វេង។'):
 t('Drag to turn the model. Change one value and watch what happens.','អូសដើម្បីបង្វិលគំរូ។ ប្ដូរតម្លៃមួយ ហើយមើលអ្វីដែលកើតឡើង។')):
 sequencing()?t('Tap the steps in order. Tap a numbered step to remove it.','ចុចតាមលំដាប់។ ចុចជំហានមានលេខដើម្បីលុបវា។'):t('Pick a prediction. Drag to rotate or tap a letter on the model.','ជ្រើសរើសចម្លើយ។ អូសដើម្បីបង្វិល ឬចុចអក្សរលើគំរូ។')
}
function bindView(){
 const v=$('view')
 $('play').onclick=()=>play(!motion)
 const zoom=dz=>{st.zoom=Math.max(.55,Math.min(1.9,st.zoom+dz));paint()}
 $('minus').onclick=()=>zoom(-.12);$('plus').onclick=()=>zoom(.12)
 v.onpointerdown=e=>{if(!e.isPrimary)return;drag=[e.clientX,e.clientY,turn,tilt];v.setPointerCapture(e.pointerId)
  if(st.moving||is(3)){
   let rect=v.getBoundingClientRect(),scale=Math.min(rect.width/v.width,rect.height/v.height)
   const x=(e.clientX-rect.left-rect.width/2)/scale+v.width/2,y=(e.clientY-rect.top-rect.height/2)/scale+v.height/2
   drag.scale=scale;drag.initial=[st.x,st.y]
   const target=st.hits.map(p=>({...p,dist:Math.hypot(x-p.x,y-p.y)})).sort((a,b)=>a.dist-b.dist)[0]
   if(is(3)&&!st.moving){
    let fruit=st.hits.find(p=>p.i===1)
    if(fruit&&Math.hypot(x-fruit.x,y-fruit.y)<fruit.r)drag.cargo=true
   }
   if(!st.numeric&&target){drag.id=st.focus=target.i;drag.base=st.offset[target.i]||[0,0,0]}
  }}
 v.onpointermove=e=>{
  if(!drag||!e.isPrimary)return
  let dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  if((st.moving||drag.cargo)&&(drag[4]||Math.abs(dx)+Math.abs(dy)>5)){
    drag[4]=true
    if(st.numeric){
      if(drag.axis===undefined)drag.axis=drag.cargo||r.controls.length===1||Math.abs(dx)>=Math.abs(dy)?0:1
      const i=drag.axis,c=r.controls[i],fraction=drag.cargo?dx/(360*st.zoom*drag.scale)*(Math.cos(turn)<0?-1:1):(i?-dy/337:dx/610)/drag.scale
      setNumber(i,drag.initial[i]+fraction*(c.max-c.min))
    }else if(drag.base){
      const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
      const move=dx/(drag.scale*100*st.zoom)
      st.offset[drag.id]=[clamp(drag.base[0]+move*Math.cos(turn+angle),-4,4),clamp(drag.base[1]-dy/(drag.scale*100*st.zoom),-.65,1.56),clamp(drag.base[2]+move*Math.sin(turn+angle),-3.4,3.4)]
      paint()
    }
    return
  }
  if(Math.abs(dx)+Math.abs(dy)>5){turn=drag[2]+dx*.013;tilt=Math.max(.06,Math.min(.78,drag[3]+dy*.006));drag[4]=true;paint()}
 }
 v.onpointercancel=v.onlostpointercapture=()=>drag=null
 v.onpointerup=e=>{
  if(!drag||!e.isPrimary)return;let moved=drag[4];drag=null;if(moved)return
  let rect=v.getBoundingClientRect(),scale=Math.min(rect.width/v.width,rect.height/v.height)
  const x=(e.clientX-rect.left-rect.width/2)/scale+v.width/2,y=(e.clientY-rect.top-rect.height/2)/scale+v.height/2
  const hit=st.pads.find(p=>Math.hypot(x-p.x,y-p.y)<52)
  if(hit){pick(hit.i);return}
  const obj=st.hits.map(p=>({...p,dist:Math.hypot(x-p.x,y-p.y)})).filter(p=>p.dist<p.r).sort((a,b)=>a.dist-b.dist)[0]
  if(is(309)){
    const j=st.bits?.findIndex(p=>Math.hypot(x-p[0],y-p[1])<37)
    if(j>=0){$('bit'+j).click();return}
  }
  if(obj){
    if(is(7)&&obj.i===1){setNumber(1,1-st.y);return}
    if((is(29)&&obj.i===1)||(is(324)&&obj.i===0)||is(264)&&obj.i===1){nudge(0,1);return}
    let label=r.scene.split(' ')[obj.i].split('@')[0].replace(/^[^a-z]*/,'').replace(':',' · ').replaceAll('_',' ')
    $('cue').textContent=topic(r)+' · '+label
    st.focus=obj.i;paint()
  }
 }
 v.onkeydown=e=>{
  if(e.key===' '){play(!motion)}
  else if(e.key.startsWith('Arrow')){turn+=e.key==='ArrowLeft'?-.19:e.key==='ArrowRight'?.19:0;tilt=Math.min(.78,Math.max(.06,tilt+(e.key==='ArrowUp'?.08:e.key==='ArrowDown'?-.08:0)));paint()}
  else if(e.key==='+'||e.key==='=')zoom(.12)
  else if(e.key==='-')zoom(-.12)
  else if(r.choices&&/^[a-d]$/i.test(e.key))pick('abcd'.indexOf(e.key.toLowerCase()))
  else return
  e.preventDefault()
 }
}
function paint(){
 const view=$('view');if(!view)return
 render(view,r,turn+angle,tilt,clock,st)
 const context=view.getContext('2d')
 context.textAlign='center';context.textBaseline='middle';context.font='bold 31px system-ui'
 st.pads=[]
 if(r.choices){
   order.forEach((x,i)=>{
    const px=440+(i-(order.length-1)/2)*122,py=448
    let on=sequencing()?steps.includes(x):choice===x
    context.beginPath();context.ellipse(px,py+6,44,39,0,0,TAU);context.fillStyle='#09212b';context.fill()
    context.beginPath();context.ellipse(px,py,43,38,0,0,TAU)
    context.fillStyle=on?'#ffdb88':'#0b393bee';context.fill();context.lineWidth=3;context.strokeStyle=on?'#ffe9bc':'#90dccb';context.stroke()
    context.fillStyle=on?'#102f34':'#fff7df';context.fillText(sequencing()&&on?steps.indexOf(x)+1:letter(i),px,py)
    st.pads.push({i,x:px,y:py})
   })
 }
 const heading=st.numeric?$('output').textContent.split(' · ')[0]:choice>=0?r.choices[choice][0]:''
 if(!view.closest('.lpBlind')&&heading&&!(r.id===309&&st.zoom>1.22)){
  context.font='bold 27px system-ui'
  let wid=Math.min(835,context.measureText(heading).width+36)
  context.fillStyle='#031a2ce8';context.beginPath();context.roundRect(440-wid/2,13,wid,51,13);context.fill()
  context.fillStyle=check?'#97ffce':'#ffecb6';context.fillText(heading,440,38,wid-22)
 }
}
function play(run){
 cancelAnimationFrame(anim);motion=run;stamp=0
 $('play').textContent=run?t('Ⅱ Pause','ផ្អាក'):t('▷ Play','លេង')
 paint()
 if(run&&dlg.open&&!document.hidden)anim=requestAnimationFrame(tick)
}
function tick(now){
 if(!dlg.open||!motion||document.hidden)return
 if(now-stamp>=40){
  const dt=stamp?Math.min(.1,(now-stamp)/1000):0
  stamp=now;clock+=dt
  angle=is(1,57,72,98,125,163,225,266,309,329,330)?0:.115*Math.sin(clock*.62)
  const bounds=$('view').getBoundingClientRect();if(bounds.bottom>=0&&bounds.top<innerHeight)paint()
 }
 anim=requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',()=>{if(dlg.open)play(motion)})
dlg.addEventListener('close',()=>{
 cancelAnimationFrame(anim);motion=false
 if(opts?.btn?.isConnected)opts.btn.focus({preventScroll:true})
 const u=new URL(location.href);if(u.searchParams.has('lab3')){u.searchParams.delete('lab3');history.replaceState(history.state,'',u)}
})
window.SCCstudio={
 open(id,options){
  tierOverride=undefined;opts=options;km=options.km;filter='';header()
  if(!dlg.open)dlg.showModal()
  const last=get('last',3);choose(id||(Number.isInteger(last)?last:3))
  $('close').focus({preventScroll:true})
 },
 dismiss(){if(dlg.open)dlg.close()}
}
})()
