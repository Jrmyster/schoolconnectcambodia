// Each function compares two plans with the same input and units.
const futureModels=[
 x=>[8*.4*x*.8,12*.4*x*.8], x=>[300*x,120*x],
 x=>[.7*x/4,.9*x/4], x=>[Math.min(1000,x*80),Math.min(2000,x*80)],
 x=>[20+x,32], x=>[48000/x,6000],
 x=>[x*50,50], x=>[x/10,x/30],
 x=>[40*x,5*x], x=>[6*x,10+2*x],
 x=>[.75*x,.3*x], x=>[12*x,60+4*x]
]
const futureSteps=[
 ['Sunlight','ពន្លឺថ្ងៃ','Solar roof','ដំបូលសូឡា','Classroom','ថ្នាក់រៀន'],
 ['Sunlight','ពន្លឺថ្ងៃ','Window','បង្អួច','Indoor heat','កម្ដៅក្នុងបន្ទប់'],
 ['Reservoir','អាងទឹក','Canal','ប្រឡាយ','Rice fields','ស្រែស្រូវ'],
 ['Rain','ភ្លៀង','Tank','ធុងទឹក','Garden','សួន'],
 ['Village','ភូមិ','Bus route','ផ្លូវរថយន្ត','School','សាលា'],
 ['Passengers','អ្នកដំណើរ','Shuttle','រថយន្ត','Market','ផ្សារ'],
 ['Internet','អ៊ីនធឺណិត','School Wi-Fi','Wi-Fi សាលា','Students','សិស្ស'],
 ['Satellite','ផ្កាយរណប','Pixels','ភីកសែល','Lake map','ផែនទីបឹង'],
 ['Carving','ចម្លាក់','3D scan','ស្កេន 3D','Exhibit','ពិព័រណ៍'],
 ['Potter','ជាងក្អម','Recording','ថតសំឡេង','Captions','អក្សររត់'],
 ['Market','ផ្សារ','Sorting','ការញែក','Disposal','ការចាក់ចោល'],
 ['Bicycles','កង់','Inspection','ពិនិត្យ','Repair','ជួសជុល']
]
function fcArt(i){
 const sun=round(119,26,15,'#fff4b0'),c='#133d50',p='#fff2c3',a='#7edfd2'
 const mountain=fill('M0 50Q38 20 73 43T160 27V80H0Z','#478687')+fill('M0 58Q47 34 98 50T160 40V80H0Z','#236568')
 const shadow=box(0,64,160,16,'#193f50'),trees=g(13,68,palm(0,0,.9),.88)+fir(143,65,.7)
 const scene=[
  mountain+trees+shadow+g(72,72,landmark(3,1),1.05),
  mountain+fill('M0 56L160 43V80H0Z','#93be4a')+fill('M0 59L95 47L41 80H0Z','#b6e86c')+fill('M115 47Q55 66 86 80H130Q63 62 124 47','#96edff')+trees+g(49,57,hall('#d55536',c),.45)+palm(113,69,.83),
  mountain+shadow+box(24,32,98,30,p,7)+box(24,51,98,12,'#fa8753',2)+repeat(5,n=>box(30+18*n,36,15,13,c,2))+[44,102].map(x=>round(x,63,8,c)+round(x,63,4,p)).join('')+palm(139,68,.96)+stroke('M6 72H36M68 72H98M123 72H154',p),
  mountain+trees+g(76,48,box(-36,-19,72,42,c,4)+box(-31,-14,62,32,'#7feade',2)+box(-42,23,84,5,p)+stroke('M-23 0Q-12 -5 0 1Q11 -5 23 0V14Q12 9 0 15Q-12 9 -23 14Z M0 1V14',c,2.5))+stroke('M59 17Q76 2 93 17 M67 22Q76 14 85 22',p,3),
  mountain+trees+shadow+repeat(3,n=>g(41+n*37,64,box(-17,-17,34,18,'#e7985e')+box(-5,-13,10,14,c)+repeat(5,j=>box(-15+2*j,-22-6*j,30-j*4,7,j%2?p:'#ffa551',3))+fill('M-5-46L0-58L5-46Z',p),n===1?1:.73)),
  mountain+shadow+g(86,64,hall('#e07b53',c),.62)+fir(124,64,1.15)+palm(34,70,1.03)+box(49,49,18,21,a,2)+box(72,49,18,21,'#f9cb62',2)+box(95,49,18,21,'#8fda75',2)+repeat(3,j=>box(47+23*j,48,22,4,p))
 ][i]
 return '<svg viewBox="0 0 160 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+box(0,0,160,80,plans[i][0][2])+sun+stroke('M7 18h35m-18 6h28m54 6h36','#fff9',3)+scene+'</svg>'
}
function mountFuture(el,scores,title,local){
 const key='future.work.1.',checked=k=>read(key+'goal.'+k,false)===true
 let active=read(key+'project',0)
 if(!Number.isInteger(active)||active<0||active>=12)active=0
 const name=n=>label(plans[n>>1][1+n%2][0],0)
 const countGoals=(from,n)=>Array.from({length:n},(_,j)=>+checked(from+j)).reduce((a,b)=>a+b,0)
 el.dataset.lang=String(km);el.dataset.lite=String(lite);el.dataset.total=String(scores.filter(Boolean).length)
 const $=id=>q('#'+id,el)
 el.innerHTML=`<div id="fcHub" lang="${km?'km':'en'}">
 <div class="fcHero${lite?' fcLite':''}">
 <div class="fcStory"><div class="fcOver">${t('6 paths · 12 projects','៦ ផ្លូវ · ១២ គម្រោង')}</div>
 <h2>${title}</h2><p>${t('What would you change in your community? Test two ideas, compare the results and make a plan.','តើអ្នកចង់ផ្លាស់ប្ដូរអ្វីក្នុងសហគមន៍? សាកល្បងគំនិតពីរ ប្រៀបធៀបលទ្ធផល និងរៀបផែនការ។')}</p>
 <div class="fcTools"><button id="fcStart"></button><button id="fcVisit">${t('My city map','ផែនទីទីក្រុងខ្ញុំ')} ↓</button></div>
 </div></div>
 <div id="fcCity" tabindex="-1"></div>
 <div class="fcPad">
 <div class="fcRow"><h3>${t('Choose a path','ជ្រើសរើសផ្លូវមួយ')}</h3><span id="fcGoal" role="status"></span></div>
 <div class="fcPaths">${plans.map(([path],j)=>`<button data-path="${j}" style="--tint:${path[2]}">${fcArt(j)}<span>${label(path,0)}</span><i></i></button>`).join('')}</div>
 <div id="fcProject"></div>
 <div class="fcEnd"><span>${t('Ready to plan a whole city?','ត្រៀមរៀបផែនការទីក្រុងទាំងមូលហើយឬនៅ?')}</span><a href="/scc-study/computing-automation${km?'?lang=km':''}#future-game">${t('Play Civilization 2100','លេងអរិយធម៌ ២១០០')} →</a></div>
 </div></div>`
 const jump=node=>{node.focus({preventScroll:true});node.scrollIntoView({block:'start'})}
 const city=$('fcCity')
 const visit=id=>{city.visitSite?.(id);jump(city)}
 $('fcVisit').onclick=()=>visit()
 city.openProject=id=>{render(id);jump($('fcSwitcher'))}
 city.setPolicy=(g,n)=>{
  if(!write(key+'priority.'+g,n))progress()
  if(g===(active>>1))updateChoice(n)
  city.cityAction?.(28+g)
 }
 let updateChoice=()=>{}
 $('fcStart').onclick=()=>jump($('fcTitle'))
 const paths=[...el.querySelectorAll('[data-path]')]
 paths.forEach((b,j)=>b.onclick=()=>{render((active>>1)===j?active:2*j);jump($('fcSwitcher'))})
 function progress(){
  const total=countGoals(0,36)
  $('fcGoal').textContent=t('Topic goals','គោលដៅប្រធានបទ')+' · '+total+' / 36'
  $('fcStart').textContent=(total||active?t('Continue project','បន្តគម្រោង'):t('Start a project','ចាប់ផ្ដើមគម្រោង'))+' ↓'
  paths.forEach((b,j)=>{
   const n=countGoals(j*6,6)
   b.querySelector('i').style.width=n/6*100+'%'
   b.setAttribute('aria-label',label(plans[j][0],0)+' · '+n+' / 6')
  })
  $('fcDone').textContent=countGoals(active*3,3)+' / 3'
  Array.from($('fcSwitcher').children).forEach((b,j)=>{const k=active-active%2+j;b.textContent=(countGoals(k*3,3)===3?'✓ ':'')+name(k)})
  $('fcLocal').textContent=temporary?t('Storage unavailable. Save a copy before leaving.','មិនអាចរក្សាទុកបានទេ។ សូមចម្លងមុនចាកចេញ។'):local
 }
 function render(index){
  active=index
  const group=active>>1,project=$('fcProject'),path=plans[group][0]
  const [meta,question,story,options,lesson,goals,links]=plans[group][1+active%2]
  const values=options[2].split(' ').map(Number),calc=futureModels[active],steps=futureSteps[active]
  const max=Math.max(...values.flatMap(calc))
  paths.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===group)))
  project.style.setProperty('--fcColor',path[2])
  project.innerHTML=`<div id="fcSwitcher" role="group" aria-label="${t('Choose a project','ជ្រើសគម្រោង')}" tabindex="-1">${[0,1].map(j=>'<button aria-pressed="'+(j===active%2)+'">'+name(group*2+j)+'</button>').join('')}</div>
  <div class="fcLayout">
   <section class="fcCase"><div class="fcOver">${label(meta,2)} · ${label(path,0)}</div>
    <h3 id="fcTitle" tabindex="-1">${label(question,0)}</h3>
    <p>${label(story,0)}</p>
    <div class="fcFlow">${[0,2,4].map(n=>'<span>'+label(steps,n)+'</span>').join('<b aria-hidden="true">→</b>')}</div>
    <div class="fcInput"><b>${label(options,0)}</b><div role="group" aria-label="${label(options,0)}">${values.map(v=>'<button>'+v+'</button>').join('')}</div></div>
    <div id="fcData" aria-live="polite" aria-atomic="true">${[3,5].map(k=>'<div class="fcBar"><div class="fcRow"><span>'+label(options,k)+'</span><strong></strong></div><div><i></i></div></div>').join('')}</div>
    <p class="fcRule">${label(lesson,0)}</p>
    <small>${t('Illustrative numbers for class.','តួលេខសន្មតសម្រាប់ថ្នាក់រៀន។')} <a href="${path[4]}" target="_blank" rel="noopener noreferrer">${t('Cambodia context','បរិបទកម្ពុជា')} · ${path[3]} ↗</a></small>
   </section>
   <section class="fcTasks"><div class="fcRow"><h3>${t('My topic goals','គោលដៅរបស់ខ្ញុំ')}</h3><b id="fcDone"></b></div>
   ${[0,1,2].map(j=>'<label class="fcTask"><input type="checkbox" '+(checked(active*3+j)?'checked':'')+'><span>'+label(goals,2*j)+'</span></label>').join('')}
   <label for="fcText">${t('My proposal','សំណើរបស់ខ្ញុំ')}</label>
   <textarea rows="3" maxlength="1800" id="fcText" placeholder="${t('Which plan would you choose? Give a number and a drawback.','តើអ្នកជ្រើសផែនការណា? បញ្ជាក់តួលេខមួយ និងគុណវិបត្តិមួយ។')}"></textarea>
   <small><span id="fcLocal"></span> ${t('Others using it can see your notes.','អ្នកប្រើប្រាស់ផ្សេងទៀតអាចមើលកំណត់ត្រានេះ។')}</small>
   <h3>${t('Learn the science and skills','រៀនវិទ្យាសាស្ត្រ និងជំនាញ')}</h3>
   <div class="fcLinks">${links.map(r=>'<a href="'+r[0]+'">'+label(r,1)+' →</a>').join('')}</div>
   <button id="fcFind"></button> <button id="fcNext">${t('Next project','គម្រោងបន្ទាប់')} →</button>
   </section>
  </div>`
  const choices=outlook.slice(group*3,group*3+3)
  project.insertAdjacentHTML('beforeend',`<section id="fcOutlook"><div class="fcOver">${t('Cambodia 2035 → 2050 · Possible futures','កម្ពុជា ២០៣៥ → ២០៥០ · អនាគតដែលអាចកើតឡើង')}</div><h3>${t('Which would you fund first in 2035?','តើអ្នកនឹងផ្ដល់ថវិកាអ្វីមុននៅឆ្នាំ ២០៣៥?')}</h3>
  <div class="fcChoices">${choices.slice(0,2).map(row=>'<button>'+label(row,0)+'</button>').join('')}</div>
  <p id="fcEffect" role="status"></p>
  <p><b>${t('Check in 2050','ពិនិត្យនៅឆ្នាំ ២០៥០')}</b> · ${label(choices[2],0)}</p><button id="fcSee">${t('View decision in 3D','មើលការសម្រេចចិត្តជា 3D')} ↑</button></section>`)
  const mapButton=()=>{$('fcFind').textContent=t('See in 3D','មើលជា 3D')+' · '+countGoals(active*3,3)+'/3 ↑'}
  mapButton()
  $('fcFind').onclick=()=>visit(active)
  $('fcSee').onclick=()=>visit(28+group)
  const buttons=[...$('fcOutlook').querySelectorAll('.fcChoices button')]
  const select=n=>{
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(n===j)))
   $('fcEffect').textContent=n===0||n===1?label(choices[n],2):t('Choose a priority to explore a possible benefit and a cost. Try both before deciding.','ជ្រើសអាទិភាពដើម្បីមើលអត្ថប្រយោជន៍ និងផលវិបាកដែលអាចកើតមាន។ សាកទាំងពីរមុនសម្រេច។')
  }
  updateChoice=select
  buttons.forEach((b,j)=>b.onclick=()=>city.setPolicy(group,j))
  select(read(key+'priority.'+group,-1))
  Array.from($('fcSwitcher').children).forEach((b,j)=>b.onclick=()=>{render(group*2+j);$('fcSwitcher').children[j].focus({preventScroll:true})})
  const inputs=[...project.querySelectorAll('.fcInput button')]
  const change=j=>{
   inputs.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===j)))
   calc(values[j]).forEach((v,k)=>{
    const row=$('fcData').children[k]
    q('strong',row).textContent=Number(v.toFixed(2))+' '+label(options,7)
    q('i',row).style.width=100*v/max+'%'
   })
  }
  inputs.forEach((b,j)=>b.onclick=()=>{change(j);write(key+'input.'+active,j)})
  const prev=read(key+'input.'+active,1)
  change([0,1,2].includes(prev)?prev:1)
  project.querySelectorAll('.fcTask input').forEach((b,k)=>b.onchange=()=>{write(key+'goal.'+(active*3+k),b.checked);progress();city.cityAction?.(active);mapButton()})
  const draft=read(key+'note.'+active,'')
  $('fcText').value=typeof draft==='string'?draft:''
  $('fcText').oninput=e=>{if(!write(key+'note.'+active,e.target.value))progress()}
  $('fcNext').onclick=()=>{render((active+1)%12);jump($('fcSwitcher'))}
  if(read(key+'project',0)!==active)write(key+'project',active)
  progress()
 }
 render(active)
}
