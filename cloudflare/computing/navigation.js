// SCC navigation. Independent of the learning app so old routes, tools and records remain intact.
(()=>{
'use strict'
const biologyOn=document.currentScript.hasAttribute('data-biology')
const trial=document.currentScript.hasAttribute('data-trial')
const db=/*INDEX*/,courseData=/*CURRICULUM*/,cs=/*CS*/,css=/*CSS*/
const $=(s,p=document)=>p?.querySelector(s), all=(s,p=document)=>[...(p?.querySelectorAll(s)||[])]
const isCS=!!$('#world')&&!!$('#tierPicker')
const root=isCS?document.body:$('#root')
if(!root||$('#scStyle'))return
const style=document.createElement('style');style.id='scStyle';style.textContent=css;document.head.append(style)
const home=trial?'/scc-study/computing-preview':'/'
const comp='/scc-study/computing'+(trial?'-pilot':'')
const storageName=k=>'scc.'+(trial&&k.startsWith('nav.')?'preview.':'')+k
const get=(k,v=null)=>{try{return JSON.parse(localStorage.getItem(storageName(k)))??v}catch{return v}}
const save=(k,v)=>{try{localStorage.setItem(storageName(k),JSON.stringify(v))}catch{}}
const esc=v=>String(v??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';')
const make=(tag,cls)=>{const e=document.createElement(tag);e.className=cls;return e}
let km=false
const t=(a,b)=>km?b:a, name=r=>r?.[km?2:1]||r?.[1]||''
const labList=[
 ...(biologyOn?[['#learn/life/molecular-biology','DNA helix · RNA and proteins','ខ្សែទ្វេ DNA · RNA និងប្រូតេអ៊ីន','DNA RNA mRNA chromosomes genetic code ribosome protein transcription translation nucleotides molecular biology ក្រូម៉ូសូម ប្រូតេអ៊ីន']]:[]),
 ['@pc','Inside a computer','ក្នុងកុំព្យូទ័រ','computer lab pc cpu processor hardware gpu graphics card ram memory hdd disk hard drive power supply psu រឹង អង្គចងចាំ'],
 ['@mos','Transistor simulator','ពិសោធន៍ត្រង់ស៊ីស្ទ័រ','transistor semiconductor mosfet nmos switch gate electronics voltage ត្រង់ស៊ីស្ទ័រ ត្រង់ស៊ីស្ត័រ'],
 ['#titration','Acid–base titration','ទីត្រាស្យុងអាស៊ីតបាស','chemistry burette concentration neutralization គីមី អាស៊ីត'],
 ['#learn/math/trigonometry','Unit circle','រង្វង់ឯកតា','trigonometry angle tangent sine cosine ត្រីកោណមាត្រ']
]
const other=[
 ['/scc-study/computing-automation','Automation, wages and the future of money','ស្វ័យប្រវត្តិកម្ម ប្រាក់ឈ្នួល និងអនាគតនៃប្រាក់','advanced civilization video cheap labor jobs money collapse post scarcity economics robots'], 
 ['@courses','Computing course library','បណ្ណាល័យមេរៀនកុំព្យូទ័រ','programming computer science technology coding 22 lessons'],
 ['#map','School map','ផែនទីសាលារៀន','cambodia schools provinces resources សាលារៀន'],
 ['#feed','School feed','ព័ត៌មានសាលារៀន','requests community'],
 ['/needs','School requests','សំណើសាលារៀន','resources donations'],
 ['#pages','All pages','គ្រប់ទំព័រ','directory lessons'],
 ['#films','Videos','វីដេអូ','youtube films'],
 ['#subjects','All subjects','គ្រប់មុខវិជ្ជា','learn learning'],
 ['#arcade','Arcade','ល្បែងសិក្សា','play games'],
 ['#projects','Projects','គម្រោង'],['#teacher','Teacher tools','ឧបករណ៍គ្រូ'],
 ['#saved','Saved','បានរក្សាទុក'],['#recent','Recent','ថ្មីៗ'],['#progress','My learning','ការសិក្សារបស់ខ្ញុំ'],
 ['#home','Home','ទំព័រដើម'],['/login','Sign in','ចូលគណនី'],['/exam-prep','Exam prep','ត្រៀមប្រឡង']
]
const {subjects,topics,games}=db
const labs=labList.concat(topics.map(a=>a[0]),games.slice(-3))
const studyRows=courseData.cases.map((v,i)=>['#inquiry/'+v[0],courseData.paths[i][0],v[1],v[0].replaceAll('-',' ')])
const studyIndex=['#inquiry','Knowledge library','បណ្ណាល័យចំណេះដឹង','Cambodia cases research library studies knowledge inquiry 48 lessons']
const seriesRow=['#learn/math/sequences-and-series','Sequences and Series','ស្វ៊ីត និងស៊េរី','ស៊េរី ស្វីត ផលបូក លំដាប់ លីមីត ស៊េរីអនន្ត calculus mathematics arithmetic geometric sequence series sums sigma convergence divergence harmonic Taylor power']
const frRow=['#learn/history/french-revolution','The French Revolution','បដិវត្តន៍បារាំង','French Revolution France World History Bastille Napoleon Louis XVI 1789 1799 បដិវត្តន៍បារាំង ប្រវត្តិសាស្ត្រពិភពលោក']
/*UNIVERSITY*/
const rows=[...uni.rows,seriesRow,frRow,...labs,...cs,...subjects,...topics.flat(),...other,...games,studyIndex,...studyRows]
const byId=new Map(rows.map(r=>[r[0],r]))
const route=()=>isCS?'@'+(location.hash.slice(1)||'pc'):location.hash||'#home'
const url=id=>id==='/scc-study/computing-automation'?id+t('','?lang=km'):id.startsWith('@')?(isCS?'':comp+'?lang='+t('en','km'))+'#'+id.slice(1):id.startsWith('#')?(isCS?home:'')+id:id
const canonical=id=>location.origin+(id.startsWith('@')?'/scc-study/computing?lang='+t('en','km')+'#'+id.slice(1):'/'+id)
const a=(id,label,cl='')=>'<a class="'+cl+'" href="'+esc(url(id))+'">'+esc(label||name(byId.get(id)))+'</a>'
const btn=(act,label,cl='')=>'<button type="button" class="'+cl+'" data-sc="'+esc(act)+'">'+esc(label)+'</button>'

const category=r=>labs.includes(r)?t('Lab','ពិសោធន៍'):games.includes(r)?t('Play','លេង'):subjects.includes(r)?t('Subject','មុខវិជ្ជា'):other.includes(r)?'SCC':t('Lesson','មេរៀន')
const normalized=s=>String(s).normalize('NFKC').toLowerCase().replace(/[\u200b-\u200d\s·/.,:–—_-]+/gu,' ').trim()
const searchDB=rows.map(r=>[r,...r.slice(1).map(normalized)])
function near(x,y){
 if(x.length<4||Math.abs(x.length-y.length)>1)return false
 if(x.length>y.length)[x,y]=[y,x]
 let i=0;while(i<x.length&&x[i]===y[i])i++
 if(x.length!==y.length)return x.slice(i)===y.slice(i+1)
 return x.slice(i+1)===y.slice(i+1)||(x[i]===y[i+1]&&x[i+1]===y[i]&&x.slice(i+2)===y.slice(i+2))
}
function rank(s){
 const q=normalized(s)
 if(!q)return []
 const words=q.split(' ')
 const scored=searchDB.map(([r,en,kh,hints=''])=>{
 let text=en+' '+kh+' '+hints
 let score=en===q||kh===q?10:en.startsWith(q)||kh.startsWith(q)?9:en.includes(q)||kh.includes(q)?8:hints.split(' ').includes(q)?8.5:words.every(w=>text.includes(w))?5:text.split(' ').some(w=>near(w,q))?2:0
 return [score,r]
 }).filter(x=>x[0]).sort((a,b)=>b[0]-a[0])
 const seen=new Set();return scored.map(x=>x[1]).filter(r=>!seen.has(r[0])&&seen.add(r[0]))
}
const titles={home:['Home','ដើម'],learn:['Learn','រៀន'],explore:['Explore','រុករក'],play:['Play','លេង'],schools:['Schools','សាលា'],mine:['My learning','ការសិក្សា'],more:['More','ច្រើនទៀត'],help:['Khmey','ខ្មេយ'],find:['Search','ស្វែងរក']}
const shapes={home:'M3 11L12 3l9 8v10h-6v-7H9v7H3Z',learn:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',explore:'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0ZM8 16l2-6 6-2-2 6Z',play:'M8 6h8q4 0 5 6l1 5q0 5-6-1H8q-6 6-6 1l1-5q1-6 5-6Zm-3 5h5m-2.5-2.5v5m7-2h.2m2-2h.2',schools:'M2 9l10-6 10 6H2Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20',mine:'M5 3h14v18l-7-5-7 5Z',more:'M3 6h18M3 12h18M3 18h18',find:'M18 10a8 8 0 1 0-16 0 8 8 0 0 0 16 0Zm-2 6 6 6',help:'M6 6h12q3 0 3 4v7q0 3-3 3H6q-3 0-3-3v-7q0-4 3-4Zm6 0V2M8 11v1m8-1v1m-7 4h6'}
const icon=k=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="'+shapes[k]+'"/></svg>'
function navItem(k,active){
 const to={home:'#home',learn:'#subjects',play:'#arcade',mine:'#progress'}[k]
 let tag=to?'a':'button',title=t(...titles[k])
 return '<'+tag+' '+(to?'href="'+url(to)+'"':'type="button" data-sc="'+k+'"')+(active===k?' aria-current="page"':'')+' aria-label="'+title+'">'+icon(k)+'<span>'+title+'</span></'+tag+'>'
}
const record=key=>{let data=get(key,[]);return Array.isArray(data)?data.filter(i=>byId.has(i)):[]}
const remember=(k,id)=>save(k,[id,...record(k).filter(i=>i!==id)].slice(0,80))
const section=(label,html)=>html?'<h3>'+esc(label)+'</h3><div class="scGrid">'+html+'</div>':''
const links=ids=>ids.map(id=>a(id)).join('')
const item=(r,cl='')=>'<a class="scResult '+cl+'" href="'+esc(url(r[0]))+'"><b>'+esc(name(r))+'</b><small>'+esc(category(r))+'</small></a>'
const recent=()=>record('nav.recent')
const pinned=()=>record('nav.saved')
const savedBtn=id=>btn('pin',pinned().includes(id)?t('★ Saved','★ បានរក្សាទុក'):t('☆ Save','☆ រក្សាទុក'))
const shareBtn=()=>btn('share',t('Copy link','ចម្លងតំណ'))
let modal=make('dialog','sc scDialog'),lastFocus,menu='',pending=null
document.body.append(modal)
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()})
modal.onclose=()=>{menu='';lastFocus?.focus?.({preventScroll:true})}
function show(title,body,key=''){
 menu=key
 if(!modal.open)lastFocus=document.activeElement
 modal.innerHTML='<div class="scWrap"><div class="scHead"><h2 id="scHead">'+esc(title)+'</h2>'+btn('close',t('Close','បិទ'))+'</div>'+body+'</div>'
 modal.setAttribute('aria-labelledby','scHead')
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;($('input',modal)||$('button',modal))?.focus({preventScroll:true})
}
function queryOptions(q){
 return '<div class="scSearchOptions">'+btn('pages',t('All pages','គ្រប់ទំព័រ'))+btn('films',t('Videos','វីដេអូ'))+a('#map',t('School map','ផែនទីសាលា'))+'</div>'
}
function results(q){
 const data=rank(q)
 return '<div aria-live="polite" class="scCount">'+(q.trim()?data.length+' '+t('matches','លទ្ធផល'):t('Popular now','ប្រធានបទពេញនិយម'))+'</div>'+queryOptions(q)+'<div class="scResults">'+(q.trim()?data.slice(0,45):labList.concat(subjects.slice(0,5))).map(r=>item(r)).join('')+'</div>'
}
function find(q=''){
 show(t('Search SCC','ស្វែងរកក្នុង SCC'),'<input id="scFind" type="search" autocomplete="off" aria-label="'+t('Search in English or Khmer','ស្វែងរកជាភាសាខ្មែរ ឬអង់គ្លេស')+'" placeholder="'+t('Type a topic in English or Khmer','បញ្ចូលប្រធានបទ')+'" value="'+esc(q)+'"><div id="scMatches">'+results(q)+'</div>','find')
 const input=$('#scFind');input.oninput=()=>$('#scMatches').innerHTML=results(input.value)
 input.onkeydown=e=>{if(e.isComposing)return;if(e.key==='Enter'||e.key==='ArrowDown'){e.preventDefault();const first=$('.scResult',modal);if(e.key==='Enter'&&first)first.click();else if(first)first.focus();else if(e.key==='Enter')goFilter('pages',input.value)}}
}
function goFilter(type,q){
 modal.close();hidePopup()
 pending={hash:'#'+type,q,expires:Date.now()+5000}
 if(isCS){try{sessionStorage.setItem('scc.nav.filter',JSON.stringify(pending))}catch{}}
 if(route()===pending.hash)applyFilter()
 else location.href=url(pending.hash)
}
if(!isCS)try{pending=JSON.parse(sessionStorage.getItem('scc.nav.filter'));sessionStorage.removeItem('scc.nav.filter')}catch{}
function applyFilter(){
 if(!pending||pending.hash!==route()||Date.now()>pending.expires)return
 let input=$(pending.hash==='#films'?'.films input[type=search]':'main .filter input')
 if(!input)return
 const value=pending.q;pending=null
 Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,value)
 input.dispatchEvent(new Event('input',{bubbles:true}));input.focus()
}

