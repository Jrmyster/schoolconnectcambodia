const starts=[0,16,32,48,65,84,102,119,134,155,172,190,207,228,244,264]
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const get=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('scc.'+key))??fallback}catch{return fallback}}
const save=(key,value)=>{try{localStorage.setItem('scc.'+key,JSON.stringify(value));return true}catch{return false}}
const fmt=n=>String(Math.round(n*100)/100)
const val=s=>Number(s.trim().replace(/[០-៩]/g,c=>c.charCodeAt(0)-6016).replace('−','-').replace(',','.'))
const mix=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function start(host,N,L,km,choose,indices,open){
 const root=host.shadowRoot,t=(a,b)=>km?b:a,$=id=>root.getElementById(id)
 const titles=km?['មធ្យមសិក្សាបឋមភូមិ','មធ្យមសិក្សាទុតិយភូមិ','បរិញ្ញាបត្រ','ស្រាវជ្រាវ']:['Lower Secondary','Upper Secondary','Undergraduate','Research']
 const row=N===41?catalog[N].map((s,i)=>i===3?t('Count the gene copies','រាប់ចំនួនច្បាប់ចម្លងហ្សែន'):s):catalog[N],id=N<285?starts.findLastIndex(n=>n<=N):N<307?4:N<355?Math.floor((N-307)/3):clusters[N-355]
 const board=!starts.includes(N)&&!custom[N],shape=custom[N]?.shape,law=custom[N]?.law||laws[id]
 const [lx,ly,unit]=N===41&&km?['ច្បាប់ចម្លងអាឡែលលុប','ច្បាប់ចម្លងផ្សេងទៀត','ប្រេកង់អាឡែល']:custom[N]?.labels||subjects[id].slice(5,8),progress=i=>'path.v1.'+N+'.'+i
 const secret=Math.random()<.5?0:1,challenge=()=>({fn:law[L===0?2:L===3?2+secret:3]})
 let x=1,y=3,yaw=-.49,tilt=.55,show=false,freeze=matchMedia('(prefers-reduced-motion: reduce)').matches||!!navigator.connection?.saveData
 let cards,hits=[],slots=[],rows=1,mark=()=>'',check,reset,live=true,raf=0,visible=false
 const btn=(id,s)=>'<button type="button" id="'+id+'">'+esc(s)+'</button>'
 root.innerHTML='<style>'+css+'</style><details '+(open?'open':'')+'><summary><span>◈ 3D · '+esc(row[3])+'<small>'+titles[L]+' · '+t('Interactive challenge','លំហាត់អន្តរកម្ម')+'</small></span></summary>'+
 (indices.length>1?'<nav id="branches">'+indices.map(i=>'<button aria-pressed="'+(i===N)+'">'+esc(catalog[i][3])+'</button>').join('')+'</nav>':'')+
 '<nav id="levels"></nav><div class="grid"><div class="art"><canvas id="world" aria-label="'+esc(row[3])+'" tabindex="0"></canvas><div class="row">'+btn('left','↶')+btn('home',t('View','ទិដ្ឋភាព'))+btn('right','↷')+btn('motion','Pause')+'</div><small>'+t('Drag or use arrow keys to rotate. Schematic view.','អូស ឬប្រើព្រួញដើម្បីបង្វិលរូបភាព។')+'</small><div id="route"></div><div id="field" hidden><b id="fieldname"></b><small id="fieldnote"></small><svg viewBox="0 0 420 245" id="terrain"></svg><small id="inspect"></small></div></div>'+
 '<div class="work"><strong>'+esc(km?row[2]:row[1])+'</strong><div id="task"></div>'+
 (L>=2?'<div class="target"><b>'+t('Investigation','ការស្រាវជ្រាវ')+'</b><div>'+esc(row[4+L])+'</div></div><label>'+t(L===2?'Use the model to explain a constraint or exception.':'Give a competing explanation and an observation that would rule it out.','សរសេរការពន្យល់ និងភស្តុតាងរបស់អ្នក។')+'<textarea rows="2" id="note" maxlength="900"></textarea></label><small>'+t('Discuss with a teacher. Notes clear when you change lessons or levels.','ពិភាក្សាជាមួយគ្រូ។ កំណត់ត្រានឹងបាត់ពេលប្ដូរមេរៀន ឬកម្រិត។')+'</small>':'')+
 '<div class="row">'+btn('check',t('Check level','ពិនិត្យចម្លើយ'))+btn('reset',t('Restart','ចាប់ផ្ដើមម្ដងទៀត'))+'</div><div id="msg" class="result" role="status"></div>'+
 (L<2?'<small>'+t('Try in the lesson','សាកល្បងក្នុងមេរៀន')+' · '+esc(row[4+L])+'</small>':'')+'</div></div></details>'
 const menu=()=>{$('levels').innerHTML=titles.map((s,i)=>'<button type="button" aria-pressed="'+(i===L)+'">'+(get(progress(i),false)?'✓ ':'')+s+'</button>').join('')
 Array.from($('levels').children).forEach((b,i)=>b.onclick=()=>{if(i!==L)choose(N,i)})}
 menu()
 if($('branches'))Array.from($('branches').children).forEach((b,i)=>b.onclick=()=>choose(indices[i],L))
 const report=(ok,msg)=>{$('msg').dataset.ok=ok;$('msg').textContent=msg}
 $('reset').onclick=()=>choose(N,L,true)
 $('check').onclick=()=>{
  if(L>=2&&!$('note').value.trim()){report(false,t('First add your reasoning.','សូមសរសេរហេតុផលជាមុនសិន។'));return}
  const [ok,feedback]=check()
  if(ok){
   const prior=get(progress(L),false)
   if(save(progress(L),true)){menu();if(!prior)window.dispatchEvent(new CustomEvent('scc-achievement',{detail:['path',N]}))}
  }
  report(ok,(ok?t('✓ Model check passed. ','✓ ត្រឹមត្រូវ! '):t('Try again. ','សាកល្បងម្ដងទៀត។ '))+feedback)
  render()
 }
 /*PAINT*/
 /*PLOT*/
 function allocation(){
  const a=val($('bed1').value),b=val($('bed2').value),c=60-a-b,valid=Number.isFinite(c)&&a>=0&&b>=0&&c>=0
  return {net:valid?[a,.9*b,.8*c]:[0,0,0],c,valid}
 }
 if(board){
  const pickText=q=>q[km?1:0]||q[0]
  const pool=steps[N].map(pickText)
  let second=N+1
  while(!maps[second]||steps[second].some(q=>pool.includes(pickText(q))))second=(second+1)%catalog.length
  cards=[maps[N],maps[second]]
  pool.push(...steps[second].map(pickText))
  const order=mix([0,1,2,3,4,5]),labels='ABCDEF'
  mark=v=>labels[order.indexOf(v)]
  rows=L===3?2:1
  const initial=L===0?[0,1]:L===1?[0]:[]
  let seq=initial.slice()
  const options=order.filter(i=>!initial.includes(i)&&(L!==0||i>=2)&&(L!==1||i!==3))
  const question=[t('Choose the missing result.','ជ្រើសរើសលទ្ធផលដែលខ្វះ។'),t('Choose the next step and then the result.','ជ្រើសជំហានបន្ទាប់ និងលទ្ធផល។'),t('Build a complete path. Leave the other case aside.','រៀបជំហានឱ្យបានពេញលេញ។'),t('Separate two cases. Complete A, then B. Challenge one conclusion.','បំបែកករណីទាំងពីរ។ បំពេញ A រួច B។')][L]
  const cue=t('Starting point → reasoning → result','ចំណុចដើម → ហេតុផល → លទ្ធផល')
  $('task').innerHTML='<div class="target">'+question+'<small>'+cue+'</small></div><div id="bank"></div>'+btn('undo',t('Undo','ថយក្រោយ'))
  if(L===3)$('task').firstChild.insertAdjacentHTML('beforeend','<small>A · '+esc(row[1])+'<br>B · '+esc(catalog[second][1])+'</small>')
  const set=()=>{
   slots=[0,1,2].map(i=>[seq[i],seq[i+3]])
   $('route').innerHTML=Array.from({length:rows},(_,j)=>'<b>'+(j?'B':'A')+' · '+esc(catalog[j?second:N][km?2:1])+'</b>'+slots.map((s,i)=>'<span>'+(i+1)+' · '+(s[j]==null?'…':esc(pool[s[j]]))+'</span>').join('')).join('')
   $('undo').disabled=seq.length===initial.length
   Array.from($('bank').children).forEach((b,i)=>{b.disabled=seq.includes(options[i])||seq.length===rows*3;b.setAttribute('aria-pressed',seq.includes(options[i]))})
   report(false,'');render()
  }
  $('bank').innerHTML=options.map(i=>'<button>'+mark(i)+' · '+esc(pool[i])+'</button>').join('')
  Array.from($('bank').children).forEach((b,i)=>b.onclick=()=>{seq.push(options[i]);set()})
  $('undo').onclick=()=>{if(seq.length>initial.length)seq.pop();set()}
  let origin
  canvas.addEventListener('pointerdown',e=>origin=[e.clientX,e.clientY])
  canvas.addEventListener('click',e=>{
   if(origin&&Math.hypot(e.clientX-origin[0],e.clientY-origin[1])>6)return
   const box=canvas.getBoundingClientRect()
   for(const [[u,v],i,j] of hits)if(Math.hypot(e.clientX-box.left-u,e.clientY-box.top-v)<25&&i+j*3<seq.length&&i+j*3>=initial.length){seq.length=i+j*3;set();break}
  })
  check=()=>{
   const n=seq.findIndex((v,i)=>v!==i)
   if(n!==-1)return [false,(n<3?'A':'B')+(n%3+1)+' · '+t('Reconsider this link. Does it belong to the right case and follow the previous step?','ពិនិត្យជំហាននេះម្ដងទៀត។')]
   return seq.length===3*rows?[true,pool.slice(0,3).join(' → ')]:[false,cue]
  }
  set()
 }else{
  const [a,b,f,g,why]=law,goal=fmt(g(4,3)),easy=fmt(f(3,3)),blind=[5,4]
  let price=10
  for(let i=1;i<=5;i++)for(let j=1;j<=5;j++)if(fmt(g(i,j))===goal)price=Math.min(price,i+j)
  const control=(i,name,n)=>'<div class="control"><label for="'+i+'">'+i+' · '+esc(name)+'</label><button aria-label="− '+esc(name)+'" data-var="'+i+'" data-d="-1">−</button><input type="text" inputmode="numeric" id="'+i+'" value="'+n+'"><button aria-label="+ '+esc(name)+'" data-var="'+i+'" data-d="1">+</button></div>'
  const target=[t('Adjust x to reach ','កែ x ដើម្បីទទួលបាន ')+easy+' '+unit+' · y = 3',t('Set x = 4 and y = 2. Predict B before checking.','កំណត់ x = 4 និង y = 2។ ទាយលទ្ធផល B។'),t('Reach ','សម្រេចគោលដៅ ')+goal+' '+unit+t(' using B. Minimize the cost x + y.',' តាម B។ រក x + y តូចបំផុត។'),t('Record three different trials. Identify the hidden rule and predict (5, 4) without sampling it.','កត់ត្រាការសាកល្បង ៣ ផ្សេងគ្នា។ រកច្បាប់ និងទាយលទ្ធផល (5, 4)។')][L]
  const rice=N===228&&L===2
  $('task').innerHTML='<div class="target">'+esc(target)+'</div><div>A = '+esc(a)+(L?' · B = '+esc(b):'')+'</div><small>'+esc(N===41?t('Each helix counts as one gene copy. In B, add one gold copy to the sample.','រូបខ្សែរមួលមួយតាងឱ្យច្បាប់ចម្លងហ្សែនមួយ។ ក្នុង B បន្ថែមមួយពណ៌មាស។'):why)+'</small>'+control('x',lx,1)+(L?control('y',ly,3):'<small>y · '+esc(ly)+' = 3</small>')+
   '<div id="reading"></div>'+(L===3?btn('record',t('Record trial','កត់ត្រា'))+'<div id="trials"></div><label>'+t('Which rule?','ច្បាប់មួយណា?')+'<select id="rule"><option>—</option><option>A</option><option>B</option></select></label>':'')+
   (L%2?'<label>'+t('Prediction · round to two decimals','ការទស្សន៍ទាយ · បង្គត់ពីរខ្ទង់')+' ('+esc(unit)+')<input type="text" inputmode="decimal" id="guess"></label>':'')+
   (rice?'<div class="target">Separate tank · 60 L. A retains 100%, B 90%, C 80%. Can all three get 18 L?</div>'+control('bed1','A · L',20)+control('bed2','B · L',20)+'<small id="net"></small><label>Feasible?<select id="feasible"><option>—</option><option>Yes</option><option>No</option></select></label>':'')
  const trials=new Map()
  const move=()=>{
   const read=s=>Math.max(1,Math.min(5,Math.round(val($(s).value)||1)))
   x=read('x');y=L?read('y'):3;show=false
   $('reading').textContent=(L===3?'A '+fmt(f(x,y))+' · B '+fmt(g(x,y)):L===2?'B '+fmt(g(x,y))+' · x + y = '+(x+y):'A '+fmt(f(x,y)))+(L!==2?' '+unit:'')
   if(rice){const {valid,net,c}=allocation();$('net').textContent=valid?'C · '+fmt(c)+' L → net '+net.map(fmt).join(' / ')+' L':'Check the 60 L budget'}
   if(L===3)$('record').disabled=(x===5&&y===4)||trials.has(x+','+y)
   plot();render();report(false,'')
  }
  if(L===3)$('record').onclick=()=>{
   let tag=x+','+y
   trials.set(tag,'('+tag+') → '+fmt(challenge().fn(x,y))+' '+unit)
   $('trials').textContent=Array.from(trials.values()).join('\n');move()
  }
  root.querySelectorAll('.control').forEach(el=>{
   const input=el.querySelector('input'),bed=input.id.startsWith('bed')
   const limit=v=>Math.min(bed?60:5,Math.max(bed?0:1,Math.round(v)||0))
   input.oninput=move;input.onchange=()=>{input.value=limit(val(input.value));move()}
   el.querySelectorAll('button').forEach(b=>b.onclick=()=>{input.value=limit(val(input.value)+Number(b.dataset.d));move()})
  })
  const select=e=>{if(!e.target.dataset.i)return;e.preventDefault();$('x').value=e.target.dataset.i;$('y').value=e.target.dataset.j;move()}
  $('terrain').onclick=select;$('terrain').onkeydown=e=>{if(['Enter',' '].includes(e.key))select(e)}
  check=()=>{
   const near=v=>$('guess').value.trim()!==''&&Math.abs(val($('guess').value)-v)<.00501
   if(L===0)return [easy===fmt(f(x,y)),'A = '+fmt(f(x,y))+' '+unit+' · '+why]
   if(L===1)return [x===4&&y===2&&near(g(4,2)),x!==4||y!==2?target:'B = '+fmt(g(x,y))+' '+unit+' · '+why]
   if(L===2){
    if(fmt(g(x,y))!==goal||x+y>price)return [false,t('Compare the cost of all the gold settings.','ប្រៀបធៀបតម្លៃនៃការកំណត់ពណ៌មាស។')]
    if(rice&&(!allocation().valid||$('feasible').selectedIndex!==2))return [false,'Add 18/1, 18/0.9 and 18/0.8. Compare with the tank.']
    return [true,'x + y = '+price+(rice?' · Minimum water = 60.5 L. The tank is 0.5 L short.':'')]
   }
   if(trials.size<3)return [false,target]
   const answer=challenge().fn(...blind)
   show=$('rule').selectedIndex===secret+1&&near(answer)
   return [show,show?'(5, 4) → '+fmt(answer)+' '+unit+' · '+(shape?why:subjects[id][8]):t('Sample where the two rules differ and use the supported rule at (5, 4).','សាកល្បងនៅកន្លែងដែលច្បាប់ទាំងពីរខុសគ្នា។')]
  }
  move()
 }
 $('left').onclick=()=>camera(-.3);$('right').onclick=()=>camera(.3);$('home').onclick=()=>camera(0)
 const label=()=>$('motion').textContent=freeze?t('Animate','ចលនា'):t('Pause','ផ្អាក')
 const tick=now=>{raf=0;if(!live||!visible||freeze)return
  if(now-last>65){clock+=Math.min(.1,(now-last)/1000);last=now;render()}
  raf=requestAnimationFrame(tick)}
 function run(){if(live&&visible&&!freeze&&!raf)raf=requestAnimationFrame(tick)}
 $('motion').hidden=board?false:shape?!['beads','gas','dna','wheel','orbit','atom','disc','coil','earth','arc','hill','wave','flight','pendulum'].includes(shape):![1,7,13,15].includes(id)
 $('motion').onclick=()=>{freeze=!freeze;label();run()};label()
 const resize=new ResizeObserver(render),sight=new IntersectionObserver(es=>{visible=es[0].isIntersecting;run()})
 resize.observe(canvas);if(!$('motion').hidden)sight.observe(canvas)
 host.dispose=()=>{live=false;cancelAnimationFrame(raf);resize.disconnect();sight.disconnect()}
}
