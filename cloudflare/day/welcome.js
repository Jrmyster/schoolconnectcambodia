// Homepage extensions share the day module's clock, progress and preferences.
const padDay=n=>String(n).padStart(2,'0')
const wing=(content,cls='')=>'<g class="'+cls+'">'+content+'</g>'
const linesAt=(d,c='#fff4bf',w=2)=>stroke(d,c,w)
function horizon(sky){
 const night=period===0||period===5
 const glints=repeat(night?26:13,j=>`<i style="left:${(j*37+27)%100}%;top:${(j*23+71)%98}%;animation-delay:-${j*.73}s"></i>`)
 const flight=repeat(4,i=>g(18*i,i%2*7,fill("M0 5Q5-1 11 4Q18-2 24 2Q18 1 11 8Q7 3 0 5","#152538"),.78))
 const flyer=fill("M0 4L14 2L23-5L25-5L22 1Q36 0 37 3Q35 5 22 5L25 12L22 12L14 6L0 5Z","#cef4ff")+round(31,2,1.5,'#ffbc50')
 const drone=linesAt('M-15-3H15M-10-6V1M10-6V1M-6 5H6','#122e43',2)+box(-7,-4,14,7,'#f5b64f',3)+linesAt('M-18-7H-3M3-7H18','#d3fffa',1.5)
 const leaf=repeat(7,j=>'<g transform="rotate('+(-75+j*23)+')">'+fill('M0 0Q5-26 56-39Q23-25 20-13L19-21L14-10L11-15L10-5Z','#073c39')+'</g>')
 sky.innerHTML=`<div class="cpCloud"></div><div class="cpMist"></div>${glints}<svg viewBox="0 0 740 300" preserveAspectRatio="xMidYMid slice">
 ${wing(flight,'cpBird')+wing(flyer,'cpFlight')+wing(drone,'cpDrone')}
 ${wing(g(706,292,linesAt('M15 70Q-6 15 0 0','#062c29',5)+leaf,.91),'cpLeaves')}
 ${repeat(3,j=>wing(g(120+j*212,210+(j%2)*28,wing(fill('M0 0C-18-18-12 10 0 3C12 9 16-19 0 0','#ffda73'),'cpFlap'),.7),'cpWing'))}
 </svg>`
}
function scenery(target){
 const sc=q('.scene',target),buttons=sc&&q('.controls',sc)
 if(!buttons||q('#cpMenu',sc))return
 const b=create('cpMenu','button')
 b.type='button'
 b.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2" y="3" width="20" height="18" rx="4"/><circle cx="8" cy="9" r="2"/><path d="m3 18 6-5 3 3 5-7 5 7"/></svg>'
 const change=on=>{b.setAttribute('aria-expanded',String(on));sc.classList.toggle('cpOpen',on)}
 change(false)
 b.onclick=()=>change(!sc.classList.contains('cpOpen'))
 buttons.before(b)
 sc.addEventListener('keydown',e=>{if(e.key==='Escape'&&sc.classList.contains('cpOpen')){change(false);b.focus()}})
 sc.addEventListener('focusout',e=>{if(e.relatedTarget&&!sc.contains(e.relatedTarget))change(false)})
 sc.addEventListener('click',e=>{if(!e.target.closest('#cpMenu,.controls,dialog'))change(false)})
}
function homeContinue(){
 const m=q('#cpMenu')
 const name=t('Scenery controls','ការកំណត់ទេសភាព')
 if(m&&m.title!==name){m.title=name;m.setAttribute('aria-label',name)}
 const lib=q('#kEntry'),play=q('#cpPlay')
 if(lib&&play&&play.nextElementSibling!==lib)play.after(lib)
 const bar=q('#scContinue .scStrip'),dock=q('#sdDock')
 if(bar){
  const row=bar.parentElement
  if(row.nextElementSibling!==dock)dock.before(row)
  const last=array('nav.recent')[0]
  if(!q('.cpStep',bar)){
   const n=create('cpRecent','span')
   n.className='cpStep'
   n.textContent=array('nav.finished').includes(last)?t('✓ Completed','✓ បានបញ្ចប់'):t('Continue learning','បន្តការសិក្សា')
   bar.prepend(n)
  }
 }
}
let cpClean=null,cpObserver=null
function cleanPreview(){cpClean?.();cpClean=null}
function showPreview(el,scores,title,count){
 const state=townState(scores),dark=period===0||period===5
 const signature=JSON.stringify([state,period,km,lite,preference('still'),preference('modelQuality')])
 if(el.dataset.stamp===signature&&cpClean)return
 cleanPreview();el.dataset.stamp=signature
 const dayArea=kind('#learn/'+days[nowDay()][0])
 const next=scores[dayArea]?scores.findIndex(n=>!n):dayArea
 const featured=next<0?dayArea:next
 const project=label(parcels[featured],0)
 const how=featured===dayArea&&!scores[featured]?t('Solve today’s question','ឆ្លើយសំណួរថ្ងៃនេះ'):t('Complete a lesson in ','បញ្ចប់មេរៀនក្នុងមុខវិជ្ជា')+label(subjects[featured],1)
 el.innerHTML=`<a href="#progress"><div><div class="sdLine"><b>${timeLabel()}</b><strong>${count}/16 ${t('landmarks','សំណង់')}</strong></div><h2>${title}</h2></div>
 <figure class="cpScene">${landscape(scores,period,place)}<canvas aria-hidden="true"></canvas></figure>
 <div><div class="cpTrack" aria-hidden="true">${scores.map(n=>'<i class="'+(n?'built':'')+'"></i>').join('')}</div>
 <p>${next<0?t('All landmarks built. Earn lights and trees.','បានសង់គ្រប់សំណង់។ បន្តដាំដើមឈើ និងបន្ថែមភ្លើង។'):how+' → '+project}</p>
 <strong>${t('Visit my city','មើលទីក្រុងខ្ញុំ')} →</strong></div></a>`
 const canvas=q('canvas',el),fig=canvas.parentElement
 let run=false,tick=0,frame=0,renderer,dead=false,clock=0
 function stop(){cancelAnimationFrame(frame);frame=0}
 function draw(ms){
  frame=0
  if(!run||dead||!el.isConnected||document.hidden)return
  if(ms-tick<65&&tick){frame=requestAnimationFrame(draw);return}
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  try{
   if(!renderer){
    renderer=townRenderer(canvas)
    renderer.set(townModel(state,true))
   }
   const quiet=renderer.paper||preference('still')||matchMedia('(prefers-reduced-motion:reduce)').matches
   if(!quiet)clock+=Math.min(.1,(ms-tick)/1000)
   tick=ms
   const d=Math.min(devicePixelRatio,1.6)
   if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
   const a=-.21+.062*Math.sin(clock*.23),C=Math.cos(a),S=Math.sin(a),T=.6,U=.8
   const scale=Math.min(w/35,h/18)*.96,sx=2*scale/w,sy=2*scale/h
   renderer.draw({rot:[C,S,T,U],scale:[sx,sy],center:[0,1.25,0],project(x,y,z,W,H){
    y-=1.25;const b=x*S+z*C
    return [(1+sx*(x*C-z*S))*W/2,(1-sy*(y*U-b*T))*H/2,y*T+b*U]
   }},clock,dark,()=>1)
   fig.classList.add('cpDrawn')
   if(!quiet)frame=requestAnimationFrame(draw)
  }catch{dead=true;fig.classList.remove('cpDrawn')}
 }
 const wake=()=>{if(!frame&&run&&!dead&&!document.hidden)frame=requestAnimationFrame(draw)}
 const io=new IntersectionObserver(([e])=>{run=e.isIntersecting;if(run)wake();else stop()})
 const ro=new ResizeObserver(wake)
 if(!lite&&preference('modelQuality')!=='low'){io.observe(fig);ro.observe(fig)}
 document.addEventListener('visibilitychange',wake)
 canvas.onwebglcontextlost=()=>{dead=true;stop();fig.classList.remove('cpDrawn')}
 cpClean=()=>{dead=true;stop();io.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',wake);canvas.onwebglcontextlost=null;renderer?.dispose();if(renderer&&!renderer.paper)canvas.getContext("webgl")?.getExtension("WEBGL_lose_context")?.loseContext()}
}
// Each drawing has its own construction, over the site's subject artwork.
function glyphArt(i){
 const a='currentColor',b='#fff7d5',p=d=>linesAt(d,a,2.4),dot=(x,y,r=3,c=b)=>round(x,y,r,c)
 const spin=s=>wing(s,'cpTurn'),wave=s=>wing(s,'cpFloat'),light=s=>wing(s,'cpPulse')
 const link=points=>points.map(([x,y])=>linesAt('M40 34L'+x+' '+y,a,1.6)+dot(x,y,4)).join('')
 const gear=(x,y,k)=>g(x,y,spin(repeat(10,j=>'<g transform="rotate('+36*j+')">'+box(-3,-21,6,8,b)+'</g>')+dot(0,0,16,a)+dot(0,0,7,'#153859')),k)
 const orbit=(d,r)=>'<g transform="rotate('+d+' 40 34)"><ellipse cx="40" cy="34" rx="'+r+'" ry="10" fill="none" stroke="currentColor" stroke-width="1.6"/>'+dot(40+r,34,3)+'</g>'
 let shape=''
 switch(i){
  case 0:shape=p('M8 43H74M22 60V6')+wing(linesAt('M9 14Q38 98 72 9',b,2.7),'cpTrace')+light(dot(41,55,4,a));break
  case 1:shape=spin(orbit(0,29)+orbit(60,29)+orbit(-60,29))+dot(40,34,5);break
  case 2:shape=repeat(8,j=>{const x=Math.sin(j*.84)*17,y=6+8*j;return linesAt('M'+(40-x)+' '+y+'H'+(40+x),a)+dot(40+x,y,3)+dot(40-x,y,3,a)})+light(p('M40 6C96 32 -12 40 35 62'));break
  case 3:shape=gear(28,27,.96)+gear(55,47,.66);break
  case 4:shape=repeat(4,j=>'<g transform="rotate('+j*90+' 40 34)">'+repeat(4,l=>p('M'+(28+l*8)+' 5v12'))+'</g>')+box(21,15,38,38,a,6)+box(25,19,30,30,'#0e2450',4)+light(box(31,25,18,18,b,2));break
  case 5:shape=light(fill('M40 58Q-4 27 21 15Q30 10 40 20Q56 4 66 21Q75 34 40 58',a))+linesAt('M5 34H30L35 21L41 44L47 30L50 34H76','#17334c',3);break
  case 6:shape=spin(orbit(0,27)+orbit(90,27)+p('M13 34A27 27 0 1 1 67 34A27 27 0 0 1 13 34Z'))+light(fill('M20 24L32 13L45 18L35 29L48 37L36 54L29 36Z',b));break
  case 7:shape=spin(orbit(-28,35)+orbit(26,25))+dot(40,34,12,a)+linesAt('M13 49L67 19',b,2);break
  case 8:shape=box(7,9,42,34,a,10)+box(36,31,38,30,b,10)+'<g font-size="18" fill="#112b46" text-anchor="middle"><text x="27" y="33">A</text><text x="55" y="53">ក</text></g>';break
  case 9:shape=p('M39 60V38L18 26V11M40 38L60 26V11M40 38V13')+light(dot(18,11,6)+dot(60,11,6)+dot(40,13,6,a))+dot(40,38,6);break
  case 10:shape=repeat(3,j=>g(17+23*j,52,fill('M-10 0V-14L-6-17V-23L-3-25L0-36L4-25L7-22V-16L10-13V0Z',a)+box(-2,-10,4,10,'#172642'),j===1?1.32:.91))+linesAt('M4 56H76M9 61H71',b);break
  case 11:shape=spin(link([[11,36],[23,12],[56,12],[69,36],[56,55],[23,55]]))+dot(40,34,9,a);break
  case 12:shape=wave(p('M25 45V16L59 10V40M25 23L59 17')+dot(17,48,8)+dot(51,42,8));break
  case 13:shape=p('M40 62Q37 34 50 8M39 58L12 29M41 49L67 26')+repeat(5,j=>g(41+j*2,34-j*6,fill('M0 0Q-13 0 -9-9Q0-6 0 0M3 2Q13 4 14-4Q7-5 3 2',b)));break
  case 14:shape=wave(p('M12 52L55 9L70 24L27 67ZM22 42L30 50M31 33L36 38M41 23L49 31M49 15L54 20'));break
  case 15:shape=repeat(4,j=>box(8+j*16,54-[23,42,32,20][j],13,[23,42,32,20][j],a)+repeat(3,k=>light(box(11+j*16,37+6*k,7,3,'#183962'))))+wave(p('M43 11H74M58 7V16')+dot(58,13,4));break
  case 16:shape=p('M29 7H51M33 7V25L14 54Q13 60 21 60H59Q68 60 65 54L47 25V7')+fill('M19 55L29 39Q40 44 51 39L61 55Z',a)+wave(dot(40,31,4)+dot(34,18,2));break
  case 17:shape=wing(repeat(3,j=>linesAt('M6 '+(27+j*8)+'q16-33 34 0t34 0',j===1?b:a,2)),'cpTrace')
 }
 return '<svg aria-hidden="true" viewBox="0 0 80 70" class="cpGlyph">'+shape+'</svg>'
}
const cpColors=['#60f2de','#b8a5ff','#85eb83','#ffb569','#75d6ff','#ff94ad','#85e2f1','#d9abff','#ffd788','#ecadff','#ffca71','#6fe2d4','#ffa7bf','#c9f577','#ffab88','#66ffe4','#76f5ff','#ffa679']
function makeShelf(region){
 cpObserver?.disconnect()
 const topics=[0,16,2,17,7,3,4,8,1,5,6,9,10,11,12,13,14,15]
 const short=['Math','Physical sciences','Biology','Engineering','Computing','Health','Earth & geography','Astronomy','Languages','Philosophy','History','Society','Arts','Agriculture','Life skills','Future cities','Chemistry','Physics']
 const extras=[['Chemistry','គីមីវិទ្យា','#chemistry','pic-bb8b64e71c'],['Physics','រូបវិទ្យា','#physics','pic-f28b325d1e']]
 const labels=subjects.concat(extras)
 const htmlCard=i=>{
  const entry=labels[i],name=i>=16?t(...entry):t(short[i],entry[2])
  const href=i>=16?entry[2]:'#learn/'+entry[0]
  const pic=i>=16?entry[3]:({0:'pic-math',2:'pic-3d0c506e60',7:'pic-1ad3ee5fcf',8:'pic-english'})[i]||cards[href]
  return `<a class="cpSubject" href="${href}" style="--spark:${cpColors[i]}" data-cp="${i}">${lite?'':'<img alt="" loading="lazy" decoding="async" src="'+feature(pic)+'">'}${glyphArt(i)}<span>${name}</span></a>`
 }
 const more=t('More subjects','មុខវិជ្ជាផ្សេងទៀត'),less=t('Fewer subjects','បង្ហាញតិច')
 region.innerHTML=`<div class="cpTitle"><h2>${t('Explore subjects','ស្វែងយល់ពីមុខវិជ្ជា')}</h2><a href="#subjects">${t('All 16 fields','មុខវិជ្ជាទាំង ១៦')} →</a></div>
 <div class="cpGrid">${topics.slice(0,8).map(htmlCard).join('')}</div>
 <div class="cpGrid" id="cpExtra" hidden>${topics.slice(8).map(htmlCard).join('')}</div>
 <div class="cpUnder"><button id="cpMore" aria-expanded="false" aria-controls="cpExtra">+ ${more}</button>
 <a href="#learn/earth/geography">${t('Geography','ភូមិវិទ្យា')}</a><a href="#learn/language/english">${t('English','ភាសាអង់គ្លេស')}</a><a href="#learn/future">${t('Future technology','បច្ចេកវិទ្យាអនាគត')}</a></div>
 <div id="cpBuddy"><div class="cpHelp" aria-live="polite"></div><button id="cpNext" type="button">${t('Next tip','គន្លឹះបន្ទាប់')} →</button></div>`
 const extra=q('#cpExtra',region),moreBtn=q('#cpMore',region)
 moreBtn.onclick=()=>{extra.hidden=!extra.hidden;moreBtn.setAttribute('aria-expanded',String(!extra.hidden));moreBtn.textContent=extra.hidden?'+ '+more:'− '+less;if(!extra.hidden)q('a',extra).focus()}
 const guide=q('#cpBuddy',region)
 guide.hidden=preference('hideKhmey')
 function meet(i){
  if(guide.hidden||guide.dataset.i===String(i))return
  guide.dataset.i=i
  const a=i>=16?1:i
  const text=i===16?t('What stays the same when atoms rearrange?','តើអ្វីនៅដដែល ពេលអាតូមតម្រៀបខ្លួនឡើងវិញ?'):i===17?t('Which forces change a bicycle’s speed?','តើកម្លាំងអ្វីខ្លះផ្លាស់ប្ដូរល្បឿនកង់?'):t(...tips[a])
  q('.cpHelp',guide).innerHTML=companion(i)+'<div><b>Khmey · '+(i>=16?t(...labels[i]):t(short[i],labels[i][2]))+'</b><p>'+text+'</p></div>'
 }
 q('#cpNext',guide).onclick=()=>{
  const i=topics[(topics.indexOf(+guide.dataset.i)+1)%topics.length]
  meet(i)
  const card=q('[data-cp="'+i+'"]',region)
  card.classList.add('cpPeek')
  setTimeout(()=>card.classList.remove('cpPeek'),1800)
 }
 meet(kind('#learn/'+days[nowDay()][0]))
 if(!lite&&!preference('still')&&'IntersectionObserver' in window){
  cpObserver=new IntersectionObserver((entries,obs)=>{
   for(const entry of entries)if(entry.isIntersecting){
    const a=entry.target
    obs.unobserve(a)
    a.classList.add('cpPeek')
    setTimeout(()=>a.classList.remove('cpPeek'),1600)
   }
  },{threshold:.35})
 }
 for(const a of region.querySelectorAll('[data-cp]')){
  if(!lite&&!preference('still'))cpObserver?.observe(a)
  const act=()=>meet(+a.dataset.cp)
  a.onfocus=act;a.onpointerenter=act;a.onpointerdown=act
 }
}
const deskIdeas=[
 [3,'Bridge a gap between two books with paper. Count how many coins it holds. Fold it like a fan and repeat. What changed?','ដាក់ក្រដាសឆ្លងចន្លោះសៀវភៅពីរ។ រាប់កាក់ដែលវាទ្របាន។ បត់ក្រដាសដូចផ្លិត ហើយធ្វើម្ដងទៀត។ តើអ្វីបានផ្លាស់ប្ដូរ?'],
 [1,'Drop two identical sheets together, one flat and one crumpled. Repeat three times. How does air affect the fall?','ទម្លាក់ក្រដាសពីរសន្លឹកដូចគ្នាព្រមគ្នា មួយរាប និងមួយពូតជាដុំ។ ធ្វើបីដង។ តើខ្យល់មានឥទ្ធិពលយ៉ាងដូចម្ដេច?'],
 [2,'Study three fallen leaves. Draw the veins. Which pattern repeats at a smaller scale?','មើលស្លឹកឈើជ្រុះបីសន្លឹក។ គូរសរសៃស្លឹក។ តើលំនាំណាកើតឡើងដដែលនៅខ្នាតតូច?'],
 [1,'Stand a pencil in a clear glass of water. Look from the side, then from above. Where does the pencil seem to bend?','ដាក់ខ្មៅដៃក្នុងកែវទឹកថ្លា។ មើលពីចំហៀង ហើយពីលើ។ តើខ្មៅដៃហាក់ដូចជាកោងត្រង់ណា?'],
 [6,'Tilt a tray. Add a spoonful of water at the top. Repeat at a steeper angle. Compare the paths and speeds.','ផ្អៀងថាស។ ចាក់ទឹកមួយស្លាបព្រាពីខាងលើ។ ធ្វើម្ដងទៀតដោយផ្អៀងខ្លាំងជាងមុន។ ប្រៀបធៀបផ្លូវ និងល្បឿនទឹក។'],
 [12,'Tap a rhythm. Have a friend repeat it with one change. Close your eyes and identify the change.','គោះចង្វាក់មួយ។ ឱ្យមិត្តធ្វើតាមដោយប្ដូរត្រង់មួយកន្លែង។ បិទភ្នែកហើយរកចំណុចដែលបានប្ដូរ។'],
 [4,'Draw a grid. Write instructions to move from one corner to another. Can a friend follow them without asking a question?','គូរក្រឡាចត្រង្គ។ សរសេរជំហានពីជ្រុងមួយទៅជ្រុងមួយទៀត។ តើមិត្តអាចធ្វើតាមដោយមិនសួរបានទេ?']
]
const projectsWeek=[
 [6,'Draw a flood map of a schoolyard with a classmate. Mark two low spots and propose a drainage route.','គូរផែនទីទឹកជំនន់នៃទីធ្លាសាលាជាមួយមិត្ត។ គូសតំបន់ទាបពីរ និងស្នើផ្លូវបង្ហូរទឹក។'],
 [13,'Ask a grower how they save water in the dry season. Sketch the idea and explain it to your class.','សួរកសិករអំពីការសន្សំទឹកនៅរដូវប្រាំង។ គូរគំនូសព្រាង ហើយពន្យល់មិត្តរួមថ្នាក់។'],
 [8,'Make a Khmer–English field guide to five local plants. Check the names with a neighbour.','ធ្វើសៀវភៅណែនាំខ្មែរ–អង់គ្លេសអំពីរុក្ខជាតិក្នុងតំបន់ប្រាំប្រភេទ។ ផ្ទៀងផ្ទាត់ឈ្មោះជាមួយអ្នកជិតខាង។'],
 [3,'Compare the shade at two bus stops or waiting areas. Design a shelter and share your drawing.','ប្រៀបធៀបម្លប់នៅកន្លែងរង់ចាំពីរ។ រចនារោងជ្រក និងចែករំលែកគំនូររបស់អ្នក។'],
 [10,'Ask an elder about a change in your village. Draw a before-and-after map and label what changed.','សួរចាស់ទុំអំពីការផ្លាស់ប្ដូរក្នុងភូមិ។ គូរផែនទីមុននិងក្រោយ រួចដាក់ស្លាកបង្ហាញការផ្លាស់ប្ដូរ។'],
 [15,'With a friend, sketch a solar-powered floating classroom for Tonlé Sap. Decide what to power first on a cloudy day.','ជាមួយមិត្តម្នាក់ គូរថ្នាក់រៀនអណ្ដែតប្រើថាមពលព្រះអាទិត្យនៅទន្លេសាប។ បើមេឃអួអាប់ តើគួរផ្គត់ផ្គង់អគ្គិសនីដល់អ្វីមុន?']
]
const tomorrow=[
 ['smart-cities','Smart streets','ផ្លូវឆ្លាតវៃ','Could sensors shorten the wait at a busy crossing?','តើឧបករណ៍ចាប់សញ្ញាអាចកាត់បន្ថយពេលរង់ចាំនៅផ្លូវឆ្លងកាត់បានទេ?'],
 ['advanced-energy-storage','Energy storage','ការផ្ទុកថាមពល','How could a school use solar power after dark?','តើសាលាអាចប្រើថាមពលព្រះអាទិត្យនៅពេលយប់ដោយរបៀបណា?'],
 ['floating-cities','Floating cities','ទីក្រុងអណ្ដែត','What if a classroom rose with the lake?','ចុះបើថ្នាក់រៀនអណ្ដែតឡើងតាមកម្ពស់ទឹកបឹង?'],
 ['robotics-automation','Field robots','រ៉ូបូតកសិកម្ម','How would a robot tell rice from weeds?','តើរ៉ូបូតអាចសម្គាល់ស្រូវពីស្មៅដោយរបៀបណា?'],
 ['autonomous-transportation','Self-driving boats','ទូកបើកដោយស្វ័យប្រវត្តិ','How could a boat detect a fishing net?','តើទូកអាចរកឃើញសំណាញ់នេសាទដោយរបៀបណា?'],
 ['circular-cities','Circular cities','ទីក្រុងវិលជុំ','Could waste from a market become a resource for a farm?','តើកាកសំណល់ពីផ្សារអាចក្លាយជាធនធានសម្រាប់កសិដ្ឋានបានទេ?'],
 ['fusion-energy','Fusion energy','ថាមពលសំយោគនុយក្លេអ៊ែរ','How could we confine plasma hotter than the Sun’s core?','តើយើងអាចឃុំប្លាស្មាដែលក្ដៅជាងស្នូលព្រះអាទិត្យដោយរបៀបណា?']
]
function onDate(node,date){
 const page='https://en.wikipedia.org/wiki/'+date.toLocaleDateString('en-US',{month:'long',day:'numeric',timeZone:'UTC'}).replace(' ','_')
 const link=q('a',node);link.href=page
 node.ontoggle=async()=>{
  if(!node.open||node.dataset.requested||lite)return
  node.dataset.requested='yes'
  const c=new AbortController(),timer=setTimeout(()=>c.abort(),7500)
  try{
   const r=await fetch('https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/'+padDay(date.getUTCMonth()+1)+'/'+padDay(date.getUTCDate()),{referrerPolicy:'no-referrer',signal:c.signal})
   if(!r.ok)return
   const ev=(await r.json()).selected.find(e=>Number.isInteger(e.year)&&typeof e.text==='string'&&e.text.length<=260&&/astronom|invent|spacecraft|lunar|satellite|explor|scient|exhibition|telescope|discover|expedition|museum|railway|university|engineer|mathematic|computer|premiered|open(ed|ing)|published/i.test(e.text)&&!/kill|death|died|battle|attack|massacre|war |murder|bomb|suicide|explosion/i.test(e.text))
   if(!ev||!node.isConnected)return
   const p=q('p',node)
   const item=document.createElement('p');item.lang='en';item.textContent=ev.year+' · '+ev.text.replace(' (pictured)','');p.before(item)
   p.textContent=t('What changed because of this event?','តើព្រឹត្តិការណ៍នេះបាននាំមកនូវការផ្លាស់ប្តូរអ្វីខ្លះ?')
   q('small',node).hidden=false
  }catch{}finally{clearTimeout(timer)}
 }
}
function activityDeck(section){
 const week=Math.floor((keyDay+3)/7),d=keyDay%7,exp=deskIdeas[d],project=projectsWeek[week%projectsWeek.length]
 const date=new Date(keyDay*86400000),stamp=km?date.getUTCDate()+' '+['មករា','កុម្ភៈ','មីនា','មេសា','ឧសភា','មិថុនា','កក្កដា','សីហា','កញ្ញា','តុលា','វិច្ឆិកា','ធ្នូ'][date.getUTCMonth()]:date.toLocaleDateString('en-GB',{month:'long',day:'numeric',timeZone:'UTC'})
 const a=keyDay%13+2,b=keyDay%5+2,ans=a+3*b
 const task=(name,x,idx)=>`<details><summary>${name}</summary><p>${label(x,1)}</p><button data-earn="${idx}" data-lot="${x[0]}">${t('I finished','ខ្ញុំបានបញ្ចប់')} · ${label(parcels[x[0]],0)}</button></details>`
 section.innerHTML=`<div class="cpTitle"><h2>${t('Try something new','សាកល្បងអ្វីថ្មី')}</h2><span id="cpCount" role="status"></span></div>
 <div class="cpIdeas">
 <details><summary>${t('Math mystery','ចំណោទគណិតវិទ្យា')}</summary>
 <p>${t('Add the same number each time. What comes next?','បូកចំនួនដូចគ្នារាល់ដង។ តើចំនួនបន្ទាប់ជាអ្វី?')}</p>
 <b>${a}, ${a+b}, ${a+2*b}, …</b>
 <form><input type="number" name="answer" required inputmode="numeric" aria-label="${t('Next term','តួបន្ទាប់')}"><button data-earn="m" data-lot="0">${t('Check','ផ្ទៀងផ្ទាត់')}</button></form>
 <p role="status"></p></details>
 ${task(t('Five-minute experiment','ពិសោធន៍ប្រាំនាទី'),exp,'e')}
 <details id="cpHistory"><summary>${t('On this day','ថ្ងៃនេះក្នុងប្រវត្តិសាស្ត្រ')} · ${stamp}</summary>
 <p>${t('Choose an event from this date. What changed because of it?','ជ្រើសព្រឹត្តិការណ៍មួយនៅថ្ងៃនេះ។ តើវាធ្វើឱ្យអ្វីផ្លាស់ប្ដូរ?')}</p>
 <a target="_blank" rel="noopener noreferrer">${t('Events on Wikipedia · English','ព្រឹត្តិការណ៍លើវិគីភីឌា · អង់គ្លេស')} →</a>
 <small hidden>Wikipedia contributors · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · excerpt</small></details>
 ${task(t('This week in our community','សហគមន៍យើងសប្ដាហ៍នេះ'),project,'w')}
 </div><div id="cpBadges"></div>`
 onDate(q('#cpHistory',section),date)
 const form=q('form',section),response=q('p[role=status]',section)
 const badges=new Set(array('campus.badges'))
 const awardKey=btn=>(btn.dataset.earn==='w'?'3'+week:'1'+keyDay)+'.'+btn.dataset.lot
 function paint(){
  for(const btn of section.querySelectorAll('[data-earn]')){
   if(badges.has(awardKey(btn))){
    btn.disabled=true;btn.textContent='✓ '+label(parcels[+btn.dataset.lot],0)
    if(btn.dataset.earn==='m'){form.elements.answer.disabled=true;form.elements.answer.value=ans;response.textContent=a+2*b+' + '+b+' = '+ans}
   }
  }
  q('#cpCount').textContent=badges.size+' '+t('badges','ផ្លាកស្នាដៃ')
  q('#cpBadges').innerHTML=Array.from(new Set([...badges].map(k=>Number(String(k).split('.')[1])))).filter(i=>parcels[i]).map(i=>'<span style="--spark:'+cpColors[i]+'">'+glyphArt(i)+label(parcels[i],0)+'</span>').join('')+'<small>'+ (temporary?t('This visit only','សម្រាប់លើកនេះប៉ុណ្ណោះ'):t('Badges grow your city on this browser.','ផ្លាកស្នាដៃជួយអភិវឌ្ឍទីក្រុងរបស់អ្នកលើកម្មវិធីរុករកនេះ។'))+'</small>'
 }
 function earn(btn){
  for(const key of array('campus.badges'))badges.add(key)
  if(badges.has(awardKey(btn)))return
  badges.add(awardKey(btn));write('campus.badges',[...badges]);paint()
  dirty=true;schedule();celebrate(+btn.dataset.lot)
 }
 section.querySelectorAll('button:not(form button)').forEach(btn=>btn.onclick=()=>earn(btn))
 form.onsubmit=e=>{
  e.preventDefault()
  if(form.elements.answer.valueAsNumber===ans)earn(q('button',form))
  else response.textContent=t('Find the difference between the first two numbers.','រកផលដករវាងចំនួនពីរដំបូង។')
 }
 paint()
}
function welcome(dock,scores,key){
 if(dock.dataset.welcome===key)return
 dock.dataset.welcome=key
 const add=(id,after)=>{q('#'+id)?.remove();const n=create(id);after.after(n);return n}
 const subjectsRow=add('cpSubjects',q('#sdDiscover'))
 makeShelf(subjectsRow)
 const discovery=add('cpTomorrow',q('main>.discover17')||dock),future=tomorrow[keyDay%7],path='#learn/future/'+future[0]
 discovery.innerHTML=`<a href="${path}">${lite?'':'<img loading="lazy" alt="" src="'+feature(cards[path])+'">'}<span><small>${t('Future technology','បច្ចេកវិទ្យាអនាគត')}</small><strong>${label(future,1)} →</strong>${label(future,3)}</span></a>`
 const more=add('cpActivities',discovery)
 activityDeck(more)
 const play=add('cpPlay',more)
 play.innerHTML=`<div class="cpTitle"><h2>${t('Games & labs','ល្បែង និងពិសោធន៍')}</h2><a href="#arcade">${t('All games','ល្បែងទាំងអស់')} →</a></div><div class="cpGames">${[0,1,2].map((id)=>'<a href="#arcade/'+id+'" style="--spark:'+cpColors[[16,7,15][id]]+'">'+glyphArt([16,7,15][id])+t(...[['Molecule Builder','សង់ម៉ូលេគុល'],['Planet Architect','រចនាភព'],['City Designer','រចនាទីក្រុង']][id])+'</a>').join('')}<button type="button" id="cpLabs" style="--spark:#ffb369">${glyphArt(3)}${t('3D labs','ពិសោធន៍ 3D')} →</button></div>`
 const quick=[
 ['#map','School map','ផែនទីសាលា'],['/exam-prep','Exam prep','ត្រៀមប្រឡង'],['#race','Math race','ប្រណាំងគណិតវិទ្យា'],['/english-writing','English writing','ការសរសេរភាសាអង់គ្លេស']
 ]
 const links=quick.map(([url,en,kh])=>'<a href="'+url+'">'+t(en,kh)+'</a>').join('')
 const classic=new Map()
 for(const item of document.querySelectorAll('main>.desktop a.tile,main>.homeLabs .studyLinks a')){
  const url=item.getAttribute('href')
  if(/^#(subject-\d+|earth|chemistry|biology|astronomy|physics)$/.test(url)&&!classic.has(url))classic.set(url,item.textContent.trim())
 }
 const nav=create('cpQuick','nav')
 nav.setAttribute('aria-label',t('More ways to learn','វិធីសិក្សាបន្ថែម'))
 nav.innerHTML=links
 if(classic.size){
  const box=create('cpClassic','details'),title=document.createElement('summary')
  title.textContent=t('Classic subjects','មុខវិជ្ជាដើម')
  box.append(title)
  for(const [url,text] of classic){const a=document.createElement('a');a.href=url;a.textContent=text;box.append(a)}
  nav.append(box)
 }
 play.append(nav)
 q('#cpLabs',play).onclick=()=>q('main .portalAccess button[data-model3]')?.click()
}