// Keep the original search engine for the long tail of directory entries.
const popup=make('div','sc scPopup')
popup.hidden=true;document.body.append(popup)
let homeInput,popIndex=-1
function hidePopup(){popup.hidden=true;popIndex=-1;document.body.classList.remove('scSuggest')}
function position(){
 if(popup.hidden||!homeInput?.isConnected)return hidePopup()
 const r=homeInput.closest('form').getBoundingClientRect(),w=Math.min(innerWidth-24,Math.max(360,r.width))
 if(r.bottom<0||r.top>innerHeight)return hidePopup()
 const above=r.bottom>innerHeight-250&&r.top>280
 Object.assign(popup.style,{left:Math.min(innerWidth-w-12,Math.max(12,r.x))+'px',width:w+'px',maxHeight:Math.max(140,Math.min(420,above?r.top-22:innerHeight-r.bottom-18))+'px',top:above?'auto':r.bottom+5+'px',bottom:above?innerHeight-r.top+5+'px':'auto'})
}
function suggest(input){
 const hits=rank(input.value)
 if(!hits.length)return hidePopup()
 homeInput=input;popIndex=-1;popup.innerHTML=hits.slice(0,6).map(r=>item(r)).join('')+btn('allmatches',t('More results','លទ្ធផលផ្សេងទៀត'))+queryOptions(input.value)
 popup.hidden=false;document.body.classList.add('scSuggest');position()
}
document.addEventListener('input',e=>{
 if(!e.target.matches('.lookup input'))return
 suggest(e.target)
 requestAnimationFrame(()=>{if(popup.hidden&&document.activeElement===e.target)suggest(e.target)})
},true)
document.addEventListener('focusin',e=>{if(e.target.matches('.lookup input')&&e.target.value)suggest(e.target)},true)
document.addEventListener('change',e=>{if(e.target.matches('.shortLevel')){const n=e.target.selectedIndex;if(n>=0&&n<4){save('nav.level',n);save('cs.level',n)}}},true)
document.addEventListener('keydown',e=>{
 if(popup.hidden||e.isComposing||e.target!==homeInput)return
 let choices=all('.scResult',popup)
 if(!['ArrowDown','ArrowUp','Escape','Enter','Tab'].includes(e.key))return
 if(e.key==='Tab'){hidePopup();return}
 e.stopImmediatePropagation();e.preventDefault()
 if(e.key==='Escape'){hidePopup();homeInput.blur();return}
 if(e.key==='Enter')return choices[Math.max(popIndex,0)]?.click()
 popIndex=(popIndex+(e.key==='ArrowDown'?1:-1)+choices.length)%choices.length
 choices.forEach((v,i)=>v.classList.toggle('scSelected',i===popIndex))
 choices[popIndex].scrollIntoView({block:'nearest'})
},true)
document.addEventListener('submit',e=>{if(!popup.hidden&&e.target.closest('.lookup')){e.preventDefault();e.stopImmediatePropagation();$('.scResult',popup)?.click()}},true)
document.addEventListener('pointerdown',e=>{if(!popup.contains(e.target)&&!e.target.closest('.lookup'))hidePopup()},true)
window.addEventListener('scroll',position,{passive:true})
window.addEventListener('resize',position)
const corePlan=i=>i===4?['@pc','#learn/computing/lab','@mos','@lesson-3','#learn/computing/computer-programming','@lesson-1','@lesson-2',...cs.slice(3).map(r=>r[0])]:topics[i].slice(1).flatMap(r=>r[0]==='#learn/math/calculus-ii'?[r[0],seriesRow[0]]:r[0]==="#learn/history/world-history"?[r[0],frRow[0]]:[r[0]])
const plan=i=>i===0?corePlan(i).concat(uni.order):i===1?corePlan(i).concat(uni.scienceOrder):corePlan(i)
const subjectIndex=id=>id.startsWith('@')?4:subjects.findIndex(r=>id===r[0]||id.startsWith(r[0]+'/'))
const subjectOfDay=id=>id.startsWith('@')?4:subjects.findIndex(([uri])=>id.startsWith(uri+'/'))
const finished=()=>record('nav.finished')
const cleared=id=>finished().includes(id)||(id.startsWith('@lesson-')&&get('cs.earned',[]).includes((Number(id.slice(8))-1)+'-'+get('nav.level',0)))
function pathView(i){
 let ids=plan(i)
 show(name(subjects[i]),'<p>'+t('Follow these steps or choose any lesson. Mark a step complete after practice.','រៀនតាមលំដាប់ ឬជ្រើសរើសមេរៀនដោយសេរី។ សម្គាល់ពេលបញ្ចប់ការអនុវត្ត។')+'</p>'+ids.map((id,j)=>a(id,(cleared(id)?'✓ ':j+1+'. ')+name(byId.get(id)),'scResult')).join(''),'path')
}
function khmey(){
 const id=route(),idx=subjectIndex(id),last=recent().find(x=>x!==id)
 let lesson=idx>=0?plan(idx)[0]:'#learn/math/arithmetic'
 const welcome='<div class="scKhmeyWelcome"><img src="/scc-study/art/khmey.webp" width="840" height="672" alt="'+t('Khmey waving','ខ្មេយកំពុងបក់ដៃ')+'"><p>'+t('What would you like to do?','តើអ្នកចង់ធ្វើអ្វី?')+'</p></div>'
 show('Khmey',welcome+'<div class="scGrid">'+btn('find',t('Find a lesson','រកមេរៀន'))+btn('paths',t('Where do I start?','ចាប់ផ្ដើមពីណា?'))+btn('simple',t('Explain it simply','ពន្យល់ងាយៗ'))+btn('explore',t('Try a 3D lab','សាកពិសោធន៍ 3D'))+btn('quiz',t('Take a quiz','ធ្វើតេស្ត'))+(last?a(last,t('Go back to ','ត្រឡប់ទៅ ')+name(byId.get(last))):a(lesson,t('First lesson','មេរៀនដំបូង')))+($('.khmeyAsk')?btn('guide',t('Original Khmey guide','មគ្គុទ្ទេសក៍ខ្មេយ')):'')+'</div>','help')
}
function menuView(k){
 const title=t(...titles[k])
 if(k==='find')return find()
 if(k==='help')return khmey()
 if(k==='schools')return show(title,'<div class="scGrid">'+links(['#map','#feed','/needs','/login','/school-inbox'].slice(0,4))+a('/school-inbox',t('School inbox','ប្រអប់សារ'))+a('#donations',t('Support schools','គាំទ្រសាលា'))+'</div>',k)
 if(k==='explore')return show(title,'<div class="scGrid">'+(!isCS?btn('launch',t('Open 3D viewer','បើកគំរូ 3D')):'')+links(['#inquiry','#projects','#films'])+btn('paths',t('Guided paths','ផ្លូវសិក្សា'))+'</div>'+section(t('Interactive labs','មន្ទីរពិសោធន៍'),labs.map(r=>a(r[0],name(r))).join('')),k)
 show(title,'<div class="scGrid">'+links(['#inquiry','#saved','#recent','#pages','#teacher','#projects','#films','/login'])+btn('paths',t('Guided paths','ផ្លូវសិក្សា'))+(isCS?'':btn('prefs',t('Display settings','ការកំណត់ការបង្ហាញ'))+btn('sidebar',t('Toggle sidebar','បិទឬបើករបារចំហៀង')))+a('#report',t('Report a problem','រាយការណ៍បញ្ហា'))+'</div>'+section(t('Saved here','បានរក្សាទុកនៅទីនេះ'),links(pinned().slice(0,10)))+section(t('Recently opened','បានបើកថ្មីៗ'),links(recent().slice(0,4))),k)
}
function levelButtons(){return all(isCS?'#tierPicker button':'.cxLevels button')}
function setLevel(n){
 if(!Number.isInteger(n)||n<0||n>3)return
 save('nav.level',n);save('cs.level',n)
 const b=levelButtons()[n]
 if(b&&b.getAttribute('aria-pressed')!=='true')b.click()
}
function easy(){
 if(uni.lookup.has(route())){modal.close();$('#umExample')?.scrollIntoView({block:'start'});return}
 if(route()===frRow[0]){modal.close();const sel=$('#frLevel');if(sel){sel.selectedIndex=0;sel.onchange();sel.scrollIntoView({block:'center'})}return}
 if(route()===seriesRow[0]&&$('#sqLevels button')){modal.close();$('#sqLevels button').click();return}
 const idx=subjectIndex(route())
 if(idx<0||!levelButtons().length)return choosePath()
 setLevel(0)
 const idea=isCS?$('#lesson .notes p'):$('.cxRead div, .lessonTools p, .cxHint')
 show(t('Start with the basics','ចាប់ផ្ដើមពីមូលដ្ឋាន'),'<p>'+esc(idea?.innerText||name(byId.get(route())))+'</p><div class="scGrid">'+btn('close',t('Read at the first level','អាននៅកម្រិតដំបូង'))+btn('path'+idx,t('Study guide','មគ្គុទ្ទេសក៍'))+'</div>')
}
function choosePath(){show(t('Choose your subject','ជ្រើសរើសមុខវិជ្ជា'),'<div class="scGrid">'+subjects.map((s,i)=>btn('path'+i,name(s))).join('')+'</div>')}
function toast(txt){
 const box=make('div','sc scToast');box.setAttribute('role','status');box.textContent=txt;($('dialog[open]:not(.scDialog)')||document.body).append(box);setTimeout(()=>box.remove(),2200)
}
function goQuiz(){
 if(uni.lookup.has(route()))return $('#umQuiz')?.scrollIntoView({block:'start'})
 if(route()===frRow[0])return $('#frQuiz')?.scrollIntoView({block:'start'})
 if(route()===seriesRow[0]&&$('#sqQuiz'))return $('#sqQuiz').scrollIntoView({block:'start'})
 const b=$('.cxNav button:nth-child(2)'),q=$('#lesson[open] #quiz')
 if(q){q.scrollIntoView({block:'start'});return}
 if(b){b.click();b.scrollIntoView({block:'center'});return}
 const i=subjectIndex(route()),dest=i>=0?plan(i).find(k=>k.startsWith('@lesson-')||!k.endsWith('/lab')&&!k.startsWith('@')):'#learn/math/arithmetic'
 try{sessionStorage.setItem('scc.nav.quiz',JSON.stringify([dest,Date.now()]))}catch{}
 if(dest===route())return pathView(Math.max(0,i))
 location.href=url(dest)
}
function runAction(k,target){
 let q=$('#scFind')?.value
 if(!modal.open)q=homeInput?.value
 hidePopup()
 if(k==='close')return modal.close()
 if(k==='allmatches')return find(q||'')
 if(['find','schools','explore','help','more'].includes(k))return menuView(k)
 if(k==='pages'||k==='films')return goFilter(k,q||'')
 if(k==='paths')return choosePath()
 if(k.startsWith('path'))return pathView(+k.slice(4))
 if(k==='simple')return easy()
 if(k==='browse'){modal.close();$('.cxTopics')?.scrollIntoView({block:'start'});return}
 if(k==='quiz'){modal.close();return goQuiz()}
 if(k==='prevCS'){location.hash='lesson-'+(Number(route().slice(8))-1);return}
 if(k==='pin'||k==='done'){
 const key=k==='pin'?'nav.saved':'nav.finished',id=route(),old=record(key)
 if(!byId.has(id))return
 if(old.includes(id))save(key,old.filter(i=>i!==id));else {remember(key,id)
 if(k==='done'&&!trial&&finished().includes(id)){const i=subjectOfDay(id);if(i>=0)window.dispatchEvent(new CustomEvent('scc-achievement',{detail:['lesson',i]}))}}

 target.textContent=k==='pin'?(pinned().includes(id)?t('★ Saved','★ បានរក្សាទុក'):t('☆ Save','☆ រក្សាទុក')):doneLabel(id)
 return
 }
 if(k==='share'){
 const link=canonical(route())
 navigator.clipboard.writeText(link).then(()=>toast(t('Link copied','បានចម្លងតំណ'))).catch(()=>window.prompt(t('Copy link','ចម្លងតំណ'),link));return
 }
 modal.close()
 if(k==='sidebar')$('.sixBar > button')?.click()
 if(k==='guide'){original=true;$('.khmeyAsk')?.click();original=false}
 if(k==='launch')$('.portalAccess .s3Launch')?.click()
 if(k==='prefs')$('.openPrefs')?.click()
 if(k.startsWith('tone'))all('.toneBar input')[+k.slice(4)]?.click()
}
let original=false
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a')
 if(!el)return
 if(el.matches('.lookup form button')&&!popup.hidden){e.preventDefault();e.stopImmediatePropagation();$('.scResult',popup)?.click();return}
 if(el.matches('.khmeyAsk')&&!original){e.preventDefault();e.stopImmediatePropagation();khmey();return}
 if(el.dataset.sc){e.preventDefault();e.stopImmediatePropagation();runAction(el.dataset.sc,el);return}
 if(el.matches('[data-action=up]'))save('nav.level',Math.min(3,get('nav.level',0)+1))
 if(el.matches('.cxLevels button,#tierPicker button,#lesson .levels button')){
 let n=[...el.parentElement.querySelectorAll('button')].indexOf(el);if(n>=0&&n<4){save('nav.level',n);save('cs.level',n)}
 }
 if(el.matches('a')){hidePopup();if(modal.open)modal.close()}
},true)
function doneLabel(id){return finished().includes(id)?t('✓ Completed','✓ បានបញ្ចប់'):t('Mark complete','សម្គាល់ថាបានបញ្ចប់')}
function crumbs(id,i){
 let chain=[a('#home')]
 if(i<0&&id!=='#subjects'&&!byId.has(id)){const heading=$('main h1');if(heading)chain.push('<span>'+esc(heading.textContent)+'</span>')}
 if(i>=0||id==='#subjects')chain.push(a('#subjects',t('Learn','រៀន')))
 if(i>=0)chain.push(a(subjects[i][0]))
 if(id===frRow[0])chain.push(a('#learn/history/world-history'))
 if(uni.lookup.has(id))chain.push(a(uni.lookup.get(id).parent))
 if(i===4&&id.startsWith('@lesson-'))chain.push(a('@courses',t('Lessons','មេរៀន')))
 if(id!=='#subjects'&&id!==subjects[i]?.[0]&&byId.has(id))chain.push('<span>'+esc(name(byId.get(id)))+'</span>')
 return '<nav class="scCrumbs" aria-label="'+t('Breadcrumbs','ទីតាំងទំព័រ')+'">'+chain.join('<i aria-hidden="true">›</i>')+'</nav>'
}
function buildBar(id,i){
 const active=i>=0||id==='#subjects'?'learn':id==='#home'?'home':['#progress','#saved','#recent'].includes(id)?'mine':id==='#map'||id==='#feed'?'schools':games.some(r=>r[0]===id)||id==='#arcade'?'play':'explore'
 return '<nav class="scNav" aria-label="'+t('Main menu','ម៉ឺនុយមេ')+'">'+['home','learn','explore','play','schools','mine'].map(k=>navItem(k,active)).join('')+'</nav>'
}
function utility(){return '<div class="scTools">'+['schools','find','help','more'].map(k=>navItem(k)).join('')+'</div>'}
function guide(i){
 const order=plan(i),next=order.find(id=>!cleared(id)),count=order.filter(cleared).length
 return '<div class="scGuide"><div><b>'+t('Guided path','ផ្លូវសិក្សា')+'</b> · '+count+' / '+order.length+'<progress max="'+order.length+'" value="'+count+'"></progress></div>'+
 a(next||order[0],next&&count?t('Continue','បន្ត'):t('Start learning','ចាប់ផ្ដើមរៀន'),'scPrimary')+btn('path'+i,t('View steps','មើលជំហាន'))+btn('browse',t('Explore freely','រុករកដោយសេរី'))+'</div>'+
 (i!==4?'':'<div class="scStrip">'+a('@courses',t('22 lessons · 88 quizzes','២២ មេរៀន · ៨៨ កម្រងសំណួរ'))+a('@pc')+a('@mos')+'</div>')
}
function actions(id,i){
 let order=plan(i),j=order.indexOf(id)
 if(j<0){order=topics[i].map(r=>r[0]);j=order.indexOf(id)}
 const prev=j>0?order[j-1]:null,next=j>=0&&order[j+1]
 return '<div class="scStrip">'+(prev?a(prev,t('← Previous','← មុន')):'')+a(subjects[i][0],t('All topics','គ្រប់ប្រធានបទ'))+btn('path'+i,t('Steps','ជំហាន'))+btn('done',doneLabel(id))+shareBtn()+(next?a(next,t('Next →','បន្ទាប់ →'),'scPrimary'):'')+'</div>'
}

