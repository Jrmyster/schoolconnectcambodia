// Student controls. Keep a separate committed value while a number is being edited.
const valueSteps=c=>Math.round((c.max-c.min)/c.step)
const arcLab=()=>is(78,125,163,266,329,349)
const mapLab=()=>is(72,95,225)
const signed=v=>(v>0?'+':'')+fmt(v)
function parseValue(s){
 const v=s.trim().replace(/[០-៩]/g,ch=>String(ch.charCodeAt(0)-0x17e0)).replace(/−/g,'-').replace(',','.')
 return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(v)?Number(v):NaN
}
function controlLayout(prev){
 const form=$('inputs')
 form.className='sstanswers adjusters'
 form.innerHTML=r.controls.map((c,i)=>{
  const n=valueSteps(c),seg=n<=5,gate=is(7)&&i===1
  const choices=Array.from({length:seg?n+1:0},(_,j)=>{
   const val=snap(c,c.min+c.step*j)
   return '<button type="button" data-opt="'+val+'">'+(gate?val?t('Open','បើក'):t('Closed','បិទ'):is(15)&&!i?['Be','B','C','N','O','F'][j]+' '+val:fmt(val))+'</button>'
  }).join('')
  const title=safe(c.name),v=prev[i]??c.start
  const delta=fmt(c.step)
  const input='<input id="lv'+i+'" '+(seg?'hidden ':'')+'type="text" inputmode="'+(c.step%1?'decimal':'numeric')+'" autocomplete="off" spellcheck="false" enterkeyhint="done" aria-label="'+title+'" aria-describedby="lhelp'+i+' lerr'+i+'" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'" value="'+v+'">'
  return '<div class="variable" id="lfield'+i+'" role="group" aria-labelledby="lname'+i+'"><div class="vlabel"><b id="lname'+i+'">'+title+'</b>'+(c.min<0&&c.max>0?button('sign'+i,'±',t('Change sign','ប្ដូរសញ្ញា')):'')+'<small id="lhelp'+i+'">'+(seg?'':fmt(c.min)+' – '+fmt(c.max))+'</small></div>'+
   (seg?'<div class="segments">'+choices+input+'</div>':
   '<div class="dialrow">'+button('sub'+i,'−<span>'+delta+'</span>',t('Decrease ','បន្ថយ ')+c.name+' −'+delta)+input+button('add'+i,'+<span>'+delta+'</span>',t('Increase ','បន្ថែម ')+c.name+' +'+delta)+'</div>')+
   '<div id="lerr'+i+'" class="verror" hidden role="alert"></div></div>'
 }).join('')
 r.controls.forEach((c,i)=>{
  const el=$('v'+i),field=$('field'+i)
  field.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>setNumber(i,+b.dataset.opt))
  if($('sign'+i))$('sign'+i).onclick=()=>setNumber(i,-nums()[i])
  if(c.max<0)el.inputMode='text'
  if($('add'+i)){
   for(const [id,dir] of [['sub',-1],['add',1]]){
    const b=$(id+i)
    b.onclick=()=>nudge(i,dir)
    let timer
    function stop(){clearTimeout(timer)}
    b.onpointerdown=e=>{
     if(e.button!==0)return
     const repeat=()=>{if(!b.isConnected||b.disabled||!dlg.open||document.hidden)return;nudge(i,dir);timer=setTimeout(repeat,115)}
     stop();timer=setTimeout(repeat,490)
    }
    b.onpointerup=b.onpointerleave=b.onpointercancel=b.onblur=stop
   }
  }
  el.onfocus=()=>el.select()
  el.oninput=()=>commitNumbers(false)
  el.onblur=()=>{if(el.isConnected)commitNumbers(true)}
  el.onkeydown=e=>{
   if(e.key==='Enter'){e.preventDefault();if(commitNumbers(true))el.blur();return}
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();setNumber(i,nums()[i]);el.select();return}
   if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();nudge(i,e.key==='ArrowUp'?1:-1);el.select()}
  }
 })
 makeInstrument()
}
function nudge(i,d){const c=r.controls[i];setNumber(i,nums()[i]+c.step*d)}
function setNumber(i,v){if(st.fixed&&i===1)return;$('v'+i).value=fmt(snap(r.controls[i],v));commitNumbers(true)}
function commitNumbers(finish){
 const values=[],old=nums();let valid=true
 r.controls.forEach((c,i)=>{
  const input=$('v'+i),err=$('err'+i),v=parseValue(input.value),bad=!Number.isFinite(v)||v<c.min||v>c.max||Math.abs(snap(c,v)-v)>1e-7
  input.setAttribute('aria-invalid',String(bad))
  err.hidden=!bad
  if(bad){
   if(err.firstElementChild&&err.dataset.val===input.value){valid=false;return}
   err.dataset.val=input.value
   valid=false
   err.textContent=t('Use ','ប្រើ ')+c.min+' – '+c.max+t(' in steps of ',' ជាជំហាន ')+fmt(c.step)+'. '
   const fix=document.createElement('button'),near=Number.isFinite(v)?snap(c,v):old[i]
   fix.type='button';fix.textContent=t('Use ','ប្រើ ')+fmt(near)
   fix.onclick=()=>setNumber(i,near);err.append(fix)
   return
  }
  values[i]=snap(c,v)
  if(finish&&document.activeElement!==input)input.value=fmt(values[i])
 })
 $('check').disabled=$('save').disabled=!valid
 if(!valid){st.invalid=true;changed();return false}
 const altered=values.some((v,i)=>old[i]!==v)
 if(altered){changed();if(is(329))clock=0}
 if(altered||st.invalid){numeric();st.invalid=false}
 else{$('check').disabled=$('save').disabled=!!st.limit;trialView()}
 return true
}
function refreshControls(){
 r.controls.forEach((c,i)=>{
  const val=nums()[i]
  for(const b of $('field'+i).querySelectorAll('[data-opt]'))b.setAttribute('aria-pressed',String(+b.dataset.opt===val))
  if($('add'+i)){
   $('add'+i).disabled=val>=c.max
   $('sub'+i).disabled=val<=c.min
  }
 })
 updateInstrument()
}
function capture(){return {values:nums(),value:st.value}}
function recall(sample){
 if(!sample)return
 sample.values.forEach((v,i)=>$('v'+i).value=fmt(v))
 commitNumbers(true)
}
function trialView(){
 const basis=logs.at(-1)||st.start,box=$('compare')
 if(!basis||st.limit){box.hidden=true;return}
 const diff=+(st.value-basis.value).toFixed(5)
 const clr=diff>0?'↑ ':diff<0?'↓ ':'= '
 box.hidden=false
 $('reference').textContent=(logs.length?t('Saved','បានកត់ត្រា'):t('Start','ដើម'))+'  '+(is(10,324)?unit(basis.value):fmt(basis.value))
 $('diff').textContent=(diff?clr+signed(diff):t('No change','មិនប្រែប្រួល'))
 $('diff').title=r.unit
 $('back').disabled=basis.values.every((x,i)=>x===nums()[i])
 $('back').onclick=()=>recall(basis)
 $('save').disabled=!!logs.length&&$('back').disabled
}
function logView(){
 const el=$('log')
 el.hidden=!logs.length;el.replaceChildren()
 for(let [j,x] of logs.entries()){
  let b=document.createElement('button')
  b.type='button';b.className='sstlog'
  b.textContent='↶ '+letter(j)+'   '+r.controls.map((c,i)=>c.name+' '+fmt(x.values[i])).join(' · ')+' → '+unit(x.value)
  b.onclick=()=>recall(x)
  el.append(b)
 }
 trialView()
}
function makeInstrument(){
 const tool=$('tool')
 const quick=(label,f)=>{const el=document.createElement('button');el.type='button';el.textContent=label;el.onclick=f;tool.append(el)}
 const jump=(i,v,label)=>quick(label,()=>setNumber(i,v))
 if(arcLab()||mapLab()){
  tool.className='instrument drawing'
  tool.innerHTML='<div class="pad" id="lpad"></div><small>'+(
   is(72,95)?t('Tap a point. Right is +x, up is +y.','ចុចចំណុច។ ស្ដាំ +x ឡើងលើ +y។'):
   is(225)?t('Tap a color. Green increases to the right, blue goes up.','ចុចពណ៌។ បៃតងកើនទៅស្ដាំ ខៀវកើនឡើងលើ។'):
   t('Tap a direction or enter the angle.','ចុចទិស ឬបញ្ចូលមុំ។'))+'</small>'
  const pad=$('pad')
  const apply=e=>{
   const rect=pad.getBoundingClientRect(),u=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width)),v=Math.max(0,Math.min(1,(e.clientY-rect.top)/rect.height))
   if(mapLab()){
    const f=r.controls
    $('v1').value=snap(f[1],f[1].min+(1-v)*(f[1].max-f[1].min))
    setNumber(0,f[0].min+u*(f[0].max-f[0].min))
   }else{
    const full=is(125),x=u-(full?.5:.1),y=(full?.5:.90)-v
    if(Math.hypot(x,y)<.04)return
    let a=Math.atan2(y,x)*180/Math.PI
    if(full&&a<=0)a+=360
    if(!full&&x<0&&y<0)return
    setNumber(0,a)
   }
  }
  pad.onpointerdown=e=>{if(e.isPrimary){pad.setPointerCapture(e.pointerId);apply(e)}}
  pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))apply(e)}
  if(is(329))quick(t('Launch','បាញ់'),()=>{clock=0;play(true)})
 }else if(is(3)){
  for(let [x,name] of [[-2,t('Rear','ខាងក្រោយ')],[0,t('Wing','ស្លាប')],[2,t('Front','ខាងមុខ')]])jump(0,x,name+' '+signed(x)+' m')
 }else if(is(10)){
  for(const [x,y,n] of [[3,6,t('Dry season','រដូវប្រាំង')],[5,5,t('Equal','ស្មើ')],[9,5,t('Flood season','រដូវវស្សា')]])quick(n,()=>{$('v1').value=y;setNumber(0,x)})
 }else if(is(29,324)){
  const d=r.controls[0].step
  quick(t('Add ','បន្ថែម ')+(is(29)?'0.5 mL':t('1 drop','១ តំណក់')),()=>nudge(0,1))
  quick('+ '+(is(29)?'5 mL':t('5 drops','៥ តំណក់')),()=>nudge(0,5/d))
  jump(0,0,t('Empty','ចាក់ចេញ'))
 }else if(is(80,269,330,222)){
  let vals=is(80)?[220,330,440,660,880]:is(269)?[110,220,440,880]:is(222)?[88,94,100,108]:[1,2,4,8]
  for(let v of vals)jump(0,v,v+(is(222)?' MHz':' Hz'))
 }
 else if(is(323)){for(let v of [0,1,2,3,4])jump(0,v,v+' V')}
 else if(is(325)){for(let v of [100,300,600,1200])jump(0,v,v+' K')}
 else if(is(64,82,183,193,251,318)){
  quick(t('⇄ Swap','⇄ ប្ដូរ'),()=>{const [a,b]=nums();$('v1').value=a;setNumber(0,b)})
 }else if(is(264)){quick(t('← Move 1 mango','← ផ្លាស់ទីស្វាយ ១'),()=>nudge(0,1));quick(t('Return 1 →','ដាក់វិញ ១ →'),()=>nudge(0,-1))}
 else if(is(310)){quick(t('♥ Count a beat','♥ រាប់មួយដង'),()=>nudge(0,1));jump(0,1,t('Start at 1','ចាប់ពី ១'))}
 else if(is(328)){jump(0,.5,'½ m');jump(0,1,'1 m');jump(0,2,'2 m')}
 tool.hidden=!tool.childElementCount
}
function updateInstrument(){
 if(!arcLab()&&!mapLab())return
 let svg=''
 if(mapLab()){
  const x=100*st.fraction,c=r.controls[1],y=100*(1-(st.y-c.min)/(c.max-c.min))
  if(is(225)){
   $('pad').style.background='linear-gradient(to top, #0000ff, transparent), linear-gradient(to right, #ff0000, #ffff00)'
   $('pad').style.backgroundBlendMode='screen'
   $('pad').style.transform='scaleY(-1)'
  }else{
   for(let j=0;j<=c.max-c.min;j++){
     let w=j*100/(c.max-c.min)
     svg+='<path d="M0 '+w+'H100M'+w+' 0V100" stroke="#77dfc744" stroke-width="0.8"/>'
   }
   svg+='<path d="M0 50H100M50 0V100" stroke="#9be7e2"/><path d="M50 50H'+x+'V'+y+'" stroke="#ffd27e" fill="none" stroke-width="1.8" stroke-dasharray="3 2"/>'
  }
  svg+='<circle cx="'+x+'" cy="'+(is(225)?100-y:y)+'" r="4.2" stroke="#062328" stroke-width="2.2" fill="#fff"/>'
 }else{
  const full=is(125),cx=full?50:10,cy=full?50:90,R=full?45:80
  const point=(a,r)=>[cx+Math.cos(a*Math.PI/180)*r,cy-Math.sin(a*Math.PI/180)*r]
  let tip=point(st.x,R-4)
  svg+='<path d="M'+cx+' '+cy+'h'+R+'M'+cx+' '+cy+'v-'+R+'" stroke="#7fbcac"/>'
  for(let a=0;a<=(full?360:90);a+=full?15:5)svg+='<path d="M'+point(a,R)+'L'+point(a,R-(a%30?4:9))+'" stroke="'+(a%30?'#8ec6ce':'#f7eee5')+'" stroke-width="1.5"/>'
  svg+='<path d="M'+cx+' '+cy+'L'+tip+'" stroke="#ffda7b" stroke-width="3" stroke-linecap="round"/><circle cx="'+cx+'" cy="'+cy+'" r="4" fill="#9bf7db"/><circle cx="'+tip[0]+'" cy="'+tip[1]+'" r="4.3" fill="#ffe39b"/>'
 }
 $('pad').innerHTML='<svg aria-hidden="true" viewBox="0 0 100 100">'+svg+'</svg>'
}
function renderPlot(){
 const idx=st.axis||0,c=r.controls[idx],other=nums(),points=[]
 const length=valueSteps(c)
 const calc=x=>r.calculate(...other.map((v,i)=>idx===i?x:v))[0]
 for(let i=0;i<=length;i++)points.push(calc(snap(c,c.min+i*c.step)))
 const lo=Math.min(...points),hi=Math.max(...points),y=v=>hi===lo?43:78-68*(v-lo)/(hi-lo)
 st.curveF=(other[idx]-c.min)/(c.max-c.min)
 st.sample=f=>hi===lo?.5:(points[Math.round(f*length)]-lo)/(hi-lo)
 const x=8+384*(other[idx]-c.min)/(c.max-c.min)
 const plot=$('plot')
 if(!$('curve')){
  plot.innerHTML='<div class="sstrow" id="laxes"></div><div class="sstrow"><small id="lspan"></small></div><svg id="lcurve" viewBox="0 0 400 88" preserveAspectRatio="none" role="img"></svg><div class="sstrow"><small id="lmin"></small><span class="sstgap"></span><small id="lmax"></small></div>'
  r.controls.forEach((p,i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=p.name
   b.onclick=()=>{st.axis=i;renderPlot();paint()}
   $('axes').append(b)
  })
 }
 Array.from($('axes').children).forEach((el,i)=>el.setAttribute('aria-pressed',String(idx===i)))
 $('span').textContent=r.unit+' · '+fmt(lo)+' – '+fmt(hi)
 $('min').textContent=c.min;$('max').textContent=c.max
 const curve=$('curve')
 const base=logs.at(-1)||st.start,refX=8+384*(base.values[idx]-c.min)/(c.max-c.min)
 const refDot=base.values.every((v,i)=>idx===i||other[i]===v)?'<circle cx="'+refX+'" cy="'+y(base.value)+'" r="6" fill="#132b31" stroke="#f1fbff" stroke-width="2"/>':''
 curve.setAttribute('aria-label',c.name+' → '+r.unit)
 curve.innerHTML='<path d="M8 8V78H392" fill="none" stroke="#638995"/><polyline fill="none" stroke="#81f4d5" stroke-width="2.6" points="'+points.map((v,i)=>(8+i*384/length)+','+y(v)).join(' ')+'"/><path d="M'+x+' 6V80" stroke="#ffdc97" stroke-dasharray="4 3"/>'+refDot+'<circle cx="'+x+'" cy="'+y(st.value)+'" r="5.5" fill="#ffdc97"/>'
 curve.onclick=e=>{let rect=curve.getBoundingClientRect();setNumber(idx,c.min+(c.max-c.min)*((e.clientX-rect.left)/rect.width*400-8)/384)}
}
function sequenceView(){
 if(!r.order)return
 const track=$('sequence')
 track.innerHTML=''
 const count=steps.length
 for(let i=0;i<order.length;i++){
  const label=i<count?r.choices[steps[i]][0]:t('Step ','ជំហាន ')+(i+1)
  const chip=document.createElement('button')
  chip.type='button';chip.disabled=i>=count
  chip.textContent=i<count?(i+1)+' · '+label+'  ×':label
  chip.setAttribute('aria-label',i<count?t('Remove ','លុប ')+label:label)
  chip.onclick=()=>{steps.splice(i,1);choice=steps.at(-1)??-1;changed();controlsState();paint()}
  track.append(chip)
 }
}
function viewTools(){
 $('camera').onclick=()=>{const box=$('cameraPanel');box.hidden=!box.hidden;$('camera').setAttribute('aria-expanded',String(!box.hidden))}
 for(const [id,a,b] of [['left',-.33,0],['right',.33,0],['up',0,.12],['down',0,-.12]]){
  $(id).onclick=()=>{turn+=a;tilt=Math.min(.78,Math.max(.06,tilt+b));paint()}
 }
}

