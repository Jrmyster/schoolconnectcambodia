const html=document.documentElement,q=(sel,node=document)=>node?.querySelector(sel)
const style=document.createElement('style');style.id='sdLook';style.textContent=css;document.head.append(style)
const isPreview=location.pathname.includes('preview')||location.pathname.includes('pilot')
const mem=new Map(),prefix=isPreview?'scc.preview.':'scc.'
let temporary=false
function read(key,fallback){
 if(mem.has(key))return mem.get(key)
 try{return JSON.parse(localStorage.getItem(prefix+key))??fallback}catch{return fallback}
}
function write(key,v){
 try{localStorage.setItem(prefix+key,JSON.stringify(v));return true}
 catch{temporary=true;mem.set(key,v);return false}
}
const array=k=>{const a=read(k,[]);return Array.isArray(a)?a:[]}
const archive=()=>new Set(array('day.cards.1').filter(i=>Number.isInteger(i)&&days[i]))
const kind=p=>p.startsWith('@')?4:(specials[p]??subjects.findIndex(([id])=>p==='#learn/'+id||p.startsWith('#learn/'+id+'/')))
const collections=()=>{
 const rows=subjects.map(()=>new Set())
 const add=(area,k)=>rows[area]?.add(k)
 for(let p of array('nav.finished'))if(typeof p==='string')add(kind(p),'lesson'+p)
 for(let k of array('cs.earned'))if(/^\d+\-[0-3]$/.test(k))add(4,'cs'+k)
 for(let n of array('353.done'))add(studio[n-1],'lab'+n)
 if(!isPreview)try{
  for(let k of Object.keys(localStorage)){
   let m=k.match(/^scc\.(path\.v1|353\.progress)\.(\d+)\.([0-3])$/)
   if(m&&localStorage.getItem(k)==='true')add(m[1]==='path.v1'?pathIds[+m[2]]:studio[m[2]-1],k)
  }
 }catch{}
 for(let i of archive())add(kind('#learn/'+days[i][0]),'day'+i)
 return rows.map(a=>a.size)
}
function timeInCambodia(now=Date.now()){
 const d=new Date(now+7*3600000),hr=d.getUTCHours()
 return {day:Math.floor(d/86400000),period:hr<5||hr>=21?0:hr<8?1:hr<12?2:hr<16?3:hr<18?4:5,month:d.getUTCMonth()+1}
}
const times=[['Starlight','ពន្លឺផ្កាយ'],['Sunrise','ថ្ងៃរះ'],['Morning','ពេលព្រឹក'],['Afternoon','ពេលរសៀល'],['Sunset','ថ្ងៃលិច'],['Evening','ពេលល្ងាច']]
function preference(name,defaultValue=false){
 try{return JSON.parse(localStorage.getItem('scc2.'+name))??defaultValue}catch{return defaultValue}
}
let lite=false,hiddenGuide=false
const prefLite=()=>!!navigator.connection?.saveData||preference('lite',/^(slow-2g|2g|3g)$/.test(navigator.connection?.effectiveType))
const roles=['math','physical','life','engineering','computing','medicine','earth','space','language','philosophy','history','society','arts','farm','skills','future']
function themeNumber(route){
 const i=kind(route)
 if(i>=0)return i
 const theme=html.dataset.sdKind
 const direct=roles.indexOf(theme)
 if(direct>=0)return direct
 return ({motion:1,organic:1,chemistry:1,instruments:1,light:1,electric:3,ocean:6,plants:2,stars:7,sound:1,memory:11,climate:6,mechanics:3,graph:0,count:0,writing:8,network:4,film:12,camera:12,ethics:9})[theme]??-1
}
const create=(id,tag='section')=>{const n=document.createElement(tag);n.id=id;return n}
const feature=(k)=>k==='angkor'?'/scc-study/computing-day/angkor.webp':'/scc-study/art/'+k+'.webp'
let km=false,period=0,keyDay,current,cardIndex,place=0,stage='',scoreKey='',queued=false,dirty=true,showBook=false
const t=(a,b)=>km?b:a
const rootUrl=isPreview?'/scc-study/computing-preview':'/'
const timeLabel=()=>t(...times[period])+' · '+t('Cambodia','កម្ពុជា')

