// Hues for the main surface, illuminated edge and contrasting detail.
// The seed depends on the study route, never on a student's identity, language or score.
const themes={
 math:[237,270,181,'solids'],physical:[226,265,38,'wave'],life:[157,185,77,'dna'],
 engineering:[218,208,28,'gears'],computing:[245,213,169,'chip'],medicine:[330,270,347,'pulse'],
 earth:[183,203,33,'ridge'],space:[249,276,24,'orbit'],language:[345,321,41,'book'],
 philosophy:[266,235,44,'arch'],history:[9,338,39,'temple'],society:[193,167,33,'people'],
 arts:[319,277,14,'lotus'],farm:[151,118,47,'fields'],skills:[13,352,161,'tools'],future:[224,253,182,'city'],
 chemistry:[263,289,24,'bond'],motion:[248,284,17,'motion'],organic:[176,145,46,'carbon'],
 instruments:[331,283,34,'peaks'],light:[245,292,16,'prism'],electric:[220,240,175,'chip'],
 ocean:[197,172,46,'tide'],plants:[144,168,54,'sprig'],stars:[257,312,37,'stars'],sound:[278,338,27,'sound'],
 memory:[277,253,336,'people'],climate:[205,175,32,'weather'],mechanics:[206,222,37,'gears'],
 graph:[230,260,39,'graph'],count:[233,205,30,'abacus'],writing:[337,319,35,'pen'],network:[242,253,170,'network'],
 film:[268,324,27,'film'],camera:[313,279,41,'camera'],ethics:[275,276,33,'balance']
}
const subjects=Object.keys(themes).slice(0,16)
const legacy=/*LEGACY*/,inquiries=/*INQUIRIES*/
const fallback={A:'arts',B:'life',C:'chemistry',D:'skills',E:'space',G:'earth',H:'history',L:'language',M:'math',P:'physical',S:'society',T:'engineering'}
const featured={'#arcade':'arts','#astronomy':'space','#biology':'life','#projects':'engineering','#original':'history','#matter/motion':'motion','#reactions':'organic','#instruments':'instruments','#periodic':'chemistry','#titration':'chemistry','#waves':'sound','#pendulum':'mechanics','#flight':'physical','#light':'light','#race':'math','#fractions':'math','#chemistry':'chemistry','#inquiry':'philosophy','#subjects':'future','#study':'math','#games':'arts','#films':'arts','#pages':'history','#labs':'physical','#library':'language'}
function area(path,cat){
 if(/^#(study|lesson)\//.test(path))path=path.slice(path.indexOf('/'))
 if(path.startsWith('#projects/'))return 'engineering'
 if(path.startsWith('#original/'))return 'history'
 if(featured[path])return featured[path]
 const parts=path.split('/'),main=parts[1]
 if(path.startsWith('#inquiry/'))return subjects[inquiries[main]]||'philosophy'
 if(path.startsWith('#arcade/'))return ['chemistry','space','society','engineering','life','math','life','farm','future','ocean','mechanics','future','history','language','philosophy'][+main]||'future'
 if(path.startsWith('@'))return ['computing','network','electric','math','graph','computing','electric','graph','language','engineering','graph','math','count','network','computing','network','computing','arts','network','skills','ethics','writing'][Number(path.split('-')[1])-1]||'computing'
 if(path.startsWith('#subject-'))return ['math','physical','language','computing','society','engineering','earth','arts','farm','history','skills','space','medicine','future','life','philosophy'][+path.slice(9)]||'language'
 if(!path.startsWith('#learn/')&&!cat&&!legacy[path]&&!legacy[path.split('#')[0]])return ''
 const name=parts.slice(-1)[0]
 for(const [key,re] of [
  ['graph',/algebra|calculus|trigonomet|differential-equations/],['count',/arithmetic|probability|fractions/],
  ['network',/machine-learning|artificial-intelligence|neural-network|network|data-science|bioinform/],
  ['film',/film-|cinematography|animation/],['camera',/photography|computer-vision/],['ethics',/ethics|justice|rights|philosophy-of-law/],
  ['writing',/writing|grammar|syntax|resume|screenwriting/],['organic',/^organic/],['instruments',/analytical-chemistry|spectroscop/],['chemistry',/chemistry|metallurgy|titration/],['light',/optics|photon|rainbow/],['motion',/particle|thermodynamic|kinetic/],
  ['ocean',/marine|hydrolog|ocean|fisher|aquacul/],['plants',/botany|plant-|forestry|ecolog|fungi/],['climate',/climat|meteorolog|weather/],
  ['electric',/electronics|electrical|comput(er|ing)-engineering/],['mechanics',/mechanic|robotics|automotive/],['sound',/acoustics|phonetics|music|pitch/],
  ['stars',/galax|stellar|star-|cosmolog|night-sky/],['memory',/psycholog|neuroscience|cognitive/],['life',/molecular-biology|dna|genetics/],['farm',/irrigat|agricult|rice-cultiv/]
 ])if(re.test(name))return key
 return (subjects.includes(main)&&main)||fallback[cat||legacy[path]||legacy[path.split('#')[0]]]||'future'
}
function paint(el,path,cat){
 const type=area(path,cat)
 if(!type){
  el.removeAttribute('data-scc-art');el.removeAttribute('data-sd-kind')
  for(const key of Array.from(el.style))if(key.startsWith('--sc-'))el.style.removeProperty(key)
  return
 }
 const seed=Array.from(path).reduce((n,c)=>(Math.imul(n,31)+c.charCodeAt(0))>>>0,317)
 if(el.dataset.sccArt===String(seed))return el.sccHues
 const [aa,bb,cc,kind]=themes[type],h=aa+(seed%21)-10,b=bb+(seed>>6&31)-15,c=cc+(seed>>11&15)-7
 const hsl=(h,s,l)=>'hsl('+h+' '+s+'% '+l+'%)'
 const f=el.style,vars={
  base:hsl(h,51,11),deep:hsl(h,58,15),card:hsl(h,46,20),side:hsl(b,44,21),
  line:hsl(b,38,51),accent:hsl(b,100,84),cool:hsl(h+22,95,81),
  tint:hsl(h,64,94),paper:hsl(b,82,97),ink:hsl(h,55,18),strong:hsl(b,65,30),
  hot:hsl(c,96,76),shine:hsl(b,81,53),sun:hsl(c,98,56),edge:hsl(h+20,87,60),
  angle:(112+seed%47)+'deg',x:(55+(seed%42))+'%',y:(7+(seed%25))+'%',
  art:artwork(kind,seed,h,b,c),texture:thread(seed,h,b,c)
 }
 for(const [name,value] of Object.entries(vars))f.setProperty('--sc-'+name,value)
 el.dataset.sccArt=String(seed);el.dataset.sdKind=type
 return el.sccHues=[h,b,c]
}
function install(){
 if(window.sccIllustrate)return
 window.sccIllustrate=paint
 const root=document.documentElement
 const style=document.createElement('style')
 style.id='scc-lesson-colors';style.textContent=/*CSS*/
 document.head.append(style)
 const panels=/*PANELS*/,sheets={},bound=new WeakSet()
 function add(el,key){
  const sr=el?.shadowRoot
  if(!sr)return
  if(!bound.has(sr)){
   if('adoptedStyleSheets' in sr&&typeof CSSStyleSheet.prototype.replaceSync==='function'){
    if(!sheets[key]){sheets[key]=new CSSStyleSheet();sheets[key].replaceSync(panels[key]);contrast()}
    sr.adoptedStyleSheets=[...sr.adoptedStyleSheets,sheets[key]]
   }else{
    const css=document.createElement('style');css.textContent=panels[key];sr.append(css)
   }
   if(el.id==='scc-labs')new MutationObserver(check).observe(sr,{childList:true,subtree:true})
   bound.add(sr)
  }
  if(el.id==='scc-labs')add(sr.querySelector('scc-progression'),'progress')
 }
 const contrast=()=>{for(const sheet of Object.values(sheets))sheet.disabled=root.classList.contains('sccContrast')}
 new MutationObserver(contrast).observe(root,{attributes:true,attributeFilter:['class']})
 let previous,scheduled
 const sync=()=>{
  scheduled=0
  const route=location.pathname.replace(/\/$/,'')
  const hash=location.hash
  const mode=route==='/scc-study/computing'||route==='/scc-study/computing.html'?'computer':!route||route==='/scc-study'?'portal':'classic'
  let path=mode==='computer'?'@'+(hash.slice(1)||'pc'):mode==='portal'?hash:route+hash
  if(path!==previous){
   previous=path;root.dataset.sccView=mode;paint(root,path)
  }
  if(!root.hasAttribute('data-scc-art'))return
  add(document.getElementById('scc-labs'),'chem')
  add(document.getElementById('scc-lab-links'),'chem')
  add(document.getElementById('dna-lab'),'bio')
  add(document.getElementById('earth-lab'),'geo')
  add(document.querySelector('scc-progression'),'progress')
 }
 function check(){if(!scheduled)scheduled=requestAnimationFrame(sync)}
 new MutationObserver(check).observe(document.body,{childList:true,subtree:true})
 for(const name of ['hashchange','pageshow','popstate'])addEventListener(name,sync)
 sync()
}
if(document.body)install();else addEventListener('DOMContentLoaded',install,{once:true})
