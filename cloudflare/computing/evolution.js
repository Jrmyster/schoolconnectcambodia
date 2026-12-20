// A finite population with selection and random sampling. Colors are inherited intact in this illustration.
(()=>{
const css=/*EVOSTYLE*/
const route='#learn/life/evolutionary-biology'
const N=12
function probability(pale,mode){
 const a=pale*(mode===0?2:1),b=(N-pale)*(mode===1?2:1)
 return a/(a+b)
}
function offspring(pale,mode,rng=Math.random){
 let count=0,p=probability(pale,mode)
 for(let i=0;i<N;i++)if(rng()<p)count++
 return count
}
function moth(n){
 const [edge,light,mid,shade,detail]=n?['#172032','#607c9a','#263855','#0b1729','#b0d4d0']:['#885738','#fffdd3','#ffe2a4','#e29955','#884f31']
 const wing='<path d="M1 1 Q42 -8 32 15 C23 33 12 32 4 13Z" fill="url(#wing'+n+')" stroke="'+edge+'"/><path d="M1 -6 C12 -20 33 -25 47 -22 Q54 -19 42 -7 L21 10 Q12 12 1 4Z" fill="url(#wing'+n+')" stroke="'+edge+'" stroke-width="1.3"/><path d="M10 -10 Q13 -1 22 8 M26 -19 Q27 -6 35 -3 M34 -21 Q35 -12 42 -8 M14 11 Q22 18 29 16" fill="none" stroke="'+detail+'" opacity=".84" stroke-width="2"/><path d="M2 0 L40 -16 M3 0 L30 0 M7 7 L22 25" fill="none" stroke="'+edge+'" opacity=".58"/><circle cx="22" cy="-8" r="4.3" fill="'+edge+'" stroke="'+detail+'"/><circle cx="22" cy="-8" r="1.9" fill="'+light+'"/><path d="M1 -9 Q4 -24 12 -23" fill="none" stroke="'+edge+'" stroke-width="1.5"/>'
 return '<linearGradient id="wing'+n+'" x1="0" x2=".75" y2="1"><stop stop-color="'+light+'"/><stop offset=".55" stop-color="'+mid+'"/><stop offset="1" stop-color="'+shade+'"/></linearGradient><g id="moth'+n+'">'+wing+'<g transform="scale(-1 1)">'+wing+'</g><ellipse rx="4.5" ry="17" cy="4" fill="'+edge+'"/><ellipse rx="3" ry="9" fill="'+shade+'"/><circle cy="-10" r="5" fill="'+edge+'"/></g>'
}
function scene(mode,pale,gen){
 const colors=[['#ebcc90','#bf8758','#ffe9b0'],['#465871','#1a2536','#95a1a4'],['#50867e','#214f50','#78ad9a']][mode]
 let bark='',leaves='',moths=''
 for(let i=0;i<36;i++){
  const x=i*18-25,y=i*71%378-50
  bark+='<path d="M'+x+' -6 q-21 64 -1 124 t-3 148 t8 140 l10 0 q-24 -84 -4 -123 t5 -153 t-4 -136Z" fill="'+colors[i%3]+'" opacity=".26"/><path d="M'+x+' '+y+'q-14 36 -2 73t-5 72" fill="none" stroke="'+colors[1]+'" stroke-width="'+(2+i%5)+'" opacity=".48"/>'
 }
 for(let i=0;i<30;i++){
  const x=i%2?606:-6,y=(i*103)%390
  leaves+='<g transform="translate('+x+' '+y+') rotate('+((i%2?180:0)+i*37%118-59)+') scale('+(0.55+(i%6)*.12)+')"><path d="M0 0Q29 -38 81 -2Q40 25 0 0" fill="'+['#1f6450','#64923e','#134b49','#499767','#33896d'][i%5]+'"/><path d="M0 0L72 -3M21 0l15 -13M32 -1l19 9" stroke="#bae68c" opacity=".62" fill="none" stroke-width="2"/></g>'
 }
 for(let i=0;i<N;i++){
  const x=108+i%4*128+((i*17)%29)-14,y=70+Math.floor(i/4)*108+((i*9+5)%24)-12
  const tone=((i*5+gen*7)%N)<pale?0:1
  moths+='<g transform="translate('+x+' '+y+') rotate('+((i*49+gen*3)%68-33)+')"><g class="born"><ellipse cy="7" rx="39" ry="17" fill="#101529" opacity=".19"/><use href="#moth'+tone+'"/></g></g>'
 }
 return '<svg viewBox="0 0 600 360" aria-hidden="true"><defs>'+moth(0)+moth(1)+'<linearGradient id="bark" x2=".95" y2=".25"><stop stop-color="'+colors[1]+'"/><stop offset=".33" stop-color="'+colors[0]+'"/><stop offset=".78" stop-color="'+colors[0]+'"/><stop offset="1" stop-color="'+colors[1]+'"/></linearGradient><radialGradient id="sun" cx=".25" cy="0" r=".92"><stop stop-color="#ffea9e" stop-opacity=".3"/><stop offset=".55" stop-color="#153542" stop-opacity="0"/><stop offset="1" stop-color="#031c25" stop-opacity=".33"/></radialGradient></defs><rect width="600" height="360" fill="url(#bark)"/>'+bark+leaves+'<rect width="600" height="360" fill="url(#sun)"/>'+moths+'</svg>'
}
function lesson(root,km,level,full,state){
 const t=(en,kh)=>km?kh:en,$=id=>root.getElementById(id)
 const heading=t('Evolution and natural selection','ការវិវត្តន៍ និងជម្រើសធម្មជាតិ')
 const style='<style>'+css+'</style>'
 if(!full){
  root.innerHTML=style+'<a class="cross" href="/'+route+'"><svg viewBox="-55 -36 110 72" aria-hidden="true"><defs>'+moth(0)+'</defs><use href="#moth0"/></svg><span>'+heading+'<small>'+t('Explore inheritance and chance with 12 moths','ស្វែងយល់ពីតំណពូជ និងភាពចៃដន្យជាមួយមេអំបៅរាត្រី ១២ ក្បាល')+'</small></span>→</a>'
  return
 }
 const tasks=[
 t('Which color is harder for a bird to spot on pale bark? Predict which will leave more young. Then try a generation.','តើបក្សីពិបាកមើលឃើញពណ៌ណាលើសំបកឈើពណ៌ស្រាល? ទាយថាពណ៌ណាអាចបន្សល់កូនច្រើនជាង រួចសាកមួយជំនាន់។'),
 t('Run two generations on pale bark. Switch to dark bark. If both colors remain, which now has the advantage?','សាកពីរជំនាន់លើសំបកឈើពណ៌ស្រាល រួចប្ដូរទៅពណ៌ងងឹត។ បើនៅសល់ទាំងពីរពណ៌ តើពណ៌ណាមានប្រៀបឥឡូវនេះ?'),
 t('Start with six of each color on pale bark. The expected pale share is (6 × 2) ÷ (6 × 2 + 6) = ⅔. Compare the expected eight with your count. Why might they differ?','ចាប់ផ្ដើមពីពណ៌នីមួយៗ ៦ ក្បាលលើសំបកឈើពណ៌ស្រាល។ សមាមាត្រពណ៌ស្រាលរំពឹងទុកគឺ (៦ × ២) ÷ (៦ × ២ + ៦) = ⅔។ ហេតុអ្វីចំនួនដែលអ្នករាប់អាចខុសពី ៨?'),
 t('Reset between trials. Record the first generation in ten runs on pale bark and ten with equal odds. Compare the mean and range of pale counts. What evidence would weaken the camouflage explanation?','ចាប់ផ្ដើមឡើងវិញរាល់លើក។ កត់ចំនួនពណ៌ស្រាលនៅជំនាន់ទីមួយ ១០ លើកលើសំបកឈើពណ៌ស្រាល និង ១០ លើកពេលឱកាសស្មើគ្នា។ ប្រៀបធៀបមធ្យម និងចន្លោះពីតម្លៃតូចបំផុតដល់ធំបំផុត។ តើភស្តុតាងអ្វីធ្វើឱ្យការពន្យល់អំពីការបន្លំខ្លួនចុះខ្សោយ?')]
 const modes=[t('Pale bark','សំបកស្រាល'),t('Dark bark','សំបកងងឹត'),t('Equal odds','ឱកាសស្មើគ្នា')]
 root.innerHTML=style+`<article aria-labelledby="question">
 <header class="intro"><div class="kicker">${heading}</div>
 <h2 id="question">${t('Which moths leave more young?','តើមេអំបៅរាត្រីណាខ្លះបន្សល់កូនច្រើនជាង?')}</h2>
 <p>${t('Some moths die before they reproduce. Others leave young that inherit their wing color. As the mix of inherited traits changes over generations, the population evolves. Chance can shift the mix. Natural selection happens when an inherited trait gives some moths better odds of leaving surviving young.','មេអំបៅរាត្រីខ្លះងាប់មុនពេលបន្តពូជ។ ខ្លះទៀតមានកូនដែលទទួលពណ៌ស្លាបតាមតំណពូជ។ ពេលសមាមាត្រនៃលក្ខណៈតំណពូជប្រែប្រួលពីមួយជំនាន់ទៅមួយជំនាន់ ក្រុមមេអំបៅនេះមានការវិវត្តន៍។ ភាពចៃដន្យអាចប្ដូរសមាមាត្រនេះ។ ជម្រើសធម្មជាតិកើតឡើងនៅពេលលក្ខណៈតំណពូជមួយជួយឱ្យមេអំបៅខ្លះមានឱកាសបន្សល់កូនរស់រានច្រើនជាង។')}</p></header>
 <div class="grid"><figure><div id="tree"></div><figcaption><span id="gen"></span><span><i></i>${t('Pale','ស្រាល')} <output id="pale"></output></span><span><i class="night"></i>${t('Dark','ងងឹត')} <output id="dark"></output></span></figcaption></figure>
 <div class="lab"><h3>${t('Try a generation','សាកល្បងមួយជំនាន់')}</h3>
 <div class="row" id="mode" role="group" aria-label="${t('Conditions','លក្ខខណ្ឌ')}">${modes.map(m=>'<button>'+m+'</button>').join('')}</div>
 <p id="rule"></p>
 <div class="row"><button id="advance">${t('Next generation →','ជំនាន់បន្ទាប់ →')}</button><button id="again">${t('Reset','ចាប់ផ្ដើមឡើងវិញ')}</button></div>
 <div id="result" role="status"></div></div></div>
 <p class="challenge"><strong>${t('Investigate','ស្រាវជ្រាវ')} · </strong>${tasks[level]}</p>
 <details><summary>${t('Chance, natural selection and extinction','ភាពចៃដន្យ ជម្រើសធម្មជាតិ និងការផុតពូជ')}</summary>
 <p><b>${t('Variation.','ភាពខុសគ្នា។')}</b> ${t('Mutations are changes in DNA. They can create new inherited differences. A mutation does not appear because a moth needs to hide. In this model, both colors already exist at the start.','មុយតាស្យុងគឺជាការប្រែប្រួលក្នុង DNA ដែលអាចបង្កើតភាពខុសគ្នាថ្មីតាមតំណពូជ។ មុយតាស្យុងមិនកើតឡើងដោយសារមេអំបៅត្រូវការលាក់ខ្លួនទេ។ ក្នុងគំរូនេះ ពណ៌ទាំងពីរមានស្រាប់តាំងពីដំបូង។')}</p>
 <p><b>${t('Natural selection.','ជម្រើសធម្មជាតិ។')}</b> ${t('Birds may miss moths that blend into the bark. If those moths consistently leave more surviving young on average, their inherited color tends to spread. A single well-hidden moth can still be eaten.','បក្សីអាចមើលរំលងមេអំបៅដែលមានពណ៌ស្រដៀងនឹងសំបកឈើ។ បើជាមធ្យមមេអំបៅទាំងនោះបន្សល់កូនរស់រានបានច្រើនជាងជាប្រចាំ ពណ៌តំណពូជនោះទំនងជាកាន់តែទូទៅ។ ទោះលាក់ខ្លួនបានល្អក៏ដោយ មេអំបៅមួយក្បាលនៅតែអាចត្រូវបក្សីស៊ី។')}</p>
 <p><b>${t('Genetic drift.','ការប្រែប្រួលហ្សែនដោយចៃដន្យ។')}</b> ${t('Even with equal odds, a few parents may leave most of the young by chance. This can change how common a gene variant is, especially in small populations. One generation alone cannot prove selection.','ទោះមានឱកាសស្មើគ្នា កូនភាគច្រើនអាចមកពីមេបាតែប៉ុន្មានក្បាលដោយចៃដន្យ។ នេះអាចប្ដូរប្រេកង់នៃទម្រង់ហ្សែនមួយ ជាពិសេសក្នុងក្រុមតូចៗ។ មួយជំនាន់មិនគ្រប់គ្រាន់ដើម្បីបញ្ជាក់ថាមានជម្រើសធម្មជាតិទេ។')}</p>
 <p><b>${t('Lineages and extinction.','ខ្សែពូជ និងការផុតពូជ។')}</b> ${t('Offspring carry a family line forward. That line can end while other families continue. A species goes extinct when its last member dies. Losing one color here leaves 12 moths alive.','កូនបន្តខ្សែពូជទៅជំនាន់ក្រោយ។ ខ្សែពូជមួយអាចបញ្ចប់ ខណៈខ្សែពូជផ្សេងទៀតនៅបន្ត។ ប្រភេទមួយផុតពូជនៅពេលសមាជិកចុងក្រោយរបស់វាងាប់។ ក្នុងគំរូនេះ ទោះបាត់ពណ៌មួយក៏នៅសល់មេអំបៅ ១២ ក្បាលដែរ។')}</p>
 <div class="sources"><a href="https://www.nhm.ac.uk/discover/what-is-natural-selection.html">${t('Natural History Museum · Natural selection','សារមន្ទីរប្រវត្តិសាស្ត្រធម្មជាតិ · ជម្រើសធម្មជាតិ')}</a><a href="https://www.genome.gov/genetics-glossary/Genetic-Drift">${t('NHGRI · Genetic drift','NHGRI · ការប្រែប្រួលហ្សែនដោយចៃដន្យ')}</a></div></details>
 <details><summary>${t('Quick check · Is living longer enough?','សាកល្បង · តើការរស់បានយូរគ្រប់គ្រាន់ឬទេ?')}</summary>
 <p>${t('Moth A lives for ten days and has no young. Moth B lives for three days and leaves two young that grow up. Which passes genes directly to the next generation?','មេអំបៅ ក រស់បានដប់ថ្ងៃ តែគ្មានកូន។ មេអំបៅ ខ រស់បានបីថ្ងៃ ហើយបន្សល់កូនពីរក្បាលដែលធំដល់ពេញវ័យ។ តើមួយណាផ្ទេរហ្សែនដោយផ្ទាល់ទៅជំនាន់ក្រោយ?')}</p>
 <div class="row answers"><button id="a">${t('Moth A','មេអំបៅ ក')}</button><button id="b">${t('Moth B','មេអំបៅ ខ')}</button></div><p class="answer" role="status" id="answer"></p></details>
 <details><summary>${t('How this model works','របៀបដំណើរការរបស់គំរូ')}</summary>
 <p>${t('Each of 12 young independently inherits the color of one randomly sampled parent. A matching parent has twice the chance of being sampled as a nonmatching parent. Equal odds removes that advantage. The same parent can be picked more than once.','កូននីមួយៗក្នុងចំណោម ១២ ក្បាលទទួលពណ៌ពីមេឬបាមួយដែលជ្រើសដោយចៃដន្យ និងឯករាជ្យពីគ្នា។ មេបាដែលមានពណ៌ដូចសំបកឈើមានឱកាសត្រូវបានជ្រើសពីរដងធៀបនឹងមេបាដែលមានពណ៌ខុស។ ពេលឱកាសស្មើគ្នា គ្មានពណ៌ណាមានប្រៀបទេ។ មេបាមួយអាចត្រូវបានជ្រើសច្រើនដង។')}</p>
 <p>${t('These are invented teaching numbers. Real moths inherit genes from two parents. This model leaves out new mutations and migration and keeps population size fixed, so it cannot simulate species extinction.','តួលេខទាំងនេះជាឧទាហរណ៍សម្រាប់សិក្សា។ មេអំបៅពិតទទួលហ្សែនពីមេនិងបា។ គំរូនេះមិនរាប់បញ្ចូលមុយតាស្យុងថ្មី ឬការផ្លាស់ទីចូលចេញទេ ហើយរក្សាចំនួនមេអំបៅឱ្យថេរ ដូច្នេះវាមិនអាចបង្ហាញការផុតពូជនៃប្រភេទទាំងមូលបានទេ។')}</p></details>
 </article>`
 function update(){
  const {mode,pale,gen,previous}=state
  $('tree').innerHTML=scene(mode,pale,gen)
  $('gen').textContent=t('Generation ','ជំនាន់ទី ')+gen
  $('pale').textContent=pale;$('dark').textContent=N-pale
  Array.from($('mode').children).forEach((el,i)=>el.setAttribute('aria-pressed',i===mode))
  $('rule').textContent=[t('Birds spot dark moths more easily. In this model each pale moth leaves twice as many young on average.','បក្សីងាយឃើញមេអំបៅពណ៌ងងឹត។ ក្នុងគំរូនេះ ជាមធ្យមមេអំបៅពណ៌ស្រាលមួយបន្សល់កូនច្រើនជាងពីរដង។'),t('Birds spot pale moths more easily. In this model each dark moth leaves twice as many young on average.','បក្សីងាយឃើញមេអំបៅពណ៌ស្រាល។ ក្នុងគំរូនេះ ជាមធ្យមមេអំបៅពណ៌ងងឹតមួយបន្សល់កូនច្រើនជាងពីរដង។'),t('Neither color has an advantage. Can the mix still change by chance?','គ្មានពណ៌ណាមានប្រៀបទេ។ តើសមាមាត្រពណ៌នៅតែអាចផ្លាស់ប្ដូរដោយចៃដន្យទេ?')][mode]
  const gone=pale===0||pale===N
  $('advance').disabled=gone
  const delta=gen?t('Pale moths','មេអំបៅពណ៌ស្រាល')+' '+previous+' → '+pale+'. ':''
  $('result').textContent=delta+(gone?t('One color is gone. The species survives with 12 moths. Reset to restore both colors.','បាត់ពណ៌មួយហើយ។ មេអំបៅទាំង ១២ នៅតែជាប្រភេទដូចគ្នា។ ចាប់ផ្ដើមឡើងវិញដើម្បីឱ្យមានពណ៌ទាំងពីរ។'):t('Expected pale young next time, on average','ចំនួនកូនពណ៌ស្រាលរំពឹងទុកជាមធ្យមនៅជំនាន់បន្ទាប់')+' ≈ '+Number((N*probability(pale,mode)).toFixed(1))+' / 12. '+t('Chance can change the result.','ភាពចៃដន្យអាចប្ដូរលទ្ធផល។'))
 }
 Array.from($('mode').children).forEach((el,i)=>el.onclick=()=>{state.mode=i;update()})
 $('advance').onclick=()=>{state.previous=state.pale;state.pale=offspring(state.pale,state.mode);state.gen++;update()}
 $('again').onclick=()=>{state.pale=6;state.gen=0;update()}
 $('a').onclick=()=>$('answer').textContent=t('Try again. A lived longer, but left no young to inherit its genes.','សាកម្ដងទៀត។ ក រស់បានយូរជាង ប៉ុន្តែគ្មានកូនទទួលហ្សែនរបស់វាទេ។')
 $('b').onclick=()=>$('answer').textContent=t('Correct. B passed genes to two offspring. Survival matters for selection when it affects reproductive success.','ត្រឹមត្រូវ។ ខ បានផ្ទេរហ្សែនទៅកូនពីរក្បាល។ ការរស់រានមានសារៈសំខាន់ចំពោះជម្រើសធម្មជាតិ នៅពេលវាប៉ះពាល់ដល់ភាពជោគជ័យក្នុងការបន្តពូជ។')
 update()
}
let panel,signature,state,frame
function sync(){
 frame=0
 const hash=location.hash,legacy=location.pathname==='/biology',full=!legacy&&hash===route
 const host=legacy?document.querySelector('main h1'):document.querySelector('.courses .cxNav')
 if(!host||(!legacy&&!full&&!['#learn/life/general-biology','#learn/life/genetics'].includes(hash))||document.querySelector('.courses .cxPlay')){
  panel?.remove();panel=null;return
 }
 const km=document.documentElement.lang==='km'||/[ក-៿]/.test(document.querySelector(legacy?'main h1':'.courses h1')?.textContent||'')
 const selected=Array.from(document.querySelectorAll('.cxLevels button')).findIndex(b=>b.matches('.active,[aria-pressed=true],[aria-selected=true]'))
 const level=selected>=0&&selected<4?selected:1
 const key=[hash,km,level,legacy].join('|')
 if(!legacy&&panel?.isConnected&&panel.parentElement===host.parentElement&&host.nextElementSibling?.localName==='scc-progression')host.after(panel)
 if(panel?.isConnected&&signature===key&&host.parentElement===panel.parentElement)return
 if(!panel?.isConnected||panel.dataset.route!==hash||panel.parentElement!==host.parentElement){
  panel?.remove();panel=document.createElement('div');panel.id='evolution';panel.dataset.route=hash
  panel.attachShadow({mode:'open'});state={pale:6,gen:0,mode:0}
  if(legacy)panel.style.cssText='width:96%;max-width:1040px;margin:16px auto'
  host.after(panel)
 }
 signature=key;panel.lang=km?'km':'en'
 lesson(panel.shadowRoot,km,level,full,state)
}
function queue(){if(!frame)frame=requestAnimationFrame(sync)}
const app=document.getElementById('root')
if(app){
 new MutationObserver(queue).observe(app,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed','aria-selected','lang']})
 addEventListener('hashchange',queue);addEventListener('pageshow',queue);queue()
}
})()
