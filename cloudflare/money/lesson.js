(()=>{
 const $=s=>document.querySelector(s)
 const km=document.documentElement.lang==='km',t=(e,k)=>km?k:e
 const video=$('video'),select=$('#cc')
 const control=$('#ambience'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const preference='scc.automation.sky'
 let still=reduce.matches
 try{still=still||localStorage.getItem(preference)==='still'}catch{}
 function atmosphere(){
  const paused=still||document.hidden||!video.paused
  document.documentElement.dataset.sky=paused?'still':'moving'
  control.toggleAttribute('data-still',still)
  const label=still?t('Play background','ចាក់ចលនាផ្ទៃក្រោយ'):t('Pause background','ផ្អាកចលនាផ្ទៃក្រោយ')
  control.title=label
  control.setAttribute('aria-label',label)
  control.querySelector('span').textContent=label
 }
 control.onclick=()=>{
  still=!still
  try{localStorage.setItem(preference,still?'still':'moving')}catch{}
  atmosphere()
 }
 reduce.addEventListener?.('change',e=>{if(e.matches){still=true;atmosphere()}})
 document.addEventListener('visibilitychange',atmosphere)
 for(const event of ['play','pause','ended','error'])video.addEventListener(event,atmosphere)
 atmosphere()
 control.hidden=false
 const cuts=Array.from(document.querySelectorAll('button[data-chapter]'))
 function showChapter(){
  const time=video.currentTime
  cuts.forEach((btn,i)=>{
   const current=time>=+btn.dataset.chapter&&(!cuts[i+1]||time<+cuts[i+1].dataset.chapter)
   if(current)btn.setAttribute('aria-current','step')
   else btn.removeAttribute('aria-current')
  })
 }
 cuts.forEach(btn=>btn.onclick=()=>{
  video.currentTime=+btn.dataset.chapter
  video.play().catch(()=>video.focus({preventScroll:true}))
  video.scrollIntoView({block:'center',behavior:'instant'})
 })
 video.addEventListener('timeupdate',showChapter)
 showChapter()
 function capLink(){
  const lang=select.value==='off'?(km?'km':'en'):select.value
  const link=$('#capFile')
  link.href=video.querySelector('track[srclang="'+lang+'"]').src
  link.download='Automation-and-Deflation.'+lang+'.vtt'
 }
 function sync(){
  capLink()
  for(const track of Array.from(video.textTracks))track.mode=track.language===select.value?'showing':'disabled'
 }
 let userSelected=false
 select.addEventListener('change',()=>{userSelected=true;sync()})
 video.textTracks.addEventListener('change',()=>{select.value=Array.from(video.textTracks).find(track=>track.mode==='showing')?.language||'off';capLink()})
 sync()

 window.addEventListener('load',()=>{if(!userSelected){select.value=km?'km':'en';sync()}},{once:true})
 const reading=$("#reading"),capArea=$("#capArea"),space=$("#capSpace")
 const narrow=matchMedia('(max-width:620px)')
 let reserved
 narrow.addEventListener?.('change',readCue)
 for(const event of ['play','playing','ended','error','seeked'])video.addEventListener(event,readCue)
 for(const el of video.querySelectorAll('track'))el.addEventListener('load',readCue)
 function readCue(){
  const track=Array.from(video.textTracks).find(t=>t.mode==="showing")
  reading.textContent=track?.activeCues?.[0]?.text||""
  const show=narrow.matches&&track?.cues?.length&&!video.error&&!video.ended&&(!video.paused||video.currentTime>0)
  capArea.hidden=!show
  video.parentElement.classList.toggle('showBelow',Boolean(show))
  if(show&&reserved!==track){
   // Reserve exactly the height of the longest caption even during silent gaps.
   capArea.lang=track.language
   space.replaceChildren(...Array.from(track.cues,cue=>{
    const line=document.createElement('span')
    line.textContent=cue.text
    return line
   }))
   reserved=track
  }
 }
 for(const track of Array.from(video.textTracks))track.addEventListener("cuechange",readCue)
 video.textTracks.addEventListener("change",readCue)
 const inputs=Array.from(document.querySelectorAll('#try input')),presets=Array.from(document.querySelectorAll('#presets button'))
 const scenes=[[60000,0,10000],[30000,0,7500],[30000,15000,7500],[60000,0,7500]]
 const fmt=n=>n.toLocaleString('en-US')
 const amounts=Array.from(document.querySelectorAll('#gapChoices button'))
 const policies=Array.from(document.querySelectorAll('#policies button'))
 const plans=[
  [200000,0,100000,t('One basket and the loan together cost 250,000 riel.','ទំនិញមួយកញ្ចប់ និងប្រាក់សងកម្ចីសរុប ២៥០ ០០០ រៀល។')],
  [200000,50000,100000,t('Residents receive 50,000 riel each from shared machine profits. What happens in a bad year?', 'អ្នកស្រុកម្នាក់ៗទទួលបាន ៥០ ០០០ រៀលពីប្រាក់ចំណេញរួមរបស់ម៉ាស៊ីន។ បើឆ្នាំណាមួយខាតវិញ តើធ្វើដូចម្តេច?')],
  [400000,0,100000,t('The employer keeps weekly pay unchanged for fewer hours. Can productivity gains cover that promise?', 'និយោជករក្សាប្រាក់ឈ្នួលប្រចាំសប្ដាហ៍ ទោះម៉ោងធ្វើការតិចជាងមុន។ តើផលិតភាពកើនឡើងគ្រប់គ្រាន់ឬទេ?')],
  [200000,0,50000,t('The lender accepts smaller payments over more weeks. The balance remains due and total interest may rise.', 'អ្នកឱ្យខ្ចីយល់ព្រមឱ្យបង់តិចក្នុងរយៈពេលវែងជាងមុន។ បំណុលនៅសល់ត្រូវសង ហើយការប្រាក់សរុបអាចកើនឡើង។')]
 ]
 function comparePolicy(i,show=true){
  policies.forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
  const [wage,share,debt,note]=plans[i],left=wage+share-debt-150000
  const status=left===0?t('Both bills covered exactly','គ្រប់ចំណាយទាំងពីរល្មម'):fmt(Math.abs(left))+t(left>0?' riel left':' riel short',left>0?' រៀលនៅសល់':' រៀលខ្វះ')
  const eq=fmt(wage)+(share?' + '+fmt(share):'')+' − '+fmt(debt)+' − 150,000'
  $('#outcome').innerHTML=show?'<span>'+eq+'</span><strong>'+status+'</strong><p>'+note+'</p>':'<p>'+t('Choose a response to see how it changes the family’s budget. Compare who bears the cost.', 'ជ្រើសវិធីមួយដើម្បីមើលការផ្លាស់ប្ដូរថវិកាគ្រួសារ។ តើនរណាជាអ្នកទទួលបន្ទុក?')+'</p>'
 }
 comparePolicy(0,false)
 policies.forEach((btn,i)=>btn.onclick=()=>comparePolicy(i))
 amounts.forEach(btn=>btn.onclick=()=>{
  const amount=Number(btn.dataset.gap)
  amounts.forEach(b=>b.setAttribute('aria-pressed',b===btn))
  $('#gapResult').textContent=amount===50000?t('Exactly. 150,000 + 100,000 − 200,000 = 50,000 riel. Which response could cover that gap next week too?', 'ត្រឹមត្រូវ។ ១៥០ ០០០ + ១០០ ០០០ − ២០០ ០០០ = ៥០ ០០០ រៀល។ តើវិធីណាអាចបំពេញចំនួនខ្វះនេះនៅសប្ដាហ៍ក្រោយទៀត?'):amount<50000?t('Still 25,000 riel short. Add both bills first.', 'នៅខ្វះ ២៥ ០០០ រៀល។ បូកចំណាយទាំងពីរជាមុនសិន។'):t('That leaves 50,000 riel to spare. Try a smaller amount.', 'បែបនេះនៅសល់ ៥០ ០០០ រៀល។ សាកចំនួនតិចជាងនេះ។')
  if(amount===50000)comparePolicy(0)
 })
 const guesses=Array.from(document.querySelectorAll('#priceTask button'))
 const note=$('#priceFeedback')
 guesses.forEach(btn=>btn.onclick=()=>{
  const price=Number(btn.dataset.price)
  inputs.forEach((el,i)=>el.value=[30000,0,price][i])
  update()
  btn.setAttribute('aria-pressed','true')
  note.textContent=price===5000?t('Exactly. 30,000 ÷ 6 = 5,000 riel. Even one more riel per shirt would put six out of reach.','ត្រឹមត្រូវ។ ៣០ ០០០ ÷ ៦ = ៥ ០០០ រៀល។ បើអាវមួយថ្លៃជាងនេះតែមួយរៀល នាងមិនអាចទិញបាន ៦ ទេ។'):
   price<5000?t('Six cost 27,000 riel. She has 3,000 left. How much more could she pay for each shirt?', 'អាវ ៦ ថ្លៃ ២៧ ០០០ រៀល។ នាងនៅសល់ ៣ ០០០ រៀល។ តើនាងអាចបង់បន្ថែមប៉ុន្មានសម្រាប់អាវមួយ?'):
   t('Six would cost 36,000 riel. She can afford only five. Try a lower price.', 'អាវ ៦ ថ្លៃ ៣៦ ០០០ រៀល។ នាងទិញបានតែ ៥ ទេ។ សាកតម្លៃទាបជាងនេះ។')
 })
 function update(){
  guesses.forEach(b=>b.setAttribute('aria-pressed','false'))
  note.textContent=''
  const vals=inputs.map(el=>el.valueAsNumber)
  presets.forEach((b,i)=>b.setAttribute('aria-pressed',scenes[i].every((v,j)=>v===vals[j])))
  const answer=$('#answer'),shirts=$('#shirts'),math=$('#math'),compare=$('#compare')
  if(inputs.some(el=>!el.validity.valid)){
   answer.textContent=t('Use whole riel amounts. Pay and extra income can be zero. Enter a price of at least 1 riel. Maximum per field is 999,999,999.','សូមបញ្ចូលចំនួនរៀលគត់។ ប្រាក់ឈ្នួល និងចំណូលបន្ថែមអាចស្មើសូន្យ។ តម្លៃអាវយ៉ាងតិច ១ រៀល។ អតិបរមាក្នុងមួយប្រអប់គឺ ៩៩៩ ៩៩៩ ៩៩៩។')
   shirts.textContent=math.textContent=compare.textContent='';return
  }
  const [pay,extra,price]=vals,total=pay+extra,n=Math.floor(total/price),left=total%price
  answer.textContent=t(fmt(n)+(n===1?' shirt':' shirts'),'អាវ '+fmt(n))
  shirts.innerHTML=Array.from({length:Math.min(16,Math.max(8,n))},(_,i)=>'<svg viewBox="0 0 88 88" class="'+(i<n?'':'dim')+'"><path fill="'+(i<6?'#81eac8':'#ffda80')+'" d="M30 8Q44 24 58 8L79 19L87 37L70 45L65 35V78H23V35L18 45L1 37L9 19Z"/><path d="M34 10Q44 29 54 10M47 31h12v10l-6 3-6-3Z" fill="none" stroke="#22504a" stroke-width="3"/></svg>').join('')+(n>16?'<span>+ '+fmt(n-16)+'</span>':'')
  math.textContent=fmt(total)+' ÷ '+fmt(price)+' · '+t(fmt(left)+' riel left','នៅសល់ '+fmt(left)+' រៀល')
  const gap=6*price-total
  compare.textContent=gap===0?t('Exactly enough to buy the original six shirts.','ល្មមទិញអាវបាន ៦ ដូចដើម។'):gap>0?t('You need '+fmt(gap)+' more riel to buy six shirts.','ត្រូវការប្រាក់បន្ថែម '+fmt(gap)+' រៀល ដើម្បីទិញអាវ ៦។'):t('After buying six shirts you still have '+fmt(-gap)+' riel.','ក្រោយទិញអាវ ៦ នៅសល់ '+fmt(-gap)+' រៀល។')
 }
 $("#zero").onclick=()=>{inputs.forEach((el,j)=>el.value=[0,0,100][j]);update()}
 inputs.forEach(el=>el.addEventListener('input',update))
 presets.forEach((btn,i)=>btn.onclick=()=>{inputs.forEach((el,j)=>el.value=scenes[i][j]);update()})
 update()
 const quiz=Array.from(document.querySelectorAll('#quiz button'))
 quiz.forEach((b,i)=>b.onclick=()=>{
  quiz.forEach(el=>el.setAttribute('aria-pressed',el===b))
  $('#feedback').textContent=[
   t('That buys five. Try adding the price of one more shirt.','ទិញបាន ៥។ សាកបន្ថែមតម្លៃអាវមួយទៀត។'),
   t('Exactly. Six cost 45,000 riel. Subtract 30,000 in pay to find the 15,000 riel gap.','ត្រឹមត្រូវ។ អាវ ៦ តម្លៃ ៤៥ ០០០ រៀល។ ដកប្រាក់ឈ្នួល ៣០ ០០០ រៀល នៅខ្វះ ១៥ ០០០ រៀល។'),
   t('That buys eight. You only need to cover two more shirts.','ទិញបាន ៨។ អ្នកត្រូវការប្រាក់បន្ថែមសម្រាប់អាវតែ ២ ប៉ុណ្ណោះ។')
  ][i]
 })
})()
