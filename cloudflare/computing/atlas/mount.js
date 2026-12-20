// Add siblings to React-owned controls. Never replace buttons, inputs or saved lessons.
const oldPages={'/mathematics':'rose','/mathematics/geometry':'pyth','/mathematics/logarithms':'log',
 '/mathematics/limits-derivatives':'slope','/mathematics/integrals':'sum','/mathematics/integration-techniques':'sub',
 '/mathematics/advanced':'surface','/mathematics/tensors':'tensor','/mathematics/topology':'loop',
 '/mathematics/target-number':'goal','/mathematics/grid-battleship':'harbor','/kids/math-tables':'groups'}
const fragments={'#arithmetic':'add','#algebra':'balance','#trigonometry':'tan','#calculus':'slope'}
const promptText={
 home:['How can one equation draw three petals?','តើសមីការមួយអាចគូរផ្កាបីត្របកបានយ៉ាងដូចម្តេច?'],
 lab:['How many cubes are hidden behind the front row?','តើមានគូបប៉ុន្មានលាក់នៅពីក្រោយជួរខាងមុខ?'],
 arithmetic:['Count the blue beads first. How many more are gold?','រាប់អង្កាំពណ៌ខៀវសិន។ តើមានអង្កាំពណ៌មាសប៉ុន្មានទៀត?'],
 algebra:['Remove five coins from each side. What keeps the scales balanced?','ដកកាក់ប្រាំពីខាងនីមួយៗ។ តើអ្វីរក្សាជញ្ជីងឱ្យស្មើគ្នា?'],
 geometry:['Which side is opposite the right angle?','តើជ្រុងមួយណានៅទល់មុខមុំកែង?'],
 trigonometry:['Follow the gold dots. How does the height on the circle become a wave?','តាមមើលចំណុចពណ៌មាស។ តើកម្ពស់លើរង្វង់ក្លាយជារលកយ៉ាងដូចម្តេច?'],
 precalculus:['Why do opposite inputs reach the same height?','ហេតុអ្វីបានជាតម្លៃបញ្ចូលផ្ទុយគ្នាផ្តល់កម្ពស់ដូចគ្នា?'],
 'calculus-i':['At x = 1, how steep is the curve?','នៅត្រង់ x = 1 តើខ្សែកោងមានមេគុណប្រាប់ទិសប៉ុន្មាន?'],
 'calculus-ii':['What happens to the gaps as the rectangles get narrower?','តើចន្លោះប្រែប្រួលយ៉ាងដូចម្តេច ពេលចតុកោណកែងកាន់តែតូចចង្អៀត?'],
 'calculus-iii':['Follow the gold ring. Which coordinate stays constant?','តាមមើលរង្វង់ពណ៌មាស។ តើកូអរដោនេមួយណាមានតម្លៃថេរ?'],
 'linear-algebra':['How can one vector replace two moves?','តើវ៉ិចទ័រមួយអាចជំនួសការផ្លាស់ទីពីរដងយ៉ាងដូចម្តេច?'],
 'differential-equations':['Where does an oscillating mass change direction?','តើវត្ថុដែលធ្វើចលនាលំយោលប្តូរទិសនៅត្រង់ណា?'],
 'probability-statistics':['How much of a normal distribution lies within one standard deviation of the mean?','ក្នុងបំណែងចែកណ័រម៉ាល់ តើមានប៉ុន្មានភាគរយស្ថិតនៅចម្ងាយមិនលើសពីមួយគម្លាតស្តង់ដារពីមធ្យម?'],
 'discrete-mathematics':['Connect each pair of points once. How many edges do you need?','ភ្ជាប់ចំណុចមួយគូនីមួយៗម្តង។ តើត្រូវការខ្សែភ្ជាប់ប៉ុន្មាន?'],
 'mathematical-logic':['Which two inputs make AND true?','តើតម្លៃបញ្ចូលពីរណាធ្វើឱ្យ AND ពិត?'],
 'game-theory':['Can either player gain by switching alone in a highlighted cell?','នៅក្រឡាដែលរំលេច តើអ្នកលេងណាម្នាក់អាចចំណេញដោយប្តូរជម្រើសតែម្នាក់ឯងទេ?'],
 'chaos-theory-fractals':['Each branch splits in two. How many tips appear after six splits per path?','មែកនីមួយៗបែកជាពីរ។ តើមានចុងមែកប៉ុន្មានក្រោយពីបែកប្រាំមួយដងតាមផ្លូវនីមួយៗ?'],
 bayes:['Within B, which part also belongs to A?','នៅក្នុង B តើផ្នែកណាខ្លះក៏ស្ថិតក្នុង A ដែរ?'],
 counting:['With two choices at each fork, how many routes reach the bottom?','បើមានជម្រើសពីរនៅរាល់ផ្លូវបំបែក តើមានផ្លូវប៉ុន្មានទៅដល់ខាងក្រោម?'],
 optimization:['Which corner of the shaded region gives the largest value?','តើកំពូលណានៃតំបន់ផាត់ពណ៌ផ្តល់តម្លៃធំបំផុត?']
}
const cards=new WeakMap()
const q=(s,p=document)=>p.querySelector(s)
const make=(tag,cls)=>{let node=document.createElement(tag);node.className=cls;return node}
const io=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('maGo');io.unobserve(e.target)}}))
const animate=el=>{if(io)io.observe(el);else el.classList.add('maGo')}
const replay=(el,kh)=>{
 const b=make('button','maAgain')
 b.type='button';b.title=kh?'បង្ហាញចលនាម្តងទៀត':'Replay diagram'
 b.setAttribute('aria-label',b.title)
 b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg>'
 b.onclick=()=>{el.classList.remove('maGo');void el.offsetWidth;el.classList.add('maGo')}
 el.append(b)
}
function tint(el,topic){
 const [,a,b]=topics[topic]
 el.style.setProperty('--maA',a);el.style.setProperty('--maB',b)
}
function paintCards(page){
 for(const card of page.querySelectorAll('.cxTopics a[href^="#learn/math/"]')){
  const topic=card.hash.split('/')[2],host=q('.mxArt',card)||card
  if(!topics[topic]||cards.get(host)===topic&&q('.maMini',host))continue
  const el=make('span','maMini')
  el.innerHTML=picture(topics[topic][0]).art
  tint(card,topic);q('.maMini',host)?.remove()
  host.prepend(el);cards.set(host,topic)
 }
}
let lastHero,lastLesson,lastBar,scope,lastHash
function discard(el){if(el){io?.unobserve(el);el.remove()}}
function clear(){
 discard(lastHero);discard(lastLesson);discard(lastBar)
 scope?.classList.remove('maScope')
 scope?.style.removeProperty('--maA');scope?.style.removeProperty('--maB')
 lastHero=lastLesson=lastBar=scope=null
}
function sync(){
 const hash=location.hash,old=location.pathname.replace(/\/$/,'')
 const kh=document.documentElement.lang==='km'
 if(lastHash!==old+hash){clear();lastHash=old+hash}
 const classic=oldPages[old]
 if(classic){
  const bar=q('main>#sccLevelsClassic')
  if(!bar||lastBar?.parentElement===bar)return
  const key=old==='/mathematics'&&fragments[hash]||classic
  const {art,formula}=picture(key)
  lastBar=make('span','maLegacy')
  lastBar.innerHTML='<span class="maEq">'+formula+'</span>'+art
  bar.append(lastBar);animate(lastBar)
  return
 }
 const match=/^#learn\/math(?:\/([a-z-]+))?$/.exec(hash)
 const inquiry=/^#inquiry\/(bayes|counting|optimization)$/.exec(hash)
 const topic=match?(match[1]||'home'):inquiry?.[1]
 if(!topic||!Object.hasOwn(topics,topic)||topic==='sequences-and-series')return
 const page=q(inquiry?'main #kPage':'main .courses.mx')
 if(!page)return
 const h=q(':scope>h1',page)
 if(!h)return
 if(scope!==page){clear();scope=page}
 const name=topic==='lab'?(kh?'បង្កើតរាងតាន់':'Build a solid'):h.textContent.trim(),token=topic+name+kh
 if(!lastHero?.isConnected||lastHero.dataset.ma!==token){
  discard(lastHero)
  const hero=lastHero=make('div','maHero')
  const {art,formula}=picture(topics[topic][0])
  hero.dataset.ma=token
  hero.innerHTML='<div class="maWords"><div class="maTitle" aria-hidden="true"></div><div class="maEq">'+formula+'</div><div class="maAsk">'+promptText[topic][kh?1:0]+'</div></div>'+art
  q('.maTitle',hero).textContent=name
  h.before(hero);page.classList.add('maScope');tint(page,topic);replay(hero,kh);animate(hero)
 }
 if(topic==='home'){paintCards(page);return}
 const lesson=q('.mxLesson[data-concept]',page)
 if(!lesson)return
 const code=lesson.dataset.concept,title=q('.mxExplain h2',lesson)
 if(!title||!concepts.includes(code)||lastLesson?.isConnected&&lastLesson.dataset.ma===code+kh)return
 discard(lastLesson)
 const panel=lastLesson=make('div','maDetail')
 const {art,formula}=picture(code)
 panel.dataset.ma=code+kh;panel.innerHTML=art+'<div class="maEq">'+formula+'</div>'
 title.after(panel);replay(panel,kh);animate(panel)
}
const concepts=/*CONCEPTS*/
let queued=false
function schedule(){
 if(queued||(!scope&&!lastBar&&!/^#(?:learn\/math(?:\/|$)|inquiry\/(?:bayes|counting|optimization)$)/.test(location.hash)&&!location.pathname.startsWith('/mathematics')&&!location.pathname.startsWith('/kids/math-tables')))return
 queued=true;requestAnimationFrame(()=>{queued=false;sync()})
}
function init(){
 const sheet=make("style","maStyles");sheet.textContent=/*ATLAS_CSS*/;document.head.append(sheet)
 const root=q('#root')||document.body
 const obs=new MutationObserver(schedule)
 obs.observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['data-concept','lang']})
 obs.observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 for(const k of ['hashchange','pageshow','popstate'])addEventListener(k,schedule)
 schedule()
}
if(document.body)init();else document.addEventListener('DOMContentLoaded',init,{once:true})