const nowDay=()=>keyDay%days.length
const label=(a,i)=>a[km?i+1:i]
function book(slug){
 let region=q('#sdDiscover')
 if(!region)return
 const i=cardIndex,entry=days[i],path='#learn/'+entry[0],area=kind(path),records=archive(),done=records.has(i)
 const choices=[0,1];if((i*3+Math.floor(keyDay/14))%5<2)choices.reverse()
 region.innerHTML='<div class="sdDaily" data-area="'+area+'">'+
 '<div class="sdPhoto" style="--picture:'+(lite?'linear-gradient(120deg,#417282,#3c2675)':'url('+feature(cards[path])+')')+'"><span>'+t('Daily question','សំណួរប្រចាំថ្ងៃ')+' · '+(i+1)+' / '+days.length+'</span></div>'+
 '<div class="sdAsk"><div class="sdLine"><b>'+label(subjects[area],1)+'</b><button type="button" id="sdShelf" aria-expanded="'+showBook+'">'+t('Collection','បណ្ដុំ')+' '+records.size+' / '+days.length+'</button></div>'+
 '<h2>'+label(entry,1)+'</h2><div class="sdAnswers">'+choices.map(k=>'<button type="button" data-answer="'+k+'" aria-pressed="'+(done&&k===0)+'">'+(km&&entry[7+k]||entry[3+k])+'</button>').join('')+'</div>'+
 '<div class="sdResult" role="status">'+(done?'✓ '+label(entry,5):'')+'</div>'+
 '<div class="sdLine"><a href="'+path+'">'+t('Explore the lesson','ស្វែងយល់មេរៀន')+' →</a>'+(i!==nowDay()?'<button id="sdToday">'+t('Today','ថ្ងៃនេះ')+'</button>':'<small>'+t('New at midnight in Cambodia','សំណួរថ្មីនៅពាក់កណ្ដាលអធ្រាត្រនៅកម្ពុជា')+'</small>')+'</div></div>'+
 '<div class="sdBook" '+(showBook?'':'hidden')+'><p>'+t('Revisit discoveries you have solved on this browser.','មើលសំណួរដែលអ្នកបានដោះស្រាយលើកម្មវិធីរុករកនេះ។')+'</p>'+
 [...records].reverse().map(k=>'<button type="button" data-card="'+k+'"><img loading="lazy" src="'+feature(cards['#learn/'+days[k][0]])+'" alt="">'+label(days[k],1)+'</button>').join('')+'</div></div>'
 q('#sdShelf').onclick=e=>{showBook=!showBook;e.currentTarget.setAttribute('aria-expanded',String(showBook));q('.sdBook').hidden=!showBook}
 if(q('#sdToday'))q('#sdToday').onclick=()=>{cardIndex=nowDay();showBook=false;book(true)}
 for(const b of region.querySelectorAll('[data-card]'))b.onclick=()=>{cardIndex=+b.dataset.card;showBook=false;book(true)}
 for(const b of region.querySelectorAll('[data-answer]'))b.onclick=()=>{
  const ok=b.dataset.answer==='0',saved=records.has(i)
  for(const other of region.querySelectorAll('[data-answer]'))other.setAttribute('aria-pressed',String(other===b))
  const result=q('.sdResult')
  result.textContent=(ok?'✓ '+t('Correct! ','ត្រឹមត្រូវ! '):t('Try again. ','សូមសាកល្បងម្ដងទៀត។ '))+label(entry,5)
  if(ok&&!saved){
   records.add(i)
   write('day.cards.1',[...records])
   const feedback=result.textContent+' '+(temporary?t('For this visit only.','សម្រាប់តែលើកនេះ។'):t('Saved to your collection.','បានរក្សាទុកក្នុងបណ្ដុំរបស់អ្នក។'))
   book(true);q('.sdResult').textContent=feedback
   dirty=true;schedule();celebrate(area)
  }
 }
 if(slug)q('.sdAnswers button[aria-pressed=true],.sdAnswers button')?.focus({preventScroll:true})
}
function city(el,scores,full){
 const count=scores.filter(x=>x>0).length,total=scores.reduce((a,b)=>a+b,0)
 el.className='sdCity'+(full?' sdFull':'')
 const cityName=t('My Future Cambodia','កម្ពុជាអនាគតរបស់ខ្ញុំ')
 const intro='<div class="sdLine"><b>'+timeLabel()+'</b><strong>'+count+' / 16</strong></div><h2>'+cityName+'</h2>'
 const note=t('Solve a daily question or lab, or mark a lesson complete to build here.','ឆ្លើយសំណួរប្រចាំថ្ងៃ ដោះស្រាយលំហាត់ ឬសម្គាល់ថាមេរៀនបានបញ្ចប់ ដើម្បីសាងសង់នៅទីនេះ។')
 const local=temporary?t('Progress lasts for this visit only.','រក្សាទុកសម្រាប់តែលើកនេះ។'):t('Progress stays in this browser.','លទ្ធផលរក្សាទុកក្នុងកម្មវិធីរុករកនេះ។')
 if(!full){
  el.innerHTML='<a href="#progress" aria-label="'+cityName+'"><div>'+intro+'</div>'+landscape(scores,period)+'<div><p>'+note+'</p><strong>'+t('Visit my city','មើលទីក្រុងខ្ញុំ')+' →</strong></div></a>'
  return
 }
 const i=place,n=scores[i],goal=n<1?1:n<3?3:6
 if(!q('#fcHub',el)||el.dataset.lang!==String(km)||el.dataset.lite!==String(lite)||el.dataset.total!==String(count))mountFuture(el,scores,cityName,local)
 q('#fcCity',el).innerHTML='<div class="fcMapHead"><div>'+intro.replace(cityName,t('My city map','ផែនទីទីក្រុងខ្ញុំ'))+'</div><p>'+note+'</p></div><div class="sdTown">'+landscape(scores,period,i)+
 '<div class="sdPlans"><label for="sdPlot">'+t('Choose a project','ជ្រើសគម្រោង')+'</label><select id="sdPlot">'+subjects.map((s,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+(scores[j]?'✓ ':'')+label(parcels[j],0)+'</option>').join('')+'</select>'+
 '<div role="status"><h3>'+label(subjects[i],1)+'</h3><p>'+t('Achievements','សមិទ្ធផល')+' · '+n+'</p><progress value="'+Math.min(n,6)+'" max="6" aria-label="'+label(parcels[i],0)+'"></progress>'+
 '<div class="sdSteps">'+[t('1 · Build','១ · សាងសង់'),t('3 · Plant','៣ · ដាំដើមឈើ'),t('6 · Light','៦ · បំភ្លឺ')].map((s,j)=>'<span class="'+(n>=[1,3,6][j]?'lit':'')+'">'+(n>=[1,3,6][j]?'✓ ':'')+s+'</span>').join('')+'</div>'+
 '<p>'+t('City total','សរុបក្នុងទីក្រុង')+' · '+total+' · '+(n>=6?t('Project complete','គម្រោងបានបញ្ចប់'):t('Next upgrade in ','នៅសល់ ')+(goal-n))+'</p></div>'+
 '<a href="#learn/'+subjects[i][0]+'/'+parcels[i][2]+'">'+t('Start a lesson','ចាប់ផ្ដើមមេរៀន')+' →</a> <a href="#learn/'+subjects[i][0]+'">'+t('All topics','គ្រប់ប្រធានបទ')+' →</a></div></div>'
 q('#sdPlot').onchange=e=>{place=+e.target.value;write('day.plot',place);city(el,scores,true);q('#sdPlot').focus({preventScroll:true})}
}
function celebrate(i){
 if(!Number.isInteger(i)||i<0||i>15)return
 write('day.plot',i);place=i
 const parent=q('dialog[open]')||document.body
 q('#sdAward')?.remove()
 const reward=create('sdAward','div');reward.setAttribute('role','status')
 reward.innerHTML=companion(i)+'<span>'+t('Great work!','ធ្វើបានល្អ!')+' <b>'+label(parcels[i],0)+'</b></span>'
 parent.append(reward)
 setTimeout(()=>reward.remove(),2600)
}
addEventListener('scc-achievement',e=>{
 const [kind,id]=e.detail
 const area=kind==='studio'?studio[id-1]:kind==='path'?pathIds[id]:id
 dirty=true;schedule();celebrate(area)
})

function backdrop(month){
 const hero=q('main .hero')
 if(!hero||current!=='#home')return
 const stamp=[period,month,km].join('/')
 let sky=q('#sdSkyVeil')
 if(!sky){sky=create('sdSkyVeil','div');sky.setAttribute('aria-hidden','true');q('.scene',hero)?.append(sky)}
 if(sky.dataset.stamp===stamp)return
 sky.dataset.stamp=stamp
 const evening=period===0||period===5,wet=month>=5&&month<=10
 const ornaments=month===4?'✿':month===11?'◈':month===12||month===1?'❧':wet?'╱':'•'
 sky.innerHTML=repeat(evening?24:9,i=>'<i style="left:'+(i*43%92+4)+'%;top:'+(i*37%83+2)+'%;animation-delay:-'+(i%9)+'s">'+(evening?(i%5?'•':'✦'):ornaments)+'</i>')
}
function sync(){
 queued=false
 if(!document.body)return
 const {period:p,month,day}=timeInCambodia()
 const route=location.pathname.startsWith('/scc-study/computing')&&!location.pathname.includes('preview')?'@'+location.hash.slice(1):location.pathname!=='/'&&!location.pathname.startsWith('/scc-study')?location.pathname:location.hash||'#home'
 const language=html.lang==='km'||q('main .language')?.textContent.trim().startsWith('ខ្មែរ')
 const saves=prefLite(),still=preference('still'),hidden=preference('hideRasmey')
 const idx=themeNumber(route)
 const key=[route,language,p,day,saves,still,hidden,idx].join('/')
 if(stage!==key){
  if(current!==route||keyDay!==day){cardIndex=day%days.length;showBook=false;place=Number(read('day.plot',0));if(!Number.isInteger(place)||!parcels[place])place=0}
  stage=key;km=!!language;current=route;period=p;keyDay=day;dirty=true
  html.dataset.sdPeriod=String(period)
  html.dataset.sdSeason=month===4?'flowers':month===11?'lantern':month>=5&&month<=10?'rain':'rice'
  lite=saves;hiddenGuide=hidden
  html.toggleAttribute('data-sd-quiet',!!still);html.toggleAttribute('data-sd-lite',!!lite)
  html.toggleAttribute('data-sd-hide',!!hidden)
  const theme=idx>=0?idx:0
  html.dataset.sdArea=String(idx)
  const pic=cards[route]||cards['#learn/'+subjects[theme][0]]
  html.style.setProperty('--sd-image',idx<0||lite?'none':'url("'+feature(pic)+'")')
  html.toggleAttribute('data-sd-angkor',pic==='angkor')
  html.style.setProperty('--sd-time',lite?'none':'url("'+feature('small'+[7,13,9,5,2,6][period])+'")')
 }
 const home=route==='#home',progress=route==='#progress',area=kind(route)
 const dock=q('#sdDock')
 if(dock&&!home)dock.remove()
 if(!progress)q('#sdCommunity')?.remove()
 if(home||progress){
  const target=home?q('.hero'):q('#scResume')||q('#scBar')
  if(target){
   if(home){
    backdrop(month)
    if(!dock){
     const group=create('sdDock','div')
     group.append(create('sdDiscover'),create('sdPreview'));target.after(group);dirty=true
    }
    if(q('#sdDiscover').dataset.key!==key){
     q('#sdDiscover').dataset.key=key;book(false)
    }
   }else if(!q('#sdCommunity')){target.after(create('sdCommunity'));dirty=true}
   if(dirty){
    const el=q(home?'#sdPreview':'#sdCommunity')
    city(el,collections(),progress);dirty=false
   }
  }
 }
 const lesson=q('main .courses h1, main #kPage h1')
 let buddy=q('#sdGuide')
 if(!lesson||area<0||hiddenGuide){buddy?.remove();return}
 if(buddy&&buddy.dataset.key===key&&buddy.previousElementSibling===lesson)return
 buddy?.remove()
 buddy=create('sdGuide','details');buddy.dataset.key=key
 buddy.innerHTML='<summary>'+companion(area)+'<span>'+t('Khmey’s tip','គន្លឹះរបស់ Khmey')+'</span></summary><div>'+t(...tips[area])+' <a href="#progress">'+t('My city','ទីក្រុងខ្ញុំ')+' →</a></div>'
 q('summary',buddy).setAttribute('aria-label',t('Khmey’s tip','គន្លឹះរបស់ Khmey'));lesson.after(buddy)
 q('a',buddy).onclick=()=>write('day.plot',area)
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(sync)}}
function init(){
 new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true})
 new MutationObserver(schedule).observe(html,{attributes:true,attributeFilter:['lang','data-sd-kind','class']})
 document.addEventListener('change',schedule);document.addEventListener('click',schedule)
 for(const name of ['pageshow','popstate','hashchange','visibilitychange','storage'])addEventListener(name,()=>{
  if(name==='storage'&&q('#sdDiscover'))q('#sdDiscover').dataset.key=''
  dirty=true;schedule()
 })
 setInterval(()=>{if(!document.hidden)schedule()},30000)
 sync()
}
if(document.body)init();else addEventListener('DOMContentLoaded',init,{once:true})
