// Home only. The aside remains a separate scrollable navigation region.
const syncVoices=(()=>{
 if(isCS)return ()=>{}
 const rows=/*VOICES*/
 const categories=['Physics & astronomy','Chemistry & materials','Biology & medicine','Computing, maths & engineering','Earth & environment','Society & social theory','Linguistics','Philosophy','Systems & design']
 const category=i=>[15,25,40,55,60,85,110,140,rows.length].findIndex(n=>i<n)
 const notes={0:'On the gold foil experiment',10:'Letter to Einstein',21:'With A. E. Mirsky',28:'Essay title',29:'On blood groups',45:'Message at the London Olympics',52:'Reported remark',66:'On the purpose of a social settlement',68:'On self-fulfilling prophecy',86:'Example sentence',139:'On narrative imagination'}
 const deck=rows.map((_,i)=>i)
 for(let i=deck.length-1;i>0;--i){
  const j=Math.floor(Math.random()*(i+1))
  ;[deck[i],deck[j]]=[deck[j],deck[i]]
 }
 let pos=0,card,dialog,clock,lang,paused=false,resize
 const date=s=>s.length===4?t('Born ','កើតឆ្នាំ ')+s:s
 const info=i=>{
  const [person,field,years,quote,,,translation,khField]=rows[i]
  const useKh=km&&translation
  return '<blockquote lang="'+(useKh?'km':'en')+'">“'+esc(useKh?translation:quote)+'”</blockquote><strong>'+esc(person)+'</strong><small>'+esc(useKh?khField:field)+' · '+date(years)+'</small>'
 }
 const link=(href,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(href)+'">'+label+' ↗</a>'
 const glyph=(d)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
 const button=(action,label,icon)=>'<button type="button" data-voice="'+action+'" aria-label="'+label+'" title="'+label+'">'+icon+'</button>'
 const toggle=()=>button('toggle',paused?t('Play quotes','បន្ត'):t('Pause quotes','ផ្អាក'),glyph(paused?'M7 4L20 12L7 20Z':'M8 5V19M16 5V19'))
 function schedule(){
  clearTimeout(clock)
  if(!card||card.classList.contains("vFold")||paused||document.hidden||dialog.open)return
  clock=setTimeout(()=>{pos=(pos+1)%deck.length;paint()},8000)
 }
 function paint(){
  const i=deck[pos]
  card.querySelector('.vText').innerHTML=info(i)
  fit()
  schedule()
 }
 function fit(){
  const body=card.querySelector('.vText')
  card.classList.remove('vSmall','vTiny')
  if(body.scrollHeight>body.clientHeight+1)card.classList.add('vSmall')
  if(body.scrollHeight>body.clientHeight+1)card.classList.add('vTiny')
  body.scrollTop=0
 }
 function browse(){
  const input=dialog.querySelector('input'),select=dialog.querySelector('select')
  const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  const needle=fold(input.value.trim())
  const found=rows.map((_,i)=>i).filter(i=>(!select.value||category(i)===+select.value)&&fold([...rows[i].slice(0,4),...rows[i].slice(6)].join(' ')).includes(needle))
  dialog.querySelector('output').textContent=found.length+' / '+rows.length
  const results=dialog.querySelector('.vResults')
  results.innerHTML=found.map(i=>'<article>'+info(i)+(km&&rows[i][6]?'<blockquote lang="en">“'+esc(rows[i][3])+'”</blockquote>':'')+((notes[i]||rows[i][8])?'<p>'+esc(notes[i]||rows[i][8])+'</p>':'')+'<div>'+link(rows[i][4],t('Quote source','ប្រភពសម្រង់'))+link(rows[i][5],t('Biography','ជីវប្រវត្តិ'))+'</div></article>').join('')||'<p>'+t('No matches. Try another name.','រកមិនឃើញ។ សូមសាកឈ្មោះផ្សេង។')+'</p>'
  results.scrollTop=0
 }
 function openList(){
  dialog.querySelector('input').value=''
  dialog.querySelector('select').value=''
  browse()
  dialog.showModal()
  schedule()
  const entry=dialog.querySelectorAll('article')[deck[pos]]
  const results=dialog.querySelector('.vResults')
  results.scrollTop=entry.getBoundingClientRect().top-results.getBoundingClientRect().top
  entry.classList.add('vSelected')
 }
 function unmount(){
  if(!card)return
  clearTimeout(clock)
  resize.disconnect()
  if(dialog.open)dialog.close()
  dialog.remove()
  card.remove()
  card=null
  root.classList.remove('withVoices')
  root.style.removeProperty('--vHeight')
 }
 document.addEventListener('visibilitychange',schedule)
 return (main,id)=>{
  if(id!=='#home'||!main.querySelector('.hero'))return unmount()
  if(card?.isConnected&&lang===km)return
  unmount()
  lang=km
  const title=t('Voices','សម្រង់សម្ដី')
  card=make('section','sccVoices')
  card.setAttribute('aria-label',t('Quotes from scientists and thinkers','សម្រង់សម្ដីអ្នកវិទ្យាសាស្ត្រ និងអ្នកគិត'))
  card.innerHTML='<button class="vHead" type="button" data-voice="fold" aria-expanded="true"><b aria-hidden="true">“</b>'+title+glyph('M5 9L12 16L19 9')+'</button><div class="vText" aria-live="off"></div><div class="vControls">'+button('list',t('Browse all quotes','មើលសម្រង់ទាំងអស់'),t('All ','')+rows.length)+button('prev',t('Previous quote','មុន'),glyph('M15 5L8 12L15 19'))+toggle()+button('next',t('Next quote','បន្ទាប់'),glyph('M9 5L16 12L9 19'))+'</div>'
  dialog=make('dialog','vDialog')
  dialog.setAttribute('aria-labelledby','vHeading')
  dialog.innerHTML='<div class="vTop"><h2 id="vHeading">'+title+'</h2>'+button('close',t('Close','បិទ'),'×')+'</div><p>'+t('English quotations, translations and reported remarks. Ellipses mark excerpts.','សម្រង់ខ្លះមានការបកប្រែជាភាសាខ្មែរ។ សញ្ញា … សម្គាល់ការដកស្រង់។')+'</p><div class="vSearch"><input type="search" placeholder="'+t('Find a name or quote','ស្វែងរកឈ្មោះ ឬសម្រង់')+'" aria-label="'+t('Search quotes','ស្វែងរកសម្រង់')+'"><select aria-label="'+t('Field of study','មុខវិជ្ជា')+'"><option value="">'+t('All fields','គ្រប់មុខវិជ្ជា')+'</option>'+categories.map((v,i)=>'<option value="'+i+'">'+esc(i===8?t(v,'ប្រព័ន្ធ និងការរចនា'):v)+'</option>').join('')+'</select><output></output></div><div class="vResults" tabindex="0"></div>'
  dialog.querySelector('button').onclick=()=>dialog.close()
  dialog.onclose=schedule
  dialog.oninput=browse
  card.onclick=e=>{
   const b=e.target.closest('button')
   if(!b)return
   const action=b.dataset.voice
   if(action==='list')return openList()
   if(action==='fold'){
    b.setAttribute('aria-expanded',String(!card.classList.toggle('vFold')))
    schedule()
    return
   }
   if(action==='toggle'){
    paused=!paused
    b.outerHTML=toggle()
    card.querySelector('[data-voice=toggle]').focus({preventScroll:true})
    schedule()
   }else{
    pos=(pos+deck.length+(action==='next'?1:-1))%deck.length
    paint()
   }
  }
  document.body.append(dialog)
  const footer=main.querySelector('nav.help17')
  if(footer)footer.before(card)
  else main.append(card)
  resize=new ResizeObserver(()=>{if(card){root.style.setProperty('--vHeight',card.offsetHeight+'px');fit()}})
  resize.observe(card)
  root.classList.add('withVoices')
  paint()
 }
})()
