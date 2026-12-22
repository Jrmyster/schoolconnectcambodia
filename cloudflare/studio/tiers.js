// Keep original activities, solved-set storage and trial history accessible.
let tierOverride
function currentTier(){
 let saved=0
 try{saved=JSON.parse(localStorage.getItem('scc.nav.level'))}catch{}
 return tierOverride??([0,1,2,3].includes(saved)?saved:0)
}
const sequencing=()=>r.order&&(st.tier===1||st.tier==null)
function levels353(){
 const labels=km?['មធ្យមសិក្សាបឋមភូមិ','មធ្យមសិក្សាទុតិយភូមិ','បរិញ្ញាបត្រ','ស្រាវជ្រាវ']:['Lower Secondary','Upper Secondary','Undergraduate','Research']
 const L=st.tier,q=r.study[L],pair=q.mark?.points,advanced=L>1
 const key=i=>'progress.'+r.id+'.'+i
 const bar=document.createElement('div'),panel=document.createElement('section'),response=document.createElement('section')
 bar.className='labTiers';panel.className='labStudy labPrompt';panel.id='lstagePass'
 response.className='labStudy labResponse';response.id='lresponse'
 $('main').prepend(bar);$('goal').before(panel);$('feedback').before(response)
 const status=()=>Array.from(bar.children).forEach((el,i)=>{el.textContent=(get(key(i),false)?'✓ ':'')+labels[i]})
 labels.forEach((label,i)=>{
  const b=document.createElement('button');bar.append(b);b.type='button';b.setAttribute('aria-pressed',L===i)
  b.onclick=()=>{if(i!==st.tier){tierOverride=i;choose(r.id);$('main').querySelector('.labTiers').children[i].focus({preventScroll:true})}}
 })
 status()
 $('goal').hidden=$('check').hidden=$('remix').hidden=true
 st.beds=is(318)
 const at=id=>$('p'+id)
 const field=(id,label,negative=false)=>'<label>'+safe(label)+'<input autocomplete="off" type="text" inputmode="'+(negative?'text':'decimal')+'" id="lp'+id+'"></label>'
 const close=(id,v)=>{
  let raw=at(id).value.trim().replace(/[០-៩]/g,ch=>String(ch.charCodeAt(0)-0x17e0))
  if(Math.abs(v)>=1000&&/^[+−-]?\d{1,3}(?:[,\s]\d{3})+(?:\.\d+)?$/.test(raw))raw=raw.replace(/[,\s]/g,'')
  return Math.abs(parseValue(raw)-v)<.00501
 }
 const u=is(43)?'៛ saved':is(10)?'m (+ lake, − Mekong)':is(324)?'drops (+ past, − before)':is(318)?'gross units to C':r.unit
 const deltaUnit=r.unit?.startsWith('%')?'percentage points':is(10)?'m':is(324)?'drops':is(43)?'៛':u
 const reading=point=>r.calculate(...point)[0]
 const instructions=sequencing()?t('Tap all steps in order.','ចុចគ្រប់ជំហានតាមលំដាប់។'):r.order?t('Select one stage.','ជ្រើសរើសមួយជំហាន។'):r.controls&&!pair?t('Use the controls to meet the goal.','ប្រើឧបករណ៍ដើម្បីសម្រេចគោលដៅ។'):''
 let body='<b>'+labels[L]+'</b><div id="lpquestion" lang="en">'+safe(q.lead)+'</div>',answers=''
 if(instructions)body+='<small>'+instructions+'</small>'
 if(pair){
  const visit=t('Try each setting, then compare the readings.','សាកល្បងតម្លៃនីមួយៗ រួចប្រៀបធៀបលទ្ធផល។')
  body+='<small>'+(advanced?visit:t('Tap to try this setting or use the controls below.','ចុចដើម្បីសាកល្បង ឬប្រើឧបករណ៍ខាងក្រោម។'))+'</small>'
  body+='<div class="lpTrials">'+pair.map((point,i)=>'<button type="button" id="lptrial'+i+'"><b>'+letter(i)+'</b><span lang="en">'+point.map((v,j)=>safe(r.controls[j].name)+' <strong>'+safe(is(7)&&j?(v?'open':'closed'):fmt(v))+'</strong>').join('<br>')+'</span><span id="lpseen'+i+'"></span></button>').join('')+'</div>'
  if(is(318)&&advanced)body+='<small lang="en">60 units in total. The beds show net delivery at 100%, 90% and 80% retention. The meter shows the gross allocation to C.</small>'
  if(is(351))body+='<small lang="en">Tap the yellow target three times at each width. Record the misses before switching.</small>'
  let measurements=pair.map(reading)
  if(advanced){
   const expected=q.mark.ratio?measurements[1]/measurements[0]:measurements[1]-measurements[0]
   answers+=field('value',q.mark.ratio?t('Factor B ÷ A','ផលធៀប B ÷ A'):t('Signed change B − A','បម្រែបម្រួល B − A')+' · '+deltaUnit,!q.mark.ratio)
   if(is(43))answers+=field('reserve',L===2?'Largest treat leaving 5,000 riel after repair B (៛)':'Largest repair that still leaves 5,000 riel with no treat (៛)')
   if(is(318))answers+=field('net',L===2?'Minimum supply to deliver 18 net units to each bed':'Smallest net delivery in trial B at the displayed retentions')
   if(Math.abs(expected*100-Math.round(expected*100))>1e-6)answers+='<small>'+t('Round to two decimal places.','បង្គត់ត្រឹមពីរខ្ទង់ក្រោយក្បៀស។')+'</small>'
  }else answers+=field('value',t('Your answer','ចម្លើយរបស់អ្នក')+' · '+u,measurements[0]<0)
 }else if(L===1&&r.choices&&!r.order){
  const reasons=order.slice()
  for(let j=reasons.length-1;j>0;j--){const i=Math.floor(Math.random()*(j+1));[reasons[i],reasons[j]]=[reasons[j],reasons[i]]}
  answers+='<fieldset class="lpEvidence"><legend>'+t('Choose the reason for your answer','ជ្រើសរើសហេតុផលសម្រាប់ចម្លើយរបស់អ្នក')+'</legend>'+reasons.map(j=>'<label><input type="radio" name="lpwhy" value="'+j+'"><span lang="en">'+safe(r.choices[j][1])+'</span></label>').join('')+'</fieldset>'
 }
 if(q.note){
  body+='<p class="lpFollow" lang="en">'+safe(q.note)+'</p>'
  answers+='<label>'+t('Your reasoning','ការពន្យល់របស់អ្នក')+'<textarea aria-describedby="lpreview" maxlength="1500" rows="3"></textarea></label><small id="lpreview">'+t('The lab checks the model answer. Discuss your written reasoning with a teacher. Notes clear when you leave this question.','គំរូពិនិត្យតែចម្លើយក្នុងលំហាត់។ ពិភាក្សាការពន្យល់ជាមួយគ្រូ។ កំណត់ត្រានឹងបាត់ពេលចាកចេញពីសំណួរ។')+'</small>'
 }
 panel.innerHTML=body
 response.innerHTML=answers+button('pvalidate',t('Check level','ពិនិត្យកម្រិត'))+'<div id="lpresult" role="status"></div>'+button('pclassic',t('Original controls','ឧបករណ៍ដើម'))
 const notes=response.querySelector('textarea')
 const visited=new Set()
 function mark(){
  if(!pair||st.invalid||st.limit)return
  pair.forEach((point,i)=>{
   const chosen=point.every((v,j)=>nums()[j]===v)
   at('trial'+i).setAttribute('aria-pressed',String(chosen))
   if(chosen&&(!is(351)||taps>=3)){
    visited.add(i)
    at('seen'+i).textContent='✓ '+fmt(st.value)+' '+u+(is(351)?' · '+miss+t(' misses',' ខកខាន'):'')
   }
  })
 }
 if(pair)pair.forEach((point,i)=>at('trial'+i).onclick=()=>{
  recall({values:point});mark();paint()
 })
 const result=at('result')
 const clear=()=>{result.textContent='';result.className=''}
 response.oninput=clear
 st.clearStudy=clear;st.visit=mark;mark()
 at('validate').onclick=()=>{
  clear()
  const retry=msg=>{result.textContent=msg;result.className='tryAgain'}
  if(r.controls){
   if(!commitNumbers(true)||st.limit)return retry(t('Check the available amounts and control limits.','សូមពិនិត្យបរិមាណ និងដែនកំណត់។'))
   mark()
  }
  let explanation=''
  if(pair){
   if(visited.size!==pair.length)return retry(is(351)?'Complete three taps at each listed width.':t('Try all the listed settings on the model first.','សាកល្បងតម្លៃដែលបានផ្ដល់ទាំងអស់ជាមុនសិន។'))
   const [a,b]=pair.map(reading)
   const v=!advanced?a:q.mark.ratio?b/a:b-a
   if(!close('value',v))return retry((!advanced?t('Read the value for A. ','អានតម្លៃ A។ '):q.mark.ratio?t('Divide B by A. ','ចែក B នឹង A។ '):t('Subtract A from B. Keep the sign. ','ដក A ចេញពី B។ រក្សាសញ្ញា។ '))+(is(43)?'25,000 − repair − treat.':''))
   if(is(43)&&advanced&&!close('reserve',L===2?5000:20000))return retry('Set aside 5,000 from 25,000. Split the remaining amount between the repair and treat.')
   if(is(318)&&advanced&&!close('net',L===2?60.5:17.1))return retry(L===2?'Divide each 18-unit target by its retention fraction and sum.':'Compare 18, 19 × 0.9 and 23 × 0.8.')
   explanation=advanced?('A = '+fmt(a)+' · B = '+fmt(b)+' · '+(q.mark.ratio?'B ÷ A':'B − A')+' = '+fmt(v)):fmt(a)+' '+u
   if(is(43)&&advanced)explanation+=L===2?' · 25,000 − 15,000 − 5,000 leaves 5,000 riel for a treat.':' · Repairs above 20,000 riel cut savings below 5,000 even with no treat.'
   if(is(318)&&advanced)explanation+=L===2?' · 18 + 20 + 22.5 = 60.5':' · B delivers 18, 17.1 and 18.4.'
  }else if(r.controls){
   if(!st.win||(is(351)&&taps<3))return retry(t('Try again. ','សាកល្បងម្ដងទៀត។ ')+r.why)
   explanation=r.why
  }else if(sequencing()){
   const error=order.findIndex((_,i)=>steps[i]!==i)
   if(error>=0)return retry(t('Revisit step ','ពិនិត្យជំហានទី ')+(error+1)+' · '+r.choices[error][1])
   explanation=r.choices.map(c=>c[0]).join(' → ')
  }else{
   if(choice<0)return retry(t('Select an answer on the model.','សូមជ្រើសរើសចម្លើយ។'))
   const target=L===1?0:q.mark
   if(choice!==target)return retry(t('Try again. ','សាកល្បងម្ដងទៀត។ ')+(L===1?r.choices[choice][1]:t('Compare your selection to the question.','ប្រៀបធៀបជម្រើសនឹងសំណួរ។')))
   if(L===1&&response.querySelector('input:checked')?.value!=='0')return retry(t('Check the reason for your choice.','ពិនិត្យហេតុផលសម្រាប់ជម្រើសរបស់អ្នក។'))
   explanation=L===1?r.choices[0][1]:r.choices[target][0]
  }
  if(notes&&!notes.value.trim())return retry(t('Add your written reasoning for discussion.','សរសេរការពន្យល់របស់អ្នកសម្រាប់ពិភាក្សា។'))
  const passed=get(key(L),false)
  if(put(key(L),true)&&!passed)window.dispatchEvent(new CustomEvent('scc-achievement',{detail:['studio',r.id]}))
  status()
  if(!solved.has(r.id)){solved.add(r.id);put('done',Array.from(solved));populate()}
  result.className='yes';result.textContent=t('✓ Model answer correct. ','✓ ចម្លើយត្រឹមត្រូវ។ ')+explanation
 }
 at('classic').onclick=()=>{
  const back=at('classic')
  st.tier=null;st.beds=false;st.clearStudy=null;st.visit=null
  steps=[];choice=-1;match=false;goal=0;changed()
  panel.hidden=true;response.replaceChildren(back)
  back.textContent=t('Back to questions','ត្រឡប់ទៅសំណួរ');back.onclick=()=>choose(r.id)
  $('goal').hidden=$('check').hidden=false;$('goal').textContent=r.task
  $('remix').hidden=!!r.controls||!solved.has(r.id)
  $('sequence').hidden=$('undo').hidden=!r.order
  if(r.choices){drawChoices();controlsState()}
  for(const b of bar.children)b.setAttribute('aria-pressed','false')
  hint();paint()
 }
}