function slot(id,ref,inner,how='before',key=inner){
 if(!ref)return
 let node=document.getElementById('sc'+id)
 if(!node){node=make('div','sc sc'+id);node.id='sc'+id;ref[how](node)}
 if(node._key!==key){node._key=key;node.innerHTML=inner}
}
function readLang(){
 if(isCS)return document.documentElement.lang==='km'
 const txt=$('.sixBar a')?.textContent||$('aside nav a')?.textContent||''
 return txt?/[ក-៿]/.test(txt):/^km|^kh/.test(document.documentElement.lang)
}
function syncPrefs(){
 let prefs=$('dialog.prefs[open]'),tones=all('.toneBar label')
 if(prefs&&tones.length)slot('Tones',prefs,'<h3>'+t('Color theme','ពណ៌ផ្ទៃ')+'</h3><div class="scGrid">'+tones.map((v,i)=>btn('tone'+i,($('input',v).checked?'✓ ':'')+v.textContent.trim())).join('')+'</div>','append')
}
function syncCS(id,i,key){
 const anchor=$('.brand')
 if(anchor&&anchor.getAttribute('href')!==home)anchor.setAttribute('href',home)
 const footer=$('footer a')
 if(footer&&footer.getAttribute('href')!==home)footer.setAttribute('href',home)
 slot('Bar',$('main .intro'),utility()+buildBar(id,i)+crumbs(id,i),'before',key)
 if(id==='@pc'||id==='@mos')slot('Steps',$('#tabs'),actions(id,4),'after',key)
 else $('#scSteps')?.remove()
 const d=$('#lesson[open]'),h=$('#lessonTitle',d)
 if(!h)return
 const actual=cs.find(r=>name(r)===h.textContent)?.[0]
 if(actual&&actual!==id)return
 const n=Number(id.slice(8))
 slot('Study',$('.courseHead',d),crumbs(id,4)+'<div class="scStrip">'+(n>1?btn('prevCS',t('← Previous','← មុន')):'')+a('@courses',t('All lessons','គ្រប់មេរៀន'))+savedBtn(id)+shareBtn()+btn('quiz',t('Quiz','តេស្ត'))+'</div>','before',key)
 slot('Mark',$('#quiz',d),'<div class="scStrip">'+btn('done',doneLabel(id))+btn('help','Khmey')+'</div>','after',key)
}
function learningView(id){
 let r=recent(),s=pinned()
 const scores=get('cs.earned',[]).length||0
 return (id==='#progress'?'<div class="scStrip">'+links(['#saved','#recent'])+a('@courses',t('Computing quizzes','តេស្តកុំព្យូទ័រ')+' · '+scores+'/88')+btn('paths',t('Guided paths','ផ្លូវសិក្សា'))+'</div>':'')+
 (id!=='#recent'?section(t('Pinned lessons','មេរៀនបានរក្សាទុក'),links(s)):'')+
 (id!=='#saved'?section(t('Resume a lesson','បន្តរៀន'),links(id==='#progress'?r.slice(0,4):r)):'')
}
/*SHELF*/
let prevKey='',prevLevelNode=null
// The SVG uses the original 1254px art coordinates. Key out the green field
// using the red channel, preserving the gold highlights and their soft edges.
function mountSchoolMark(){
 const host=$('aside a.brand[href="#home"] i')
 if(!host||host.querySelector('.sccMark'))return
 const arcs=[
  'M807 384 C917 410 1001 525 1008 631',
  'M887 796 C762 897 475 904 314 800',
  'M228 645 C235 518 345 409 451 383'
 ]
 host.innerHTML=`<svg class="sccMark" viewBox="65 55 1124 1060" aria-hidden="true" focusable="false">
 <defs>
 <filter id="sccGoldKey" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
 <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  4 0 0 0 -.12"/>
 </filter>
 <filter id="sccHalo" x="-40%" y="-50%" width="180%" height="200%"><feGaussianBlur stdDeviation="15"/></filter>
 </defs>
 <image href="/scc-study/computing-logo-b75614ea.webp" width="1254" height="1254" filter="url(#sccGoldKey)"/>
 <g class="sccFlow" fill="none" stroke-linecap="round">
 ${arcs.map((d,i)=>`<g style="--delay:-${(3-i)*1.8}s">
 <path d="${d}" pathLength="100" stroke="#ffb414" stroke-width="44" stroke-dasharray="26 150" filter="url(#sccHalo)" opacity=".72"/>
 <path d="${d}" pathLength="100" stroke="#fff7b8" stroke-width="12" stroke-dasharray="22 150"/>
 <path d="${d}" pathLength="100" stroke="#fff" stroke-width="20" stroke-dasharray="3 150"/>
 </g>`).join('')}
 </g></svg>`
}
/*INQUIRY*/
/*REVOLUTION*/
/*SERIES*/
function sync(){
 if(!isCS)mountSchoolMark()
 const main=$('main')
 if(!main)return
 km=readLang()
 const id=route(),i=subjectIndex(id),key=id+'/'+km
 syncVoices(main,id)
 const levelNode=levelButtons()[0]
 if(levelNode&&prevLevelNode!==levelNode&&(!isCS||!prevLevelNode)){
 prevLevelNode=levelNode
 let chosen=levelButtons().findIndex(b=>b.getAttribute('aria-pressed')==='true')
 let stored=get('nav.level')
 if(stored!==null&&stored!==chosen)setLevel(stored)
 else if(stored===null&&chosen>=0)setLevel(chosen)
 }
 if(prevKey!==key){
 prevKey=key
 if(byId.has(id)&&i>=0&&id!==subjects[i][0]&&id!=='@courses')remember('nav.recent',id)
 hidePopup()
 if(modal.open)modal.close()
 }
 if(isCS){
 syncCS(id,i,key)
 const current=levelButtons().findIndex(b=>b.getAttribute('aria-pressed')==='true')
 if(current>=0&&get('nav.level')!==current)save('nav.level',current)
 }else{
 const portal=$('.portalAccess')
 if(!portal)return
 slot('Toolsbar',portal,utility(),'prepend',String(km))
 slot('Bar',portal,buildBar(id,i)+(id==='#home'?'':crumbs(id,i)),'after',key)
 root.classList.add('scOn')
 syncPrefs()
 const c=$('.cxCard[href="#learn/computing"] b'),v=name(subjects[4])
 if(c&&c.textContent!==v)c.textContent=v
 const title=$('.courses.exCatalog h1')
 if(title&&i===4&&id===subjects[4][0]&&title.textContent!==v)title.textContent=v
 if(biologyOn){
 const related=['#learn/life','#learn/life/general-biology','#learn/life/genetics','#learn/life/cell-biology','#learn/life/biotechnology','#subject-1','#original']
 if(related.includes(id)&&!$('.cxPlay')){
 const entry=$('.courses .cxFind')||$('.courses .cxNav')||$('.oldLib .oldBack')||$('main h1')
 slot('DNA',entry,'<div class="scStrip">'+a('#learn/life/molecular-biology',t('Explore DNA · Helix, RNA and proteins →','សិក្សា DNA · ខ្សែទ្វេ RNA និងប្រូតេអ៊ីន →'),'scPrimary')+'</div>','after',key)
 }else $('#scDNA')?.remove()
 }
 if(id===subjects[i]?.[0]){
 slot('Guide',$('.courses .shortLevel')||$('.courses .cxLevels'),guide(i),'before',key+finished().length)
 }else $('#scGuide')?.remove()
 if(i>=0&&id!==subjects[i][0]&&byId.has(id)){
 const container=uni.lookup.has(id)||id===seriesRow[0]||id===frRow[0]?null:$('.courses')
 if(container)slot('Lesson',container,actions(id,i),'append',key)
 }else $('#scLesson')?.remove()
 if(['#progress','#recent','#saved'].includes(id)){
 slot('Resume',$('#scBar'),learningView(id),'after',key+pinned().length)
 }else $('#scResume')?.remove()
 if(id==='#home'&&recent().length&&$('.hero')){
 const last=recent()[0]
 slot('Continue',$('.hero'),'<div class="scStrip">'+(last?a(last,t('Resume · ','បន្ត · ')+name(byId.get(last))):a('#subjects',t('Browse subjects','មើលមុខវិជ្ជា')))+btn('paths',t('Choose a path','ជ្រើសផ្លូវសិក្សា'))+'</div>','after',key+last)
 }else $('#scContinue')?.remove()
 syncKnowledge(id,i,main)
 syncSeries(id,main)
 uni.sync(id,main)
 syncRevolution(id,main)
 applyFilter()
 }
 try{
 let [quizId,time]=JSON.parse(sessionStorage.getItem('scc.nav.quiz')||'[]')
 if(quizId===id&&Date.now()-time<15000&&($('.cxNav button:nth-child(2)')||$('#lesson[open] #quiz'))){sessionStorage.removeItem('scc.nav.quiz');goQuiz()}
 }catch{}
}
let scheduled=false
function refresh(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;sync()})}}
new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
new MutationObserver(refresh).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['open','lang','aria-pressed']})
addEventListener('hashchange',refresh);addEventListener('pageshow',()=>{prevLevelNode=null;refresh()})
addEventListener('storage',e=>{if(e.key==='scc.nav.level'){prevLevelNode=null;refresh()}})
sync()
})()
