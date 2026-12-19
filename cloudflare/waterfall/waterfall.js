// SCC homepage • Monsoon falls. The original artwork stays still.
// Only the water, spray, mist and pool highlights are rendered here.
;(()=>{
'use strict'
const root=document.getElementById('root')
if(!root||document.getElementById('scc-falls-css'))return
const html=document.documentElement
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const contrast=matchMedia('(forced-colors: active), (prefers-contrast: more)')
const style=document.createElement('style')
style.id='scc-falls-css'
style.textContent=`
#scc-falls,.scc-water-window,.scc-rapids{pointer-events:none!important;user-select:none!important;touch-action:auto}
#scc-falls{position:fixed;inset:0;z-index:-1;overflow:hidden;contain:strict;opacity:0}
#scc-falls.loaded{opacity:1}
#scc-falls img{display:block;position:absolute;inset:0;width:100%;height:100%;min-height:min(122vh,924px);max-width:none;object-fit:cover;object-position:92% 49%}
#scc-falls::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#002923eb,#002d2585 23%,#00292309 54%,#00292209 79%,#00291f94),linear-gradient(92deg,#002920b8,#002e2330 55%,transparent 78%)}
#scc-falls:is([data-tone="light"],[data-tone="violet"])::after{background:linear-gradient(180deg,var(--veil) 0%,transparent 53%,transparent 78%,var(--veil)),linear-gradient(95deg,var(--veil),transparent 85%)}
#scc-falls[data-tone="light"]{--veil:#f7fffdf7}
#scc-falls[data-tone="violet"]{--veil:#f6effff7}
#scc-falls[data-tone="night"]::after{background:linear-gradient(180deg,#03172ef7,#061b381f 56%,#0211251c 78%,#021125bd),linear-gradient(90deg,#071b37e0,transparent 80%)}
#scc-falls.loaded ~ #root main>:is(.discover17,.cxEntry){
 background:linear-gradient(100deg,#002b25f2,#002e29d6 48%,#002822b8 61%,transparent 73%)!important;
 color:#fff!important;text-shadow:0 1px 4px #001e1c;box-shadow:0 2px 9px #00191440,inset 0 0 0 1px #ffeba438;
 border-color:#ffdf995e!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important
}
#scc-falls.loaded ~ #root main>.discover17>span{max-width:37%;text-wrap:balance;text-shadow:0 1px 3px #001e18,0 0 7px #001e18}
#scc-falls.loaded ~ #root main>.cxEntry{background:linear-gradient(95deg,#002923ed,#002921cb 43%,transparent 68%,transparent 90%,#001c18b8)!important}
#scc-falls.loaded ~ #root main>.cxEntry :is(b,svg){color:#ffe29c!important}
#scc-falls.loaded ~ #root main>.cxEntry>svg:last-child{filter:drop-shadow(0 1px 2px #001914) drop-shadow(0 0 4px #001914)}
#scc-falls.loaded ~ #root main>:is(.discover17,.cxEntry):hover{border-color:#ffda8c!important}
#scc-falls.loaded ~ #root main>:is(.discover17,.cxEntry):focus-visible{outline:3px solid #ffdf92;outline-offset:3px}
#scc-falls.loaded:is([data-tone="green"],[data-tone="night"]) ~ #root main :is(h2,.library,.homeLabs>header,.desktop>header,.desktop>header a){text-shadow:0 1px 2px #001912,0 0 6px #001912,0 1px 10px #001912}
#scc-falls.loaded ~ #root main>.desktop :is(a[href="#subjects"],h2 ~ a,h2 ~ button,:has(>h2) > a,:has(>h2) > button){background:#002d27df!important;color:#ffe39e!important;border-radius:12px;padding:4px 10px}

.scc-water-window{position:absolute;inset:0;z-index:-2;overflow:hidden;contain:strict}
.scc-rapids{display:block!important;position:absolute!important;inset:auto!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;background:none!important}
@media(max-width:1050px){
 #scc-falls img{object-position:85% 47%;min-height:min(125vh,830px)}
 #scc-falls.loaded ~ #root main>.discover17>span{max-width:46%}
 #scc-falls.loaded ~ #root main>.cxEntry{background:linear-gradient(95deg,#002923f2,#002921c7 65%,transparent 82%,#001c1888)!important}
}
@media(max-width:760px){
 #scc-falls img{object-position:85% 50%;min-height:min(126vh,786px)}
 #scc-falls[data-tone="green"]::after{background:linear-gradient(180deg,#002d28ee,#00382d10 44%,transparent 74%,#002e268a)}
 #scc-falls.loaded ~ #root main>.discover17{
   display:block!important;padding:13px 28% 14px 12px!important;
   background:linear-gradient(95deg,#002920e6,#002a21bf 58%,#00251dac 69%,transparent 79%)!important
 }
 #scc-falls.loaded ~ #root main>.discover17>img{float:left;width:clamp(44px,12.2vw,56px)!important;min-height:0!important;height:clamp(44px,12.2vw,56px)!important;aspect-ratio:1;object-fit:cover;margin:0 10px 4px 0}
 #scc-falls.loaded ~ #root main>.discover17>span{display:block!important;max-width:none;width:auto!important}
 #scc-falls.loaded ~ #root main>.discover17>span>:is(small,strong){display:block;line-height:1.35}
 #scc-falls.loaded ~ #root main>.discover17>span>strong{margin-bottom:15px}
 #scc-falls.loaded ~ #root main>.cxEntry{background:linear-gradient(92deg,#002a22e6,#002c22af 60%,transparent 81%,#001e1a8f)!important}
 #scc-falls.loaded ~ #root main>.cxEntry>span{max-width:73%}
}

@media print,(forced-colors:active){#scc-falls,.scc-water-window{display:none!important}}
`
document.head.append(style)
const node=(type,cls)=>{const el=document.createElement(type);el.className=cls;el.setAttribute('aria-hidden','true');return el}
const W=1348,H=758,X=790,Y=260,BW=548,BH=470
let backdrop=null,picture=null,heroImage=null,decoration=null,layer=null,extra=null
let raf=0,clock=0,last=0,queued=false,running=false,buff,flow,foam,light,dark,mist
const rand=Math.random
function sprite(color){
 const s=document.createElement('canvas');s.width=32;s.height=64
 const c=s.getContext('2d');c.scale(1,2)
 const g=c.createRadialGradient(16,16,0,16,16,16)
 g.addColorStop(0,color);g.addColorStop(.34,color+'af');g.addColorStop(1,color+'00')
 c.fillStyle=g;c.fillRect(0,0,32,32);return s
}
function init(){
 if(buff)return
 buff=node('canvas','scc-rapids');buff.width=BW;buff.height=BH
 light=sprite('#faffff');dark=sprite('#09526a');mist=sprite('#eafaff')
 flow=[];foam=[]
 // Each row is a crest segment and the corresponding landing zone on the rock below.
 // A sheet leaves the ledge with a horizontal component and accelerates downwards.
 const ledges=[
 [1156,277,1241,280,1148,292,1233,294],[1097,294,1229,296,1081,309,1212,308],
 [1017,304,1061,307,1011,316,1056,317],[1101,310,1202,313,1081,335,1189,329],
 [1015,314,1054,319,994,355,1040,355],[1053,319,1092,318,1028,359,1076,357],
 [907,374,922,371,865,505,893,512],[962,378,987,374,944,532,963,544],
 [995,372,1018,369,951,533,985,561],[1040,345,1118,345,952,571,1009,586],
 [1126,346,1187,346,1084,424,1151,408],[1157,367,1195,367,1110,419,1155,424],
 [1096,420,1148,419,1018,610,1077,620],[1205,354,1244,355,1096,638,1148,644],
 [1243,369,1260,369,1145,609,1194,603],[1263,370,1282,369,1231,544,1244,545],
 [1169,625,1183,622,1150,665,1177,668]]
 for(const [x1,y1,x2,y2,x3,y3,x4,y4] of ledges){
  const n=Math.ceil((x2-x1)*Math.sqrt(y3-y1)/7.4)
  for(let i=0;i<n;i++){
   const u=rand(),x=x1+(x2-x1)*u-X,y=y1+(y2-y1)*u-Y+rand()*3
   const dx=x3+(x4-x3)*u-x-X+(rand()-.5)*7,dy=y3+(y4-y3)*u-y-Y
   const fine=rand()<.64
   flow.push({x,y,dx,dy,a:rand(),speed:(.71+.32*rand())*Math.sqrt(190/dy),w:fine?2.8+rand()*5.8:10+rand()*14,
     len:(.11+.25*rand())*Math.min(208,dy),ink:rand()<.26?dark:light,opacity:(fine?.95:.60)*(.66+rand()*.34)})
  }
 }
 for(let i=0;i<82;i++){
  const u=rand()
  foam.push({x:832-X+u*340,y:536-Y+u*u*118+rand()*20,w:14+rand()*36,a:rand(),s:.23+rand()*.38})
 }
}
function draw(time){
 const c=buff.getContext('2d')
 c.clearRect(0,0,BW,BH)
 for(const r of flow){
  const u=(r.a+time*r.speed)%1,fall=u*(.22+.78*u),x=r.x+r.dx*u*(1.27-.27*u),y=r.y+r.dy*fall
  const vx=r.dx*(1.27-.54*u),vy=r.dy*(.22+1.56*u),d=Math.sqrt(vx*vx+vy*vy)
  const wid=r.w*(.84+u*.46),len=r.len*(.42+1.05*u)
  c.globalAlpha=r.opacity*Math.min(1,u*9,(1-u)*6)
  c.setTransform(vy/d,-vx/d,vx/d,vy/d,x,y)
  c.drawImage(r.ink,-wid/2,-len/2,wid,len)
  // A narrow bright core and a broken tail move together in each current.
  if(wid>9&&r.ink===light){
   c.drawImage(light,-wid*.21,-len*.38,wid*.32,len*.7)
   c.drawImage(light,wid*.06,-len*.62,wid*.19,len*.32)
  }
 }
 c.resetTransform()
 for(const p of foam){
  const u=(p.a+time*p.s)%1,alpha=4*u*(1-u),r=p.w*(.62+u)
  c.globalAlpha=.26*alpha
  c.drawImage(mist,p.x-r-u*17,p.y-r*.8-u*30,r*2,r*1.58)
  c.globalAlpha=.60*alpha
  c.drawImage(light,p.x-r,p.y+23+u*16,r*2,2+u*2)
  c.globalAlpha=.77*alpha
  c.drawImage(light,p.x+u*18,p.y-30*alpha,2.3,3)
 }
 c.globalAlpha=1
}
function surface(){
 const c=node('canvas','scc-rapids')
 c.width=BW;c.height=BH;return c
}
function place(c,img){
 if(!c||!img||!img.clientWidth||!img.clientHeight)return
 const w=img.clientWidth,h=img.clientHeight,z=Math.max(w/W,h/H)
 const [ox,oy]=getComputedStyle(img).objectPosition.split(' ').map(k=>parseFloat(k)/100)
 c.style.setProperty('width',BW*z+'px','important')
 c.style.setProperty('height',BH*z+'px','important')
 c.style.transform='translate3d('+(X*z+(w-W*z)*ox)+'px,'+(Y*z+(h-H*z)*oy)+'px,0)'
 c.style.setProperty('left','0','important');c.style.setProperty('top','0','important')
}
function size(){place(layer,picture);place(extra,heroImage)}
const resize=new ResizeObserver(size)
function tick(now){
 if(!running)return
 if(!last||now-last>=31){
  clock+=Math.min((now-last)/1000,.085);last=now
  draw(clock)
  for(const c of [layer,extra])if(c&&c.isConnected){
   const ctx=c.getContext('2d');ctx.globalCompositeOperation='copy';ctx.drawImage(buff,0,0)
  }
 }
 raf=requestAnimationFrame(tick)
}
function stop(){
 running=false;cancelAnimationFrame(raf);last=0
 if(layer)layer.remove()
 layer=null
 clearScene()
}
function clearScene(){
 if(heroImage)resize.unobserve(heroImage)
 decoration?.remove()
 decoration=extra=heroImage=null
}
function teardown(){
 stop()
 if(picture)resize.unobserve(picture)
 backdrop?.remove();backdrop=picture=null
}
function refresh(){
 const hero=root.querySelector('main .hero')
 if(!hero||!['','#home'].includes(location.hash)||contrast.matches||html.classList.contains('sccContrast')||navigator.connection?.saveData){if(backdrop)teardown();return}
 if(!backdrop){
  backdrop=node('div','scc-falls');backdrop.id='scc-falls';backdrop.inert=true
  picture=node('img','');picture.alt='';picture.decoding='async';picture.fetchPriority='low';picture.draggable=false
  picture.onload=()=>{if(backdrop){backdrop.classList.add('loaded');schedule()}}
  picture.src='/scc-study/art/scene0.webp'
  backdrop.append(picture);root.before(backdrop);resize.observe(picture)
 }
 const tone=html.dataset.background||'emerald'
 backdrop.dataset.tone=/white|light/.test(tone)?'light':/purp|violet|lavender|lilac/.test(tone)?'violet':/night|blue|dark/.test(tone)?'night':'green'
 if(!picture.naturalWidth||!backdrop.classList.contains('loaded'))return
 if(reduced.matches||html.classList.contains('sccStill')||hero.querySelector('.controls .lucide-play')){
  if(running||layer)stop()
  return
 }
 const cinema=document.querySelector('dialog.cinema[open]')
 const img=(cinema||hero).querySelector('.sceneImage.image0.ready img')
 if(img!==heroImage||!decoration?.isConnected){
  if(heroImage)clearScene()
  if(img?.naturalWidth){
   heroImage=img
   decoration=node('div','scc-water-window')
   extra=surface();decoration.append(extra)
   img.closest('picture').after(decoration)
   resize.observe(img);place(extra,img)
  }
 }
 if(!layer){layer=surface();backdrop.append(layer);place(layer,picture)}
 if(document.hidden){running=false;cancelAnimationFrame(raf);last=0;return}
 if(!running){init();running=true;raf=requestAnimationFrame(tick)}
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;refresh()})}}
const observer=new MutationObserver(schedule)
observer.observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['class','open','aria-label']})
observer.observe(html,{attributes:true,attributeFilter:['class','data-background']})
for(const query of [reduced,contrast])query.addEventListener('change',schedule)
document.addEventListener('visibilitychange',()=>{if(document.hidden){running=false;cancelAnimationFrame(raf);last=0}else schedule()})
addEventListener('hashchange',schedule);addEventListener('pageshow',schedule)
addEventListener('pagehide',teardown)
root.addEventListener('load',e=>{if(e.target.closest?.('.sceneImage.image0'))schedule()},true)
refresh()
})()
