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
 function sync(){
  for(const track of Array.from(video.textTracks))track.mode=track.language===select.value?'showing':'disabled'
 }
 select.addEventListener('change',sync)
 video.textTracks.addEventListener('change',()=>{select.value=Array.from(video.textTracks).find(track=>track.mode==='showing')?.language||'off'})
 sync()
 window.addEventListener("load",()=>{select.value=km?"km":"en";sync()},{once:true})
 const reading=$("#reading")
 function readCue(){
  const track=Array.from(video.textTracks).find(t=>t.mode==="showing")
  reading.textContent=track?.activeCues?.[0]?.text||""
  reading.hidden=!reading.textContent
 }
 for(const track of Array.from(video.textTracks))track.addEventListener("cuechange",readCue)
 video.textTracks.addEventListener("change",readCue)
 const inputs=Array.from(document.querySelectorAll('#try input')),presets=Array.from(document.querySelectorAll('#presets button'))
 const scenes=[[60000,0,10000],[30000,0,7500],[30000,15000,7500],[60000,0,7500]]
 const fmt=n=>n.toLocaleString('en-US')
 function update(){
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
