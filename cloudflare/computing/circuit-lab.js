// School Connect Cambodia — self-contained, bilingual circuit workbench.
// The models are virtual instructional circuits, never instructions for mains wiring.
;(()=>{
'use strict'
const ROUTE='#learn/physical/lab', MOUNT='scc-circuit-workbench', TAU=Math.PI*2
const tr=(lang,en,km)=>lang==='km'?km:en
const MATERIALS={
 copper:{name:['Copper','ស្ពាន់'],rho:1.68e-8,color:'#eea65b',description:['Excellent conductor; used extensively for wires.','ចម្លងអគ្គិសនីបានល្អណាស់ និងប្រើច្រើនសម្រាប់ខ្សែ។']},
 silver:{name:['Silver','ប្រាក់'],rho:1.59e-8,color:'#e4f5ff',description:['Very low resistivity; more expensive than copper.','រេស៊ីស្ទីវីតេទាបខ្លាំង ប៉ុន្តែថ្លៃជាងស្ពាន់។']},
 aluminum:{name:['Aluminum','អាលុយមីញ៉ូម'],rho:2.82e-8,color:'#91b6d1',description:['Good conductor and light metal; higher resistance than copper at equal size.','លោហៈស្រាលចម្លងល្អ ប៉ុន្តែរេស៊ីស្តង់ខ្ពស់ជាងស្ពាន់បើទំហំស្មើគ្នា។']},
 iron:{name:['Iron','ដែក'],rho:9.71e-8,color:'#8ca0aa',description:['Conducts, but with greater resistivity than copper.','ចម្លងបាន ប៉ុន្តែរេស៊ីស្ទីវីតេខ្ពស់ជាងស្ពាន់។']},
 nichrome:{name:['Nichrome alloy','លោហធាតុនីក្រូម'],rho:1.1e-6,color:'#d6b1a3',description:['Relatively high resistance; often used in heating elements.','មានរេស៊ីស្តង់ខ្ពស់ និងប្រើក្នុងធាតុកម្ដៅ។']},
 graphite:{name:['Graphite','ក្រាហ្វីត'],rho:3.5e-5,color:'#737a89',description:['Conductivity varies with grade and direction; this is an illustrative value.','ចរន្តអគ្គិសនីអាស្រ័យលើប្រភេទ និងទិស។ តម្លៃនេះសម្រាប់គំរូសិក្សា។']},
 rubber:{name:['Rubber (insulator)','កៅស៊ូ (អ៊ីសូឡង់)'],rho:null,color:'#48445b',description:['Intact rubber is an insulator in this ideal model; real insulation can fail.','កៅស៊ូពេញលេញជាអ៊ីសូឡង់ក្នុងគំរូនេះ ប៉ុន្តែអ៊ីសូឡង់ពិតអាចខូច។']}
}
const LOADS={
 lamp:{name:['Lamp','អំពូល'],r:24,threshold:0,description:['A resistive lamp turns electrical energy into light and heat. Fixed resistance is a simplification.','អំពូលបម្លែងថាមពលអគ្គិសនីទៅពន្លឺ និងកម្ដៅ។ គំរូប្រើរេស៊ីស្តង់ថេរ។']},
 resistor:{name:['Resistor','រេស៊ីស្ទ័រ'],r:47,threshold:0,description:['A resistor limits current and dissipates electrical energy as heat.','រេស៊ីស្ទ័រកំណត់ចរន្ត និងបំភាយថាមពលជាកម្ដៅ។']},
 led:{name:['LED + resistor','LED និងរេស៊ីស្ទ័រ'],r:220,threshold:2,description:['A light-emitting diode permits forward current and needs a current-limiting resistor. The model uses a fixed 2 V forward drop.','ឌីយ៉ូតបញ្ចេញពន្លឺឱ្យចរន្តទៅមុខ និងត្រូវការរេស៊ីស្ទ័រកំណត់ចរន្ត។ គំរូប៉ាន់ប្រមាណតង់ស្យុង 2 V។']},
 motor:{name:['DC motor','ម៉ូទ័រ DC'],r:30,threshold:0,description:['A motor converts electrical energy to rotation. Its current is approximated using a fixed resistance; real motors develop back EMF.','ម៉ូទ័របម្លែងថាមពលអគ្គិសនីទៅចលនារង្វិល។ គំរូរេស៊ីស្តង់ថេរ មិនគិតកម្លាំងអគ្គិសនីច្រាស។']},
 diode:{name:['Diode + resistor','ឌីយ៉ូត និងរេស៊ីស្ទ័រ'],r:100,threshold:.7,description:['The diode largely blocks reverse current; forward voltage drop is approximated at 0.7 V.','ឌីយ៉ូតរារាំងចរន្តច្រាស។ តង់ស្យុងទៅមុខប៉ាន់ប្រមាណ 0.7 V។']},
 capacitor:{name:['Capacitor + resistor','កុងដង់សាទ័រ និងរេស៊ីស្ទ័រ'],r:100,threshold:0,c:.01,description:['A capacitor stores charge. As it charges through a resistor, DC current decays toward zero.','កុងដង់សាទ័រផ្ទុកបន្ទុក។ ពេលសាកតាមរេស៊ីស្ទ័រ ចរន្ត DC ថយចុះទៅសូន្យ។']}
}
const DEFAULT={mode:'dc',v:6,material:'copper',coated:true,load:'lamp',closed:true,reverse:false,inductance:100,frequency:50,wave:'ac',ratio:1,transformWave:'ac',scenario:'intact'}
const fmt=(v,d=3)=>Number.isFinite(v)?Number(v.toFixed(d)).toString():'∞'
const resistance=key=>MATERIALS[key].rho===null?Infinity:MATERIALS[key].rho*2/1e-7
function dcModel(s,time=0){
 const w=resistance(s.material),l=LOADS[s.load],r=w+l.r,blocked=!s.closed||!Number.isFinite(r)||Boolean(s.reverse&&l.threshold)||s.v<=l.threshold
 const start=blocked?0:(s.v-l.threshold)/r
 const tau=l.c&&Number.isFinite(r)?r*l.c:0
 const decay=l.c&&tau>0?Math.exp(-Math.max(0,time)/tau):1
 const current=start*decay,capV=l.c&&!blocked?s.v*(1-decay):0
 return {w,r,current,start,capV,tau,blocked,power:current*current*l.r,wirePower:current*current*(Number.isFinite(w)?w:0)}
}
function inductorModel(s,time=0){
 const r=24,l=s.inductance/1000,x=TAU*s.frequency*l,tau=l/r
 const ac=s.wave==='ac',phase=Math.atan2(x,r),i=ac?6/Math.hypot(r,x):.25*(1-Math.exp(-Math.max(time,0)/tau))
 return {i,r,l,x:ac?x:0,phase:ac?phase:0,tau,ac}
}
function transformerModel(s){return {primary:6,secondary:s.transformWave==='ac'?6*s.ratio:0,ratio:s.ratio,ac:s.transformWave==='ac'}}
const styles=`
:host{display:block;contain:content;min-width:0;max-width:1200px;margin:12px auto 24px;color:#eff8ff;font:15px/1.57 system-ui,"Noto Sans Khmer",sans-serif;--mint:#6df0cc;--gold:#ffda86;--line:#2e5970}
*{box-sizing:border-box;min-width:0}section{color:inherit}a{color:#93e8ff;text-underline-offset:3px}button,select{font:inherit;color:inherit;cursor:pointer;min-height:44px;border:1px solid #527080;border-radius:11px;background:#18374c;padding:9px 12px}button:hover,select:hover{border-color:#79efd7}button[aria-pressed=true],button.active{background:#5ce6c3;color:#052e31;border-color:#5ce6c3;font-weight:750}button:focus-visible,select:focus-visible,canvas:focus-visible,summary:focus-visible,a:focus-visible{outline:3px solid #ffda86;outline-offset:2px}button:disabled{opacity:.6;cursor:default}h1,h2,h3,p{margin:0}h1{font-size:clamp(27px,4vw,42px);font-weight:850;line-height:1.17;letter-spacing:-.025em;text-wrap:balance}h2{font-size:clamp(19px,2.6vw,26px);line-height:1.25}h3{font-size:16px}p{margin-top:8px}small{color:#bfd2df;line-height:1.4}strong{color:#eaf9ff}.cwb{background:radial-gradient(ellipse at 92% 0%,#264d596b,transparent 40%),linear-gradient(150deg,#0b2336,#081925);border:1px solid #3e776e;border-radius:24px;overflow:hidden;padding:clamp(13px,2.7vw,30px);box-shadow:0 14px 38px #001d2766}
.title{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:18px}.title p{max-width:720px;color:#c5deea}.back{display:inline-flex;align-items:center;font-size:13px;text-decoration:none;color:var(--mint);font-weight:750;margin-bottom:8px}.modebar{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin-bottom:14px}.modebar button{display:flex;gap:8px;align-items:center;justify-content:center;font-size:14px;text-align:center;min-height:55px;border-radius:14px}.modebar .mini{font-size:19px;line-height:1}.layout{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(248px,1fr);gap:15px;align-items:start}.model{border:1px solid #325a72;border-radius:17px;overflow:hidden;background:#071625;position:relative}.modelhead{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;font-size:12px;color:#b2d1e6;border-bottom:1px solid #20374b}.modelhead b{color:#88f1cd}canvas{display:block;width:100%;aspect-ratio:1.44;touch-action:pan-y;cursor:grab;background:#08182a}canvas:active{cursor:grabbing}.modeltools{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px;padding:8px}.modeltools button{padding:6px 10px;min-width:39px;min-height:38px;font-size:13px}.legend{display:flex;flex-wrap:wrap;gap:9px 14px;padding:10px 12px;border-top:1px solid #25465c;color:#c0dbee;font-size:12px}.legend span{display:inline-flex;align-items:center;gap:6px}.dot{width:10px;height:10px;border-radius:50%;background:var(--dot);box-shadow:0 0 7px var(--dot)}.modelnote{font-size:12px;margin:0;padding:0 12px 12px;color:#b8cee0}
.controls{background:#102c3d;border:1px solid #32576d;border-radius:17px;padding:13px;display:grid;gap:10px}.controls h2{font-size:18px;color:#e2fff6;margin:0}.control{display:grid;gap:5px}.control label{font-size:13px;color:#bfe1e9;font-weight:680}.control select{width:100%;font-size:14px}.toggle{display:grid;grid-template-columns:1fr 1fr;gap:6px}.toggle button{font-size:13px;padding:8px 7px}.control .hint{font-size:12px;color:#b8ced9}.control .group{font-size:13px;color:#c6dbe4}.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-top:13px}.stat{background:#123043;border:1px solid #376075;border-radius:13px;padding:10px 11px}.stat small{display:block}.stat output{font-size:clamp(17px,2.3vw,24px);color:var(--gold);font-weight:800;display:block;font-variant-numeric:tabular-nums}.stat:nth-child(2) output{color:#90f9d9}.status{display:flex;align-items:flex-start;gap:8px;background:#10374a;border-left:3px solid #8af7d2;padding:10px 12px;border-radius:10px;margin-top:10px;color:#e4f6ff}.status.warn{border-left-color:#ffbd71;background:#4a2928}.status b{display:block}.desc{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}.card{border-radius:14px;border:1px solid #2e5268;background:#102a3b;padding:14px}.card h3{color:var(--mint)}.formula{margin:9px 0;color:var(--gold);font:650 18px/1.4 system-ui}.compare{margin:13px 0 0}.comparehead{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;color:#cff5ef;font-weight:700}.bars{display:grid;gap:5px;margin-top:8px}.barRow{display:grid;grid-template-columns:minmax(74px,1fr) 2fr minmax(58px,.9fr);gap:8px;align-items:center;font-size:12px;color:#d9ebef}.barTrack{height:8px;background:#293e4e;border-radius:10px;overflow:hidden}.barTrack i{display:block;height:100%;background:var(--c);border-radius:10px}.barRow.current{font-weight:800;color:var(--gold)}.warning{display:block;border:1px solid #ed9d5f;background:#422b24;border-radius:13px;padding:13px;color:#ffe9d0}.warning h3{color:#ffd18b}.safetygrid{display:grid;gap:9px;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:12px}.safetygrid .card{border-top:3px solid var(--c)}.safetygrid .card h3{color:var(--c)}.safetylist{margin:10px 0 0;padding-left:20px}.safetylist li{margin:7px 0}.check{margin-top:15px;border:1px solid #395d6b;padding:12px;border-radius:14px;background:#102a3d}.check p{margin:5px 0 8px}.checks{display:flex;gap:7px;flex-wrap:wrap}.checks button{flex:1;min-width:120px;text-align:left}.feedback{display:block;margin-top:8px;color:#9df9d1;min-height:1.5em}.foot{margin:16px 0 0;border-top:1px solid #335565;padding-top:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:11px}.sources{font-size:12px;color:#bed6e0}.sources a{display:inline-block;margin:0 8px 0 0}.legacy{background:#0f322e;color:#c8f6e7}
@media(max-width:800px){.layout{grid-template-columns:1fr}.controls{grid-template-columns:1fr 1fr}.controls h2{grid-column:1/-1}.controls .wide{grid-column:1/-1}.desc{grid-template-columns:1fr}.safetygrid{grid-template-columns:1fr}.title{display:block}.modebar{grid-template-columns:1fr 1fr}canvas{aspect-ratio:1.36}.modeltools{gap:4px}.stats{gap:5px}.stat{padding:8px}.stat small{font-size:11px}.modelhead{font-size:11px}.cwb{border-radius:18px}.title p{font-size:14px}}
@media(max-width:375px){.controls{grid-template-columns:1fr}.controls h2,.controls .wide{grid-column:auto}.modeltools button{padding:6px 8px}.stats{grid-template-columns:1fr 1fr}.modebar button{font-size:13px}}

.viewbar{display:flex;gap:6px;align-items:stretch;padding:9px 10px 0;flex-wrap:wrap}
.viewbar button{flex:1 1 auto;padding:7px 10px;min-height:40px;font-size:14px}
.viewbar button[data-view=labels]{flex:0 1 auto;background:transparent;color:#b9d7e5;border-color:#3c5d72}
.viewbar button[data-view=labels][aria-pressed=true]{color:#89efcf;font-weight:650}
.inspector{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;gap:8px;padding:10px 12px 0}
.inspector select{width:100%;font-weight:700;background:#143b4b;color:#fff;font-size:16px}
.inspector button{font-size:21px;padding:0}
.partnote{padding:11px 16px 16px;color:#d7ecf3;font-size:15px;border-top:1px solid #2a5063;margin:0}
.partnote b{color:#89f0cd}
[hidden]{display:none!important}
.model canvas{height:auto;aspect-ratio:960/665}
@media(max-width:480px){.viewbar{gap:4px;padding:7px 6px 0}.viewbar button{font-size:12px;padding:6px}.inspector{padding:9px 6px 0;gap:4px}.modeltools button{min-height:40px}.modelhead{flex-wrap:wrap}.modeltools{padding:6px}.stat output{overflow-wrap:anywhere}.controls .control select{max-width:100%}.modelnote{font-size:13px}.toggle{flex-wrap:wrap}.title p{font-size:14px}}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
`
const pad=(v,min,max)=>Math.max(min,Math.min(max,v)), mix=(a,b,t)=>a+(b-a)*t
const V=(x,y,z=.36)=>[x,y,z]
function interp(a,b,t){return a.map((x,i)=>mix(x,b[i],t))}
function length(p,q){return Math.hypot(...p.map((x,i)=>x-q[i]))}
function along(path,frac){const lengths=path.slice(1).map((p,i)=>length(p,path[i])),total=lengths.reduce((a,b)=>a+b,0);let t=((frac%1+1)%1)*total;for(let i=0;i<lengths.length;i++){if(t<=lengths[i])return interp(path[i],path[i+1],t/(lengths[i]||1));t-=lengths[i]}return path.at(-1)}
// Parts are assembled in three dimensions. Axial surfaces use the projected
// ellipse at each end of a section, so the rings move with the viewing angle.
const GOLD='#efb968',CYAN='#71e5ff',GREEN='#7cebc0',RED='#ff9883',STEEL='#d5e3ef',VIOLET='#ce9bff'
const metals={
 nickel:['#495365','#a2b2be','#f6ffff','#c3cfd6','#828b95','#4c5461','#abbcca'],
 brass:['#73431a','#ce8934','#fff1af','#e8aa45','#a86120','#673a14','#f2b64a'],
 copper:['#6f280e','#de6e23','#ffe39c','#fa8838','#b74812','#6d240d','#ed8432'],
 enamel:['#581f09','#bb4518','#ffae65','#e66722','#962d0c','#4d1405','#d35520'],
 ceramic:['#9b683e','#e3b46d','#ffe6b0','#f6cf91','#d69954','#92663e','#dea262'],
 black:['#090e1a','#2d3946','#54636f','#202d3a','#111a25','#080f19','#283747'],
 teal:['#013847','#007688','#45c1c9','#148b9a','#065265','#002837','#156270'],
 blue:['#10274e','#214e96','#69aeed','#296cbc','#113575','#0b2044','#245e95'],
 red:['#831f16','#dc4034','#ff9585','#e14c39','#ac2c22','#75170f','#e36341'],
 ivory:['#585e69','#c7d0d9','#fff','#eef3ed','#adb9b8','#7b888e','#e2e4df'],
 glass:['#b8eafa9c','#92ccde42','#eeffffb5','#c1deed27','#abd2e934','#76a8c068','#e6ffffb2']
}
function projectScene(canvas,camera,objects,lang){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,macro=camera.macro
 const cs=Math.cos(camera.yaw),sn=Math.sin(camera.yaw),sp=Math.sin(camera.pitch),cp=Math.cos(camera.pitch)
 const view=[sn*cp,cs*cp,sp]
 const boardHeight=Math.max(7.26,(9.6*Math.abs(sn)+5.47*Math.abs(cs))*sp+2.1*cp)
 const closeHeight=macro?Math.max(macro.height,macro.span*.90*Math.abs(sn)*sp):0
 const scale=Math.min(w/(macro?.span||10.65),h/(closeHeight||boardHeight))*camera.zoom
 const mid=macro?.center||[0,0,.49],P=p=>{const x=p[0]-mid[0],y=p[1]-mid[1],z=p[2]-mid[2],v=x*sn+y*cs;return [w*.5+(x*cs-y*sn)*scale,h*.50+(v*sp-z*cp)*scale,(v*cp+z*sp)]}
 const {abs,sin,cos,PI}=Math,paints=[],notes=[]
 function layer(d,fn){paints.push([d,fn])}
 function path(q,close=false){c.beginPath();q.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath()}
 function poly(ps,color,stroke,width=1){path(ps.map(P),true);c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
 function grad(x,y,u,v,colors){const m=c.createLinearGradient(x,y,u,v);colors.forEach((a,i)=>m.addColorStop(i/(colors.length-1),a));return m}
 function tint(s,f){const n=parseInt(s.slice(1),16);return 'rgb('+[n>>16&255,n>>8&255,n&255].map(a=>Math.round(pad(a*f,0,255))).join(',')+')'}
 const palette=name=>metals[name]||[.48,.85,1.27,1.04,.85,.55,.95].map(f=>tint(name,f))
 function oval(x,y,rx,ry,fill,edge,sw=1){
  c.beginPath();c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),0,0,TAU);c.fillStyle=fill;c.fill()
  if(edge){c.lineWidth=sw;c.strokeStyle=edge;c.stroke()}
 }
 function ink(x,y,text,size,color='white',limit=999,weight=700){
  c.fillStyle=color;c.font=(weight>=800?'900':'bold')+' '+size+'px "DejaVu Sans", sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y,limit)
 }
 function sheen(p,r,color,alpha=1){
  let [x,y]=P(p),rr=r*scale,g=c.createRadialGradient(x,y,0,x,y,rr)
  g.addColorStop(0,color);g.addColorStop(1,color+'00');c.save();c.globalAlpha=alpha;oval(x,y,rr,rr,g);c.restore()
 }
 function sphere(p,r,color,lit=false){
  const [x,y]=P(p),q=scale*r,gl=c.createRadialGradient(x-q*.32,y-q*.44,0,x,y,q)
  gl.addColorStop(0,'#fff');gl.addColorStop(.34,color);gl.addColorStop(1,tint(color,.55))
  if(lit)sheen(p,r*2.75,color,.36);oval(x,y,q,q,gl)
 }
 function shadow(p,rx,ry,alpha=.62){
  const [x,y]=P(V(p[0]+.04,p[1]+.08,.005));c.save();c.translate(x,y);c.scale(1,sp);c.rotate(camera.yaw);c.scale(scale*rx,scale*ry)
  const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#00050b');g.addColorStop(.56,'#000812bb');g.addColorStop(1,'#00050b00');c.globalAlpha=alpha;oval(0,0,1,1,g);c.restore()
 }
 function wire(ps,material,width=.09,soft=false){
  if(ps.length<2)return
  const q=ps.map(P),d=Math.max(.7,scale*width),cols=palette(material)
  c.save();c.lineCap='round';c.lineJoin='round'
  for(const [shift,f,col] of soft?[[0,1,material]]:[[.08,1.07,cols[0]],[0,.84,cols[4]],[-.10,.62,cols[1]],[-.21,.25,cols[2]]]){
   path(q.map(([x,y])=>[x,y+d*shift]));c.strokeStyle=col;c.lineWidth=Math.max(.5,d*f);c.stroke()
  }
  c.restore()
 }
 // Axial coordinates use a physical length, radius and a material profile.
 function axis(a,b){
  let [x,y,z]=P(a),[u,v,d]=P(b),L=length(a,b)||1,side=Math.hypot(u-x,v-y),angle=Math.atan2(v-y,u-x),tilt=pad((d-z)/L,-1,1)
  return {x,y,angle,tilt,L,side,foreshorten:side/(L*scale)}
 }
 function lathe(a,b,sections,decorate){
  const {x,y,angle,tilt,L,side,foreshorten}=axis(a,b),dir=tilt>=0?1:-1,k=abs(tilt),seq=dir>0?sections:sections.slice().reverse()
  c.save();c.translate(x,y);c.rotate(angle)
  const cap=(u,r,col)=>{if(k<.007)return;const q=palette(col);oval(u,0,k*r,r,grad(u,-r,u,r,[q[1],q[3],q[4],q[5]]),q[0],.55)}
  let prev=0;for(const section of seq){
   let [lo,hi,r1,r2,col]=section
   if(dir<0){[lo,hi]=[hi,lo];[r1,r2]=[r2,r1]}
   const u=lo/L*side,v=hi/L*side,r=r1*scale,t=r2*scale,big=Math.max(r,t)
   if(r>prev+.01)cap(u,r,col);prev=t;const colors=palette(col),fill=grad(0,-big,0,big,colors)
   c.beginPath();c.moveTo(u,-r);c.lineTo(v,-t)
   if(k>.001)c.ellipse(v,0,k*t,t,0,-PI/2,PI/2,dir>0);else c.lineTo(v,t)
   c.lineTo(u,r)
   if(k>.001)c.ellipse(u,0,k*r,r,0,PI/2,-PI/2,dir<0);else c.lineTo(u,-r)
   c.closePath();c.fillStyle=fill;c.fill();c.lineWidth=.65;c.strokeStyle=fill;c.stroke()
   cap(v,t,col)
  }
  if(decorate)decorate(c,scale,foreshorten,tilt,side)
  c.restore()
 }
 function tube(a,b,r,mat){lathe(a,b,[[0,length(a,b),r,r,mat]])}
 function post(x,y,z,r,mat){tube(V(x,y,.04),V(x,y,z),r,mat)}
 function plane(p,draw){
  const [x,y]=P(p);c.save();c.translate(x,y);c.transform(cs*scale,sn*sp*scale,-sn*scale,cs*sp*scale,0,0);draw();c.restore()
 }
 function screw(x,y,z,r=.09){
  tube(V(x,y,z-.035),V(x,y,z),r,'nickel')
  plane(V(x,y,z+.001),()=>{oval(0,0,r*.88,r*.88,grad(0,-r,0,r,['#f3ffff','#778699']));c.rotate(-.48);c.fillStyle='#39414e';c.fillRect(-r*.69,-r*.12,r*1.38,r*.24);c.fillRect(-r*.10,-r*.55,r*.2,r*1.1)})
 }
 // Slightly rounded housings are reserved for real molded equipment.
 function casing(p,sx,sy,sz,color,corner=.1){
  const [x,y,z]=p,rr=Math.min(sx/2,sy/2,corner),ring=[]
  for(let j=0;j<4;j++)for(let i=0;i<=5;i++){let a=(j+i/5)*PI/2;ring.push([x+Math.sign(cos((j+.5)*PI/2))*(sx/2-rr)+rr*cos(a),y+Math.sign(sin((j+.5)*PI/2))*(sy/2-rr)+rr*sin(a)])}
  const top=ring.map(([u,v])=>V(u,v,z+sz/2)),bottom=ring.map(([u,v])=>V(u,v,z-sz/2))
  const q=palette(color)
  for(let i=0;i<ring.length;i++){const j=(i+1)%ring.length,dx=ring[j][0]-ring[i][0],dy=ring[j][1]-ring[i][1]
   if(dy*view[0]-dx*view[1]<-1e-6)continue
   const dot=pad((dx*.6-dy*.4)/(Math.hypot(dx,dy)||1),-1,1)
   const shade=tint(q[3],.58+.31*dot)
   poly([bottom[i],bottom[j],top[j],top[i]],shade,shade,.65)
  }
  let [px,py]=P(top[0]),[tx,ty]=P(top[Math.floor(top.length/2)]);poly(top,grad(tx,ty,px,py,[q[2],q[3],q[4]]),q[1],1)
 }
 function label(p,title,color=STEEL,below=false){if(camera.labels!==false&&!macro)notes.push([P(p),title,color,below])}
 function flow(ps,shift,count,color=CYAN,stop=false){
  if(macro)return
  const q=ps.slice(1).map((v,i)=>length(ps[i],v)),dist=q.reduce((a,b)=>a+b,0)
  for(let i=0;i<count;i++){
   let s=(((i/count+(stop?0:shift))%1+1)%1)*dist,j=0
   while(j<q.length-1&&s>q[j])s-=q[j++]
   const p=interp(ps[j],ps[j+1],s/(q[j]||1))
   sphere(p,.073,stop?'#7c9eb4':color,!stop)
  }
 }
 const backdrop=c.createRadialGradient(w*.41,h*.34,0,w*.5,h*.52,w*.73)
 backdrop.addColorStop(0,'#21435a');backdrop.addColorStop(.63,'#0a2134');backdrop.addColorStop(1,'#050f1e');c.fillStyle=backdrop;c.fillRect(0,0,w,h)
 if(!macro){
  const edge=[V(-4.72,-2.66,0),V(4.72,-2.66,0),V(4.72,2.66,0),V(-4.72,2.66,0)]
  c.save();c.shadowColor='#020911';c.shadowBlur=scale*.17;c.shadowOffsetY=scale*.14
  poly(edge.map(([x,y])=>V(x,y,-.14)),'#061a23','#23485b',2);c.restore()
  poly(edge,grad(0,0,w,h,['#144454','#103745','#0b2637']),'#39818b',1.5)
  plane(V(0,0,0),()=>{for(let x=-4.4;x<=4.41;x+=.4)for(let y=-2.4;y<=2.41;y+=.4)oval(x,y,.017,.017,'#6fabb45c')})
  for(const x of [-4.38,4.38])for(const y of [-2.32,2.32]){post(x,y,.045,.165,'brass');screw(x,y,.095,.11)}
 }
 const api={c,P,scale,view,cs,sn,cp,sp,layer,wire,ink,tube,lathe,post,sphere,sheen,oval,grad,shadow,plane,poly,casing,screw,label,flow,macro}
 objects(api)
 paints.sort((a,b)=>a[0]-b[0]).forEach(([,draw])=>{c.save();draw();c.restore()})
 const used=[],fs=pad(12*w/(canvas.clientWidth||550),19,32)
 c.font='bold '+fs+'px "DejaVu Sans", "Noto Sans Khmer",sans-serif';c.textBaseline='middle';c.textAlign='center'
 for(const [[x,y],name,col,below] of notes){
  const tw=Math.min(w-20,c.measureText(name).width+fs*1.04),th=fs*1.73
  let px=pad(x-tw/2,8,w-tw-8),py=0
  for(const offset of (below?[.52,-1.6,1.7,-2.7]:[-1.6,.52,-2.7,1.7])){
   py=pad(y+offset*th,7,h-th-7)
   if(!used.some(t=>px<t.x+t.w+6&&px+tw+6>t.x&&py<t.y+th+5&&py+th+5>t.y))break
  }
  used.push({x:px,y:py,w:tw});c.strokeStyle=col+'88';c.lineWidth=1.5
  path([[x,y],[pad(x,px+4,px+tw-4),py+(py<y?th:0)]]);c.stroke()
  c.fillStyle='#071927f2';c.strokeStyle=col+'88';c.beginPath();c.roundRect(px,py,tw,th,th*.28);c.fill();c.stroke()
  c.fillStyle=col;c.fillText(name,px+tw*.5,py+th*.5,tw-9)
 }
}
// The markings are part of the model. The last ring on each resistor is gold.
const bandCodes={24:['#ca2216','#f7ca16','#161823'],47:['#ffd114','#8842a5','#17151a'],100:['#723815','#141417','#723815'],220:['#c3261a','#c3261a','#713417']}
function resistor(g,a,b,value,size=1){
 const form=[[0,.10,.15,.225],[.10,.25,.225,.225],[.25,.36,.225,.184],[.36,1.32,.184,.184],[1.32,1.43,.184,.225],[1.43,1.58,.225,.225],[1.58,1.68,.225,.15]]
 const bands=[...bandCodes[value],'brass'],steps=[]
 const stock=form.flatMap(([u,v,r,t],i)=>i===3?[[u,.43,r,r],[.43,.54,r,r,bands[1]],[.54,.78,r,r],[.78,.89,r,r,bands[2]],[.89,1.32,r,r]]:[[u,v,r,t,i===1?bands[0]:i===5?bands[3]:null]])
 for(const [u,v,r,t,m] of stock)steps.push([u*size,v*size,r*size,t*size,m||'ceramic'])
 g.wire([a,b],'nickel',.062*size)
 const offset=.84*size/length(a,b)
 g.lathe(interp(a,b,.5-offset),interp(a,b,.5+offset),steps)
}
function battery(g,x,y,z,volts,vertical=false){
 const u=t=>vertical?V(x,y+t,z):V(x+t,y,z)
 const a=u(-1.42),b=u(1.42)
 g.lathe(a,b,[
 [0,.055,.29,.33,'nickel'],[.055,.10,.35,.40,'black'],[.10,.14,.408,.416,'nickel'],
 [.14,.21,.42,.42,'black'],[.21,.24,.42,.42,'teal'],[.24,1.84,.42,.42,'black'],
 [1.84,1.88,.42,.42,'nickel'],[1.88,2.52,.42,.42,'copper'],[2.52,2.58,.416,.386,'copper'],
 [2.58,2.62,.389,.388,'nickel'],[2.62,2.64,.344,.344,'black'],[2.64,2.7,.214,.20,'nickel'],[2.70,2.81,.195,.195,'nickel'],[2.81,2.84,.195,.165,'nickel']
 ],(c,k,f,t)=>{
  if(f<.34)return
  g.ink(.44*k*f,0,'−',.31*k,'#fff',.23*k*f)
  g.ink(1.14*k*f,-.024*k,'BATTERY',.211*k,'#ffffff',1.04*k*f,900)
  g.ink(1.14*k*f,.18*k,volts+' V   •   DC',.115*k,'#8ce9da',.89*k*f)
  g.ink(2.20*k*f,0,'+',.43*k,'#fff',.35*k*f,900)
 })
}
function capacitor(g,x,y,foot=.27){
 const base=V(x,y,foot),at=z=>V(x,y,foot+z)
 for(const i of [-1,1])g.wire(g.macro?[V(x+i*.235,y,i<0?.21:.035),V(x+i*.235,y,foot+.22)]:[V(x+i*.6,y,.19),V(x+i*.235,y,.19),V(x+i*.235,y,foot+.22)],'nickel',.069)
 g.lathe(base,at(1.57),[[0,.10,.42,.44,'black'],[.1,.15,.444,.456,'nickel'],[.15,.23,.456,.456,'blue'],[.23,.28,.456,.425,'blue'],[.28,.33,.425,.456,'blue'],[.33,1.47,.456,.456,'blue'],[1.47,1.51,.455,.43,'blue'],[1.51,1.54,.43,.401,'black'],[1.54,1.57,.396,.396,'nickel']])
 // The printed minus stripe is fixed to the same side as the negative lead.
 const arc=(a,z,r=.46)=>V(x+r*Math.cos(a),y+r*Math.sin(a),foot+z)
 const angle=Math.PI-.47
 for(let i=-6;i<6;i++){
  const a=angle+i*.064,b=a+.064
  if(Math.cos(a)*g.view[0]+Math.sin(a)*g.view[1]>.025)g.poly([arc(a,.33),arc(b,.33),arc(b,1.46),arc(a,1.46)],'#e2eef1','#e2eef1',.6)
 }
 if(Math.cos(angle)*g.view[0]+Math.sin(angle)*g.view[1]>.18){
  for(const z of [.51,.85,1.19])g.wire([arc(angle-.134,z),arc(angle+.134,z)],'#26456e',.042,true)
 }
 const [cx,cy]=g.P(at(.87))
 if(g.cp>.43&&Math.cos(angle)*g.view[0]+Math.sin(angle)*g.view[1]<.67){g.ink(cx+.075*g.scale,cy-.08*g.scale,'10000',.144*g.scale,'#f0ffff',.54*g.scale);g.ink(cx+.075*g.scale,cy+.093*g.scale,'µF  16V',.116*g.scale,'#e6f5ff',.52*g.scale)}
 g.plane(at(1.579),()=>{
  g.oval(0,0,.385,.385,g.grad(-.31,-.2,.36,.24,['#8095a2','#eef9fd','#a8b7c1','#e5eff7']),'#f1ffff',.012)
  for(let i=0;i<3;i++){g.c.rotate(TAU3);g.c.fillStyle='#758493';g.c.fillRect(-.013,0,.026,.298);g.c.fillStyle='#faffff';g.c.fillRect(.014,0,.009,.298)}
 })
}
const TAU3=TAU/3
function fuse(g,x,y,z){
 const p=t=>V(x+t,y,z)
 g.wire([p(-.69),p(-.28),V(x-.08,y,z+.035),V(x+.14,y,z-.025),p(.30),p(.69)],'nickel',.042)
 g.tube(p(-.44),p(.44),.169,'glass')
 for(const side of [-1,1]){
  g.tube(p(side*.39),p(side*.65),.19,'nickel');g.tube(p(side*.42),p(side*.455),.196,'nickel')
  g.tube(p(side*.63),p(side*.68),.156,'brass')
 }
}
function toggleSwitch(g,x,y,closed){
 g.casing(V(x,y,.28),.91,1.12,.42,'black',.15)
 for(const j of [-1,1]){g.post(x,y+j*.59,.32,.106,'brass');g.screw(x,y+j*.59,.35,.087)}
 g.tube(V(x,y,.485),V(x,y,.56),.39,'nickel');g.tube(V(x,y,.555),V(x,y,.608),.301,'black')
 const pos=closed?-.30:.30,a=V(x,y,.55),b=V(x,y+pos,1.27)
 g.sphere(a,.232,'#a8b5bf');g.tube(a,b,.088,'nickel')
 g.tube(interp(a,b,.51),b,.13,closed?'teal':'red');g.sphere(b,.13,closed?'#43dfb7':'#df4c38')
}
function ammeter(g,x,y,mA){
 g.post(x,y,.4,.62,'black');g.tube(V(x,y,.4),V(x,y,.444),.60,'nickel');g.tube(V(x,y,.444),V(x,y,.49),.555,'black')
 g.plane(V(x,y,.505),()=>{
  const c=g.c
  g.oval(0,0,.50,.50,g.grad(0,-.5,0,.5,['#c5d1cc','#fffdee','#dae5df']),'#9daca6',.017)
  for(let i=0;i<=20;i++){
   c.save();c.translate(0,.17);c.rotate(-.94+i*.094);c.fillStyle=i>17?'#c3372d':'#193849';c.fillRect(-.009,-.54,.018,i%5===0?.106:.051);c.restore()
  }
  g.ink(0,-.127,'mA',.126,'#1c3644',.35,850);g.ink(0,.315,'0 – 500',.078,'#2a454d',.6)
  const a=-.94+1.88*pad(mA/500,0,1)
  c.save();c.translate(0,.17);c.rotate(a);c.fillStyle='#db3928';c.fillRect(-.014,-.52,.028,.59);c.restore()
  g.oval(0,.17,.048,.048,'#132b36')
 })
}
function bulb(g,x,y,lit,intensity=1){
 const p=z=>V(x,y,z)
 g.post(x,y,.21,.425,'black');g.tube(p(.21),p(.27),.384,'brass');g.tube(p(.27),p(.56),.29,'nickel')
 for(let i=0;i<4;i++)g.tube(p(.29+i*.079),p(.327+i*.079),.32,'brass')
 const white=lit?'#fff3b3':'#8da7b4',hot=lit?'#ffdf78':'#8395a8'
 for(const i of [-1,1])g.wire([V(x+i*.048,y,.56),V(x+i*.12,y,1.03),V(x+i*.24,y,1.12)],'nickel',.028)
 const fil=Array.from({length:41},(_,i)=>V(x-.24+i*.012,y+.021*Math.sin(i*1.41),1.11+.038*Math.cos(i*1.41)-.07*Math.sin(Math.PI*i/40)))
 if(lit){g.sheen(p(1.14),1.13,'#ffb322',.34*intensity);g.sheen(p(1.1),.54,'#ffce52',.73*intensity)}
 g.wire(fil,hot,.048,true);g.wire(fil,white,.023,true)
 const [sx,sy]=g.P(p(1.13)),r=.535*g.scale,c=g.c
 const [bx,by]=g.P(p(.58)),nearlyTop=g.cp<.62
 c.save()
 if(!nearlyTop){
 c.beginPath();c.moveTo(bx-.24*g.scale,by);c.bezierCurveTo(bx-.24*g.scale,by-.28*g.scale,sx-r,sy+r*.78,sx-r,sy);c.arc(sx,sy,r,Math.PI,TAU)
 c.bezierCurveTo(sx+r,sy+r*.78,bx+.24*g.scale,by-.28*g.scale,bx+.24*g.scale,by);c.closePath()
 }else{c.beginPath();c.arc(sx,sy,r,0,TAU)}
 const glass=c.createRadialGradient(sx-.14*r,sy-.18*r,r*.15,sx,sy,r)
 glass.addColorStop(0,lit?'#ffeb9e29':'#bddbed1a');glass.addColorStop(.78,lit?'#ffbc4250':'#bbdced34');glass.addColorStop(1,lit?'#fff6c299':'#b6dce09a')
 c.fillStyle=glass;c.fill();c.lineWidth=.021*g.scale;c.strokeStyle=lit?'#ffe5a6':'#ceeafb';c.stroke()
 c.beginPath();c.arc(sx,sy,r*.81,3.65,4.65);c.strokeStyle='#ffffffcc';c.lineCap='round';c.lineWidth=.068*g.scale;c.stroke()
 c.beginPath();c.arc(sx,sy,r*.88,.18,.65);c.lineWidth=.022*g.scale;c.stroke();c.restore()
}
function diode(g,x,y,z,reverse){
 const dir=reverse?-1:1,a=t=>V(x+t*dir,y,z)
 g.wire([a(-.78),a(.78)],'nickel',.066)
 g.lathe(a(-.48),a(.48),[[0,.07,.13,.182,'black'],[.07,.138,.182,.182,'black'],[.138,.254,.183,.183,'ivory'],[.254,.898,.182,.182,'black'],[.898,.96,.182,.13,'black']],(c,k,f)=>{if(f>.4){if(reverse){c.translate(.58*k*f,0);c.rotate(Math.PI);g.ink(0,0,'4007',.125*k,'#f4f6ed',.46*k*f)}else g.ink(.58*k*f,0,'4007',.125*k,'#f4f6ed',.46*k*f)}})
}
function led(g,x,y,lit,reverse){
 const z=g.macro?.84:.44,dir=reverse?-1:1
 for(const side of [-1,1]){
  const i=side*dir,p=V(x+i*.146,y,z+.49)
  g.wire(g.macro?[V(x+i*.146,y,side===-1?.21:.035),p]:[V(x+i*.7,y,.19),V(x+i*.146,y,.19),p],'nickel',.066)
  if(side<0)g.casing(V(x+i*.106,y,z+.38),.19,.12,.24,'nickel',.02)
 }
 const at=u=>V(x,y,u)
 if(lit)g.sheen(at(z+.54),.96,'#31ff9c',.62)
 g.tube(at(z),at(z+.10),.406,lit?'#18bd7e':'#165b52')
 g.sphere(at(z+.50),.085,lit?'#deffae':'#c5e9de',lit)
 const [sx,sy]=g.P(at(z+.64)),[bx,by]=g.P(at(z+.10)),r=.344*g.scale,c=g.c
 c.beginPath();c.moveTo(sx-r,by);c.lineTo(sx-r,sy);c.arc(sx,sy,r,Math.PI,TAU);c.lineTo(sx+r,by);c.ellipse(bx,by,r,r*g.sp,0,0,Math.PI);c.closePath()
 c.fillStyle=g.grad(sx-r,0,sx+r,0,lit?['#1cbb83d9','#caffdfbb','#47ffada6','#0daa7acc']:['#0d574ec9','#80e3bbb0','#238a7199','#0a4b41ca']);c.fill();c.strokeStyle=lit?'#94ffda':'#52b198';c.lineWidth=.018*g.scale;c.stroke()
 g.oval(sx-r*.41,sy-r*.52,.113*r,.27*r,'#ffffffb5')
}
function motor(g,x,y,z,time,current){
 const at=t=>V(x+t,y,z)
 g.lathe(at(-.99),at(.65),[[0,.12,.31,.31,'black'],[.12,.26,.44,.44,'red'],[.26,.31,.45,.48,'nickel'],[.31,1.48,.48,.48,'nickel'],[1.48,1.58,.48,.418,'nickel'],[1.58,1.64,.27,.27,'black']],(c,k,f,t)=>{
  for(const pos of [.38,.54,1.19,1.35]){c.fillStyle='#192431';c.beginPath();c.roundRect(pos*k*f,-k*.15,.079*k*f,.29*k,.035*k);c.fill()}
 })
 g.tube(at(.65),at(1.13),.087,'brass')
 for(let i=0;i<3;i++){
  const a=time*7*pad(current*5,0,1)+TAU3*i
  const p=(r,t,d)=>V(x+.99+d,y+r*Math.cos(a+t),z+r*Math.sin(a+t))
  g.poly([p(.06,-.5,0),p(.56,-.3,-.05),p(.59,-.17,.01),p(.56,.27,.07),p(.39,.4,.08),p(.07,.4,0)],'#1fa8aa','#74e0de',.75)
 }
 g.tube(at(.89),at(1.16),.143,'brass')
}
// Each winding is a continuous helix. Its rear half is hidden by the core.
function winding(g,a,b,r,n,gauge,finish='copper',core='black'){
 const vertical=Math.abs(a[1]-b[1])>Math.abs(a[0]-b[0])
 const sample=(f,angle)=>{
  const [x,y,z]=interp(a,b,f),v=r*Math.cos(angle),u=r*Math.sin(angle)
  return vertical?V(x+v,y,z+u):V(x,y+v,z+u)
 }
 const front=Math.atan2(g.view[2],g.view[vertical?0:1])
 const groups=[[],[]],path=[]
 const perTurn=32
 for(let i=0;i<=n*perTurn;i++){
  let f=i/(n*perTurn),angle=TAU*f*n-Math.PI/2,p=sample(f,angle);path.push(p)
  if(!i)continue
  const face=Math.cos(angle-Math.PI/perTurn-front)>0?1:0
  if(!groups[face].length||groups[face].at(-1).at(-1)!==path[i-1])groups[face].push([path[i-1]])
  groups[face].at(-1).push(p)
 }
 function wind(side){
  for(const q of groups[side]){
   g.wire(q,side?finish:'enamel',gauge)
   if(side&&q.length>7)g.wire(q.slice(Math.round(q.length*.25),Math.round(q.length*.55)),finish==='copper'?'#ffe2a5':'#ffb16b',gauge*.19,true)
  }
 }
 wind(0);g.tube(interp(a,b,-.077),interp(a,b,1.077),r*.73,core);wind(1);return path
}
function choke(g,L,x=0,y=-1.69){
 const [n,r,len]=({10:[5,.35,1.56],47:[8,.44,1.97],100:[12,.56,2.40],220:[17,.69,2.85]})[L]
 const z=r+.21,a=V(x-len/2,y,z),b=V(x+len/2,y,z)
 for(const i of [-1,1])g.wire([V(x+i*1.88,y,.19),V(x+i*len/2,y,.19),V(x+i*len/2,y,z-r)],'copper',.095)
 return winding(g,a,b,r,n,Math.min(.158,len/n*.80))
}
function transformer(g,s){
 const r=.58
 for(let i=0;i<8;i++){
  let z=.12+i*.128
  for(const j of [-1,1]){
   g.casing(V(j*1.35,0,z),.63,3.18,.126,i%2?'#4f6376':'#3d5060',.055)
   g.casing(V(0,j*1.27,z),2.14,.635,.126,i%2?'#586b7c':'#42566b',.02)
  }
 }
 for(const j of [-1,1])for(const k of [-1,1])g.screw(1.35*j,1.27*k,1.124,.107)
 const sets=[]
 for(const j of [-1,1]){
  const x=1.35*j,n=j<0?10:10*s.ratio
  for(const k of [-1,1])g.casing(V(x,k*.938,.83),1.38,.115,1.51,'black',.055)
  const a=V(x,-.839,.85),b=V(x,.839,.85)
  sets.push(winding(g,a,b,r,n,Math.min(.144,1.68/n*.83),j<0?'enamel':'copper','black'))
 }
 return sets
}
function acSource(g,x,y,vertical=false){
 const c=g.c
 g.casing(V(x,y,.34),vertical?1.48:2.43,vertical?2.34:1.3,.61,'ivory',.18)
 g.casing(V(x,y,.675),vertical?1.29:2.25,vertical?2.15:1.15,.12,'black',.14)
 g.plane(V(x,y,.742),()=>{
  if(vertical)c.rotate(Math.PI/2)
  c.fillStyle='#092b32';c.beginPath();c.roundRect(-.89,-.40,1.06,.79,.069);c.fill()
  c.lineWidth=.035;c.strokeStyle='#56f6d1';c.beginPath()
  for(let i=0;i<=48;i++){const a=i/48,u=-.80+.89*a,v=.11+.14*Math.sin(TAU*a);i?c.lineTo(u,v):c.moveTo(u,v)}c.stroke()
  g.ink(-.35,-.19,'6 V AC',.216,'#c6fffc',1)
 })
 for(const side of [-1,1]){
  const u=x+(vertical?-side*.255:.60),v=y+(vertical?.60:side*.255)
  g.tube(V(u,v,.74),V(u,v,.87),.185,side<0?'red':'black');g.tube(V(u,v,.87),V(u,v,.88),.082,'nickel')
 }
}
function sourceSocket(g,x,y){
 g.post(x,y,.28,.91,'ivory');g.tube(V(x,y,.28),V(x,y,.32),.80,'black');g.tube(V(x,y,.32),V(x,y,.36),.71,'ivory')
 g.plane(V(x,y,.37),()=>{
  for(const v of [-1,1])g.oval(v*.295,.087,.099,.099,'#101d27','#a4b4b8',.032)
  g.oval(0,-.349,.084,.084,'#0b1e28','#a5baba',.025)
 })
}
function breaker(g,x,y,off){
 g.casing(V(x,y,.35),1.34,1.53,.62,'ivory',.12)
 g.casing(V(x,y,.689),1.22,1.32,.13,'ivory',.069)
 g.casing(V(x-.2,y,.79),.59,.84,.106,'black',.06)
 g.casing(V(x-.2,y+(off?.215:-.215),.94),.525,.30,.207,off?'black':'blue',.057)
 g.tube(V(x+.345,y-.10,.755),V(x+.345,y-.10,.875),.144,'#f5b338')
 g.plane(V(x+.345,y-.10,.89),()=>g.ink(0,0,'T',.149,'#191d22'))
 g.plane(V(x+.311,y+.30,.775),()=>g.ink(0,0,'RCD',.137,'#132434'))
 for(const j of [-1,1])g.screw(x+j*.445,y-.511,.78,.066)
}
function kettle(g,x,y,fault){
 const at=z=>V(x,y,z)
 const handle=Array.from({length:22},(_,i)=>V(x+.65+.65*Math.sin(Math.PI*i/21),y,.86+.59*Math.cos(Math.PI*i/21)))
 const nearer=g.view[0]>0
 if(!nearer)g.wire(handle,'black',.189)
 const spout=()=>g.lathe(V(x-.51,y,.74),V(x-1.23,y,1.52),[[0,.80,.35,.20,'nickel'],[.8,1.061,.20,.217,'nickel']])
 if(nearer)spout()
 g.lathe(at(.04),at(1.63),[[0,.15,.794,.841,'black'],[.15,.21,.84,.82,'teal'],[.21,.39,.82,.859,'nickel'],[.39,1.13,.859,.77,'nickel'],[1.13,1.37,.77,.617,'nickel'],[1.37,1.45,.645,.645,'black'],[1.45,1.52,.623,.49,'nickel'],[1.52,1.59,.173,.18,'black']])
 if(!nearer)spout()
 if(nearer)g.wire(handle,'black',.189)
 if(fault)g.sheen(at(.87),1.27,'#ff452c',.71)
}
const featureNames={
 battery:['Battery','ថ្មពិល'],lamp:['Filament lamp','អំពូលមានសរសៃ'],resistor:['Resistor','រេស៊ីស្ទ័រ'],capacitor:['Electrolytic capacitor','កុងដង់សាទ័រអេឡិចត្រូលីត'],led:['LED','LED'],diode:['Diode','ឌីយ៉ូត'],motor:['DC motor','ម៉ូទ័រ DC'],switch:['Switch','កុងតាក់'],fuse:['Glass fuse','ហ្វុយស៊ីបកែវ'],meter:['Ammeter','អំពែម៉ែត្រ'],coil:['Inductor','អាំងឌុចទ័រ'],transformer:['Transformer','ត្រង់ស្វូ'],ac:['AC source','ប្រភព AC'],socket:['Socket','ព្រីភ្លើង'],breaker:['RCD','RCD'],kettle:['Metal kettle','កំសៀវលោហៈ']
}
const nameOf=(lang,key)=>tr(lang,...featureNames[key])
function loadHardware(g,s,m,time){
 const y=-1.69,L=s.load,light=m.current>.00005
 const p=x=>V(x,y,.19)
 if(L==='lamp'){g.wire([p(-1.60),p(-.34)],'nickel',.082);g.wire([p(.34),p(1.60)],'nickel',.082);bulb(g,0,y,light,pad(Math.sqrt(m.power/1.5),.09,1))}
 if(L==='resistor')resistor(g,p(-1.6),p(1.6),47,1.31)
 if(L==='motor'){
  for(let j of [-1,1])g.wire([p(1.6*j),V(1.38*j,y+.44*j,.19),V(-.94,y+.44*j,.33),V(-.94,y+.14*j,.54)],j>0?'red':'black',.08)
  motor(g,0,y,.66,time,m.current)
 }
 if(['diode','led','capacitor'].includes(L)){
  const x=-.78
  resistor(g,p(.005),p(1.6),LOADS[L].r,.72)
  g.wire([p(-1.6),p(-1.25)],'nickel',.067);g.wire([p(-.30),p(.005)],'nickel',.067)
  if(L==='diode')diode(g,x,y,.19,s.reverse)
  if(L==='led')led(g,x,y,light,s.reverse)
  if(L==='capacitor')capacitor(g,x,y)
 }
}
function drawDC(g,s,m,time,motion,lang){
 const y=-1.69,z=.19,source=1.82
 const wireA=[V(-1.42,source,.49),V(-1.64,source,z),V(-3.49,source,z),V(-3.77,source-.25,z),V(-3.77,.56,z)]
 const wireB=[V(-3.77,-.56,z),V(-3.77,-1.45,z),V(-3.49,y,z),V(-1.6,y,z)]
 const wireC=[V(1.6,y,z),V(3.52,y,z),V(3.77,-1.44,z),V(3.77,-.46,z)]
 const wireD=[V(3.77,.46,z),V(3.77,1.54,z),V(3.48,source,z),V(1.65,source,z),V(1.42,source,.49)]
 const mat=MATERIALS[s.material],a=wireB[2],b=wireB[3]
 for(const [x,u,r,t] of [[0,y,1.85,.59],[0,source,1.9,.68],[2.54,source,.94,.33],[-3.77,0,.74,.88],[3.77,0,.88,.79]])g.shadow(V(x,u),r,t)
 g.wire(wireA,'copper',.12);g.wire(wireB.slice(0,3),'copper',.12);g.wire(wireC,'copper',.12);g.wire(wireD,'copper',.12)
 g.tube(a,b,s.material==='rubber'?.147:.083,mat.color)
 if(s.coated&&s.material!=='rubber'){
  g.tube(interp(a,b,.15),interp(a,b,.765),.157,'black')
  for(const j of [.15,.73])g.tube(interp(a,b,j),interp(a,b,j+.038),.161,'#536579')
 }
 for(const q of [a,b,wireC[0],wireA[1],wireD[3]]){g.post(q[0],q[1],.2,.135,'brass');g.screw(q[0],q[1],.233,.08)}
 const speed=m.current>1e-6?Math.min(.275,Math.sqrt(m.current)*.46):0
 const distance=s.load==='capacitor'&&m.tau>0?2*m.tau*.46*Math.sqrt(m.start)*(1-Math.exp(-time/(2*m.tau))):motion*speed
 for(const [p,n] of [[wireA,5],[wireB,4],[wireC,4],[wireD,5]]){
  const q=s.material==='rubber'&&p===wireB?p.slice(0,3):p
  g.flow(q,distance/n*4,n,CYAN,!speed)
 }
 g.layer(g.P(V(0,y))[2],()=>loadHardware(g,s,m,time))
 g.layer(g.P(V(-3.77,0))[2],()=>toggleSwitch(g,-3.77,0,s.closed))
 g.layer(g.P(V(3.77,0))[2],()=>ammeter(g,3.77,0,m.current*1000))
 g.layer(g.P(V(0,source))[2],()=>battery(g,0,source,.49,s.v))
 g.layer(g.P(V(2.54,source))[2],()=>fuse(g,2.54,source,.22))
 g.label(V(0,source,.08),tr(lang,'Battery','ថ្មពិល')+' · '+s.v+' V',GREEN,true)
 g.label(V(2.54,source,.10),nameOf(lang,'fuse'),STEEL,true)
 g.label(V(-3.77,.71,.03),s.closed?tr(lang,'Switch on','បិទសៀគ្វី'):tr(lang,'Switch off','បើកសៀគ្វី'),s.closed?GREEN:RED,true)
 g.label(V(3.77,.64,.03),fmt(m.current*1000,2)+' mA',CYAN,true)
 g.label(V(-2.59,y,.45),tr(lang,...mat.name),s.material==='rubber'?RED:'#ffc784')
 const x=['capacitor','led','diode'].includes(s.load)?-.78:0
 g.label(V(x,y,({resistor:.55,lamp:1.64,capacitor:1.88,motor:1.20,diode:.52,led:1.44})[s.load]),s.load==='resistor'?'47 Ω':s.load==='capacitor'?fmt(m.capV,2)+' V · 10 mF':nameOf(lang,s.load),'#ffe3af')
 if(x)g.label(V(.81,y,.41),LOADS[s.load].r+' Ω',GOLD)
}
function drawInductor(g,s,m,time,motion,lang){
 const phase=motion*2.5,shift=m.ac?.068*Math.sin(phase-m.phase)*pad(m.i/.25,.08,1):motion*pad(m.i/.25,0,1)*.14
 const y=-1.69,L=s.inductance,z=.19,sourceY=1.75
 const left=[V(-1.18,sourceY,z),V(-3.36,sourceY,z),V(-3.68,1.44,z),V(-3.68,-1.39,z),V(-3.36,y,z),V(-1.84,y,z)]
 const right=[V(1.84,y,z),V(3.36,y,z),V(3.68,-1.39,z),V(3.68,-1.14,z)]
 const tail=[V(3.68,1.14,z),V(3.68,1.44,z),V(3.36,sourceY,z),V(1.15,sourceY,z)]
 for(const [x,b,rx,ry] of [[0,y,2.05,.99],[0,sourceY,1.89,.92],[3.68,0,.47,1.59]])g.shadow(V(x,b),rx,ry)
 for(const [q,n] of [[left,10],[right,3],[tail,4]]){g.wire(q,'copper',.109);g.flow(q,shift*5/n,n,CYAN,m.i<.00001)}
 for(let j=0;j<2;j++){
  const points=Array.from({length:65},(_,i)=>{const a=TAU*i/64;return V((1.66+j*.40)*Math.cos(a),y+.08*Math.sin(a),.76+(.72+j*.28)*Math.sin(a))})
  if(m.i>0){g.c.save();g.c.globalAlpha=.47;g.wire(points,VIOLET,.023,true);g.c.restore();g.sphere(along(points,m.ac?.19*Math.sin(phase-m.phase)+j*.28:.19+j*.21),.05,VIOLET,true)}
 }
 g.layer(g.P(V(0,y))[2],()=>{
  const coil=choke(g,L)
  for(let i=0;i<8&&m.i>.00001;i++){
   const f=((i/8+shift)%1+1)%1,p=coil[Math.floor(f*(coil.length-1))]
   if((p[1]-y)*g.view[1]+(p[2]-({10:.56,47:.65,100:.77,220:.90})[L])*g.view[2]>.11)g.sphere(p,.052,CYAN,true)
  }
 })
 g.layer(g.P(V(3.68,0))[2],()=>resistor(g,right.at(-1),tail[0],24))
 g.layer(g.P(V(0,sourceY))[2],()=>m.ac?acSource(g,0,sourceY):battery(g,0,sourceY,.49,6))
 g.label(V(0,y,1.79),L+' mH',GOLD);g.label(V(3.68,-1.15,.46),'24 Ω',STEEL);g.label(V(0,sourceY,.05),m.ac?'6 V AC RMS':'6 V DC',CYAN,true)
}
function drawTransformer(g,s,m,time,motion,lang){
 const phase=motion*2.4
 for(const x of [-3.72,0,3.72])g.shadow(V(x,0),x?1.17:2.74,x?1.5:2.24)
 for(const i of [-1,1])for(const j of [-1,1]){
  const wire=[V(i*3.72,j*(i<0?1.1:.31),.2),V(i*3.72,j*1.72,.20),V(i*3.44,j*1.99,.2),V(i*2.09,j*1.99,.2),V(i*1.79,j*1.76,.21),V(i*1.35,j*.82,.28)]
  g.wire(wire,i<0?'copper':'#45bb9c',.11)
  if(m.ac)g.flow(wire,.095*Math.sin(phase)*j*i,6,i<0?CYAN:GREEN)
 }
 g.layer(g.P(V(0,0))[2],()=>{
  transformer(g,s)
  if(m.ac){
   const flux=[V(-1.35,-1.27,1.20),V(1.35,-1.27,1.20),V(1.35,1.27,1.20),V(-1.35,1.27,1.20),V(-1.35,-1.27,1.20)]
   g.c.save();g.c.globalAlpha=.42+.38*Math.abs(Math.sin(phase));g.wire(flux,VIOLET,.032,true);g.c.restore()
   for(const i of [0,.25,.5,.75])g.sphere(along(flux,i+.11*Math.sin(phase)),.058,VIOLET,true)
  }
 })
 g.layer(g.P(V(-3.72,0))[2],()=>m.ac?acSource(g,-3.72,0,true):battery(g,-3.72,0,.49,6,true))
 g.layer(g.P(V(3.72,0))[2],()=>bulb(g,3.72,0,m.ac,m.secondary/12))
 g.label(V(-3.72,-1.19,1.04),m.ac?'6 V AC':'6 V DC',CYAN);g.label(V(3.72,0,1.71),fmt(m.secondary,1)+' V AC',GREEN)
 g.label(V(-1.35,-.96,1.55),tr(lang,'Primary','របុំទី១'),GOLD)
 g.label(V(1.35,-.96,1.55),tr(lang,'Secondary','របុំទី២'),GREEN)
}
function drawSafety(g,s,m,time,motion,lang){
 const fault=s.scenario==='fault',off=['off','trip'].includes(s.scenario)
 const live=[V(-3.52,-.6,.2),V(-3.52,-1.48,.2),V(-3.28,-1.72,.2),V(1.99,-1.72,.2),V(2.43,-1.32,.2),V(2.43,-.61,.2)]
 const neutral=[V(2.20,.72,.2),V(2.2,1.40,.2),V(1.94,1.66,.2),V(-3.27,1.66,.2),V(-3.52,1.43,.2),V(-3.52,.64,.2)]
 const earth=[V(2.80,.62,.2),V(2.8,1.85,.2),V(2.47,2.14,.2),V(-2.10,2.14,.2)]
 for(const [x,y,rx,ry] of [[-3.52,0,1.33,1.26],[-.75,-1.72,1.2,1.26],[2.43,0,1.58,1.29]])g.shadow(V(x,y),rx,ry)
 g.wire(live,off?'#92554f':'#e85b42',.146);g.wire(neutral,'#568ddf',.146);g.wire(earth,'#4fce8d',.146)
 for(let i=0;i<3;i++)g.wire([V(-2.10-(.31-i*.10),2.14+i*.144,.20),V(-2.10+(.31-i*.10),2.14+i*.144,.20)],GREEN,.055,true)
 if(!off){
  const shift=.038*Math.sin(motion*2.4)
  g.flow(live,shift,12,'#ffd2a7')
  if(fault)g.flow(earth,shift,9,GREEN)
  else g.flow(neutral,shift,12,'#a3deff')
 }
 g.layer(g.P(V(-3.52,0))[2],()=>sourceSocket(g,-3.52,0))
 g.layer(g.P(V(-.75,-1.72))[2],()=>breaker(g,-.75,-1.72,off))
 g.layer(g.P(V(2.43,0))[2],()=>kettle(g,2.43,0,fault))
 g.label(V(-3.52,.83,.02),tr(lang,'Supply','ប្រភព'),STEEL,true)
 g.label(V(-.75,-1.72,1.13),off?tr(lang,'Interrupted','ផ្តាច់'):'RCD',off?GREEN:CYAN)
 g.label(V(2.43,0,1.73),fault?tr(lang,'Danger · live case','គ្រោះថ្នាក់ · សំបកមានភ្លើង'):tr(lang,'Metal case','សំបកលោហៈ'),fault?RED:STEEL)
 g.label(V(-2.63,-1.73,.40),'L · '+tr(lang,'Live','ខ្សែភ្លើង'),RED)
 g.label(V(-1.15,1.66,.28),'N · '+tr(lang,'Neutral','ណឺត'),'#a2c8ff')
 g.label(V(.79,2.14,.22),'PE · '+tr(lang,'Earth','ដី'),GREEN,true)
}
// Isolated parts use the same geometry as the circuit, with extra space for leads.
const partInfo={
 battery:['The raised terminal is positive. The flat end is negative. One cylinder represents the selected DC battery or pack.','ប៉ូលលេចឡើងជាប៉ូលវិជ្ជមាន។ ចុងរាបជាប៉ូលអវិជ្ជមាន។ ថ្មមួយតំណាងឱ្យថ្ម ឬកញ្ចប់ថ្ម DC ដែលបានជ្រើស។'],
 resistor:['Yellow, violet and black give 47 Ω. The gold band means ±5% tolerance.','លឿង ស្វាយ និងខ្មៅតំណាងឱ្យ 47 Ω។ ឆ្នូតពណ៌មាសបង្ហាញកម្រិតលម្អៀង ±5%។'],
 coil:['The copper turns have a thin insulating coating. Compare the winding and the dark magnetic core. The turn count is illustrative.','ខ្សែស្ពាន់មានស្រទាប់អ៊ីសូឡង់ស្តើង។ សង្កេតរបុំខ្សែ និងស្នូលម៉ាញេទិចពណ៌ខ្មៅ។ ចំនួនជុំសម្រាប់បង្ហាញគំរូ។'],
 capacitor:['The silver top has a pressure vent. The stripe marks the negative lead. 10,000 µF is 10 mF. The 16 V marking is a rating.','គម្របពណ៌ប្រាក់មានស្នាមបញ្ចេញសម្ពាធ។ ឆ្នូតសម្គាល់ជើងអវិជ្ជមាន។ 10,000 µF ស្មើ 10 mF។ 16 V ជាតង់ស្យុងកំណត់។'],
 lamp:['Look through the glass to find the filament between its two supports. The threaded metal base fits into a socket.','មើលតាមកែវរកសរសៃអំពូលនៅចន្លោះជើងទាំងពីរ។ បាតលោហៈមានខ្ចៅសម្រាប់ដាក់ក្នុងចង្កៀង។'],
 led:['A small semiconductor chip sits inside the clear lens. Two separate metal leads connect it to the circuit.','បន្ទះសឺមីកុងឌុចទ័រតូចស្ថិតក្នុងស្រោមថ្លា។ ជើងលោហៈទាំងពីរភ្ជាប់វាទៅសៀគ្វី។'],
 diode:['The pale band marks the cathode. Reverse the diode in the circuit and see which end carries the band.','ឆ្នូតពណ៌ស្រាលសម្គាល់កាតូត។ ប្ដូរទិសឌីយ៉ូតក្នុងសៀគ្វី រួចមើលចុងដែលមានឆ្នូត។'],
 motor:['The vented metal can holds the motor. The shaft turns the three blades.','ស្រោមលោហៈមានរន្ធខ្យល់រុំជុំវិញម៉ូទ័រ។ អ័ក្សបង្វិលស្លាបទាំងបី។'],
 switch:['The lever pivots to open or close the contacts inside the housing.','ដងកុងតាក់ផ្អៀងដើម្បីបើក ឬបិទចំណុចតភ្ជាប់ក្នុងស្រោម។'],
 fuse:['The fine wire inside the glass melts if excessive current lasts long enough.','ខ្សែល្អិតក្នុងបំពង់កែវរលាយនៅពេលមានចរន្តលើសកម្រិតយូរគ្រប់គ្រាន់។'],
 meter:['Read the needle on the milliamp scale. The exact simulation value is shown in the circuit view.','អានទ្រនិចលើមាត្រដ្ឋានមីលីអំពែរ។ តម្លៃក្នុងគំរូបង្ហាញនៅផ្ទាំងសៀគ្វី។'],
 transformer:['Two insulated copper windings share a laminated magnetic core. Look for the stacked sheets of metal.','របុំស្ពាន់ពីរដែលមានអ៊ីសូឡង់ប្រើស្នូលម៉ាញេទិចរួមគ្នា។ សង្កេតសន្លឹកលោហៈដាក់ជាស្រទាប់។'],
 ac:['The wave on this laboratory supply indicates alternating voltage. A battery supplies direct voltage.','រូបរលកលើប្រភពនេះសម្គាល់តង់ស្យុងឆ្លាស់។ ថ្មផ្ដល់តង់ស្យុងជាប់។'],
 socket:['Socket shapes vary. Appearance alone cannot tell you if power is present.','ព្រីភ្លើងមានរាងផ្សេងៗ។ រូបរាងមិនអាចប្រាប់ថាមានចរន្តឬអត់បានទេ។'],
 breaker:['A residual-current device has a switch and a test button. It can interrupt power when it detects current imbalance.','ឧបករណ៍ RCD មានកុងតាក់និងប៊ូតុងតេស្ត។ វាអាចផ្តាច់ថាមពលពេលរកឃើញចរន្តមិនស្មើគ្នា។'],
 kettle:['A fault can energize the metal case without a visible warning. Red is a simulation highlight only.','កំហុសអាចធ្វើឱ្យសំបកលោហៈមានតង់ស្យុងដោយគ្មានសញ្ញាដែលមើលឃើញ។ ពណ៌ក្រហមសម្រាប់គំរូប៉ុណ្ណោះ។']
}
function closeCamera(key){
 const [width,height,z]=({
  battery:[3.95,2.82,.51],resistor:[3.94,2.7,.4],capacitor:[3.92,2.8,1.21],coil:[4.6,3.13,.78],
  lamp:[3.1,2.19,.88],led:[3.28,2.34,.99],diode:[3,2.13,.28],motor:[3.65,2.56,.72],
  switch:[2.90,2.05,.66],meter:[2.78,1.91,.32],fuse:[2.29,1.5,.26],
  transformer:[5.83,4.65,.81],ac:[3.62,2.51,.43],socket:[3.12,2.14,.22],breaker:[3.2,2.3,.56],kettle:[4.28,3, .86]
 })[key]
 return {span:width,height,center:V(0,0,z)}
}
const inspectionOhms=s=>s.mode==='inductor'?24:s.mode==='dc'&&['led','diode','capacitor'].includes(s.load)?LOADS[s.load].r:47
function inspectPart(g,s,m,time,motion,lang,key){
 const on=dcModel({...s,load:key in LOADS?key:s.load},time)
 const [u,v]=({battery:[1.83,.57],capacitor:[.75,.69],coil:[1.98,.81],resistor:[1.35,.4],transformer:[2.73,2.26],motor:[1.32,.73],diode:[.97,.32],fuse:[.82,.29],ac:[1.6,1],socket:[1.31,1.24],kettle:[1.39,1.25]})[key]||[.86,.8]
 g.shadow(V(0,0),u,v,.73)
 switch(key){
  case 'battery':battery(g,0,0,.49,s.v);break
  case 'resistor':resistor(g,V(-1.65,0,.39),V(1.65,0,.39),inspectionOhms(s),1.17);break
  case 'capacitor':capacitor(g,0,0,.86);break
  case 'coil':choke(g,s.inductance,0,0);break
  case 'lamp':bulb(g,0,0,on.current>0,pad(on.power/1.5,.08,1));break
  case 'led':led(g,0,0,on.current>0,s.reverse);break
  case 'diode':diode(g,0,0,.28,s.reverse);break
  case 'motor':motor(g,0,0,.72,time,on.current);break
  case 'switch':toggleSwitch(g,0,0,s.closed);break
  case 'fuse':fuse(g,0,0,.28);break
  case 'meter':ammeter(g,0,0,on.current*1000);break
  case 'transformer':transformer(g,s);break
  case 'ac':acSource(g,0,0);break
  case 'socket':sourceSocket(g,0,0);break
  case 'breaker':breaker(g,0,0,s.scenario==='trip'||s.scenario==='off');break
  case 'kettle':kettle(g,0,0,s.scenario==='fault');break
 }
}

function mount(host,lang,options={}){
 const T=(a,b)=>tr(lang,a,b),s={...DEFAULT,...options.state},root=host.shadowRoot||host.attachShadow({mode:'open'})
 let frame=0,last=0,motion=0,elapsed=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,legacy=false,observer,disposed=false
 let inspecting=options.view?.part||'',labelsOn=options.view?.labels??true
 const homeView=key=>({yaw:key==='motor'?.68:key==='capacitor'?-.125:-.21,pitch:key==='meter'?1.16:key==='coil'?.46:key==='capacitor'||key==='led'?.4:key==='transformer'?.87:key==='resistor'||key==='battery'?.55:.74,zoom:1})
 let camera=options.view?.camera||homeView(''),canvas,drag=null,modeContent,controlPanel,stats,status,description,quiz,legend
 const modeDefs=[['dc','⎓',T('Circuit & materials','សៀគ្វី និងសម្ភារៈ')],['inductor','∿',T('Inductors','អាំងឌុចទ័រ')],['transformer','⇌',T('Transformer','ត្រង់ស្វូ')],['safety','⚠',T('Electrical safety','សុវត្ថិភាពអគ្គិសនី')]]
 const option=(value,label,selected)=>'<option value="'+value+'"'+(String(value)===String(selected)?' selected':'')+'>'+label+'</option>'
 const select=(k,label,opts,hint='')=>'<div class="control"><label for="cwb-'+k+'">'+label+'</label><select id="cwb-'+k+'" data-setting="'+k+'">'+opts.map(([v,label])=>option(v,label,s[k])).join('')+'</select>'+(hint?'<small class="hint">'+hint+'</small>':'')+'</div>'
 const toggle=(k,label,a,b,labels,wide=false)=>'<div class="control'+(wide?' wide':'')+'"><span class="group">'+label+'</span><div class="toggle" role="group" aria-label="'+label+'">'+[a,b].map((v,i)=>'<button type="button" data-toggle="'+k+'" data-value="'+v+'" aria-pressed="'+(String(v)===String(s[k]))+'">'+labels[i]+'</button>').join('')+'</div></div>'
 const stat=(label,value,unit='')=>'<div class="stat"><small>'+label+'</small><output>'+value+(unit?' '+unit:'')+'</output></div>'
 const card=(title,html)=>'<article class="card"><h3>'+title+'</h3>'+html+'</article>'
 const dot=(c,text)=>'<span><i class="dot" style="--dot:'+c+'"></i>'+text+'</span>'
 const safetyChecks=[
 [T('Exposed conductor or damaged cord?','ខ្សែភ្លើងគ្មានស្រោម ឬខូច?'),T('Stop using it. Keep away and report it to an adult or a qualified electrician.','ឈប់ប្រើ។ នៅឱ្យឆ្ងាយ ហើយប្រាប់មនុស្សពេញវ័យ ឬជាងអគ្គិសនីមានជំនាញ។')],
 [T('Water, wet skin or a wet floor?','ទឹក ស្បែកសើម ឬកម្រាលសើម?'),T('Water and contamination can lower resistance and increase danger. Stay away from energized equipment.','ទឹក និងសារធាតុកខ្វក់អាចកាត់បន្ថយរេស៊ីស្តង់ និងបង្កើនគ្រោះថ្នាក់។ នៅឱ្យឆ្ងាយពីឧបករណ៍មានភ្លើង។')],
 [T('Power off or switch open?','បិទប្រភព ឬបើកសៀគ្វី?'),T('A switch position does not prove that equipment is de-energized. Capacitors can retain energy. A qualified person must isolate and verify before work.','ទីតាំងកុងតាក់មិនធានាថាគ្មានតង់ស្យុងទេ។ កុងដង់សាទ័រអាចផ្ទុកថាមពល។ អ្នកជំនាញត្រូវផ្តាច់ និងផ្ទៀងផ្ទាត់មុនធ្វើការ។')],
 [T('Protective earth or RCD present?','មានខ្សែដី ឬ RCD?'),T('Protection reduces risk; it does not make touching a circuit safe. An ordinary fuse protects wiring from excessive current, not necessarily a person.','ឧបករណ៍ការពារកាត់បន្ថយហានិភ័យ ប៉ុន្តែមិនធានាសុវត្ថិភាពពេលប៉ះសៀគ្វីទេ។ ហ្វុយស៊ីបការពារខ្សែពីចរន្តលើស មិនមែនការពារមនុស្សជានិច្ចទេ។')]
 ]
 root.innerHTML='<style>'+styles+'</style><section class="cwb" lang="'+lang+'"><header class="title"><div>'+(options.legacy?'<a class="back" href="#learn/physical">← '+T('Physical Sciences','វិទ្យាសាស្ត្ររូបវិទ្យា')+'</a>':'')+'<h1>'+T('Electricity & circuits lab','ពិសោធន៍អគ្គិសនី និងសៀគ្វី')+'</h1><p>'+T('Switch components, follow the electrons, or inspect a part up close.','បង្កើតសៀគ្វីនិម្មិត មើលចលនាបន្ទុក និងស្វែងយល់មុខងាររបស់គ្រឿងបង្គុំ។ ប្រៀបធៀបសម្ភារៈ របុំខ្សែ ត្រង់ស្វូ និងសុវត្ថិភាពអគ្គិសនី។')+'</p></div></header><nav class="modebar" aria-label="'+T('Experiment','ពិសោធន៍')+'"></nav><div class="layout"><div><section class="model" aria-label="'+T('Interactive 3D simulation','គំរូ 3D អន្តរកម្ម')+'"><div class="modelhead"><b>◇ '+T('Interactive 3D','3D អន្តរកម្ម')+'</b><span>'+T('Drag sideways to rotate','អូសទៅឆ្វេង ឬស្តាំដើម្បីបង្វិល')+'</span></div><div class="viewbar"><button type="button" data-view="board">'+T('Full circuit','សៀគ្វីទាំងមូល')+'</button><button type="button" data-view="part">'+T('Inspect a part','មើលគ្រឿងបន្លាស់')+'</button><button type="button" data-view="labels">'+T('Labels','ស្លាក')+'</button></div><div class="inspector" hidden><button type="button" data-step="-1" aria-label="'+T('Previous part','គ្រឿងមុន')+'">‹</button><select aria-label="'+T('Inspect a component','ពិនិត្យគ្រឿងបន្លាស់')+'" id="cwb-inspect"></select><button type="button" data-step="1" aria-label="'+T('Next part','គ្រឿងបន្ទាប់')+'">›</button></div><canvas width="960" height="665" tabindex="0" role="img"></canvas><div class="modeltools"><button type="button" data-camera="play" aria-pressed="'+playing+'"></button><button type="button" data-camera="left" aria-label="'+T('Rotate left','បង្វិលឆ្វេង')+'">↶</button><button type="button" data-camera="right" aria-label="'+T('Rotate right','បង្វិលស្តាំ')+'">↷</button><button type="button" data-camera="out" aria-label="'+T('Zoom out','បង្រួម')+'">−</button><button type="button" data-camera="in" aria-label="'+T('Zoom in','ពង្រីក')+'">+</button><button type="button" data-camera="top">'+T('Top','ពីលើ')+'</button><button type="button" data-camera="reset">'+T('Reset view','កំណត់ទិដ្ឋភាពឡើងវិញ')+'</button></div><p class="partnote" hidden></p><div class="legend"></div><p class="modelnote"></p></section><div class="stats"></div><div class="status" role="status"></div></div><section class="controls" aria-label="'+T('Experiment settings','ការកំណត់ពិសោធន៍')+'"></section></div><div class="description"></div><section class="check" aria-label="'+T('Check your understanding','ពិនិត្យការយល់ដឹង')+'"></section><footer class="foot"><div class="sources">'+T('References:','ឯកសារយោង៖')+' <a href="https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance" target="_blank" rel="noopener">OpenStax · R</a><a href="https://openstax.org/books/university-physics-volume-2/pages/15-6-transformers" target="_blank" rel="noopener">OpenStax · AC</a><a href="https://www.osha.gov/etools/construction/electrical-incidents/grounding" target="_blank" rel="noopener">OSHA · Grounding</a><a href="https://www.osha.gov/etools/construction/electrical-incidents/ground-fault-circuit-interrupters" target="_blank" rel="noopener">GFCI</a><a href="https://cpr.heart.org/en/resuscitation-science/first-aid-guidelines/first-aid/" target="_blank" rel="noopener">AHA · First aid</a></div>'+(options.legacy?'<button type="button" class="legacy" data-legacy aria-expanded="false">'+T('Open original level challenges','បើកលំហាត់តាមកម្រិតដើម')+'</button>':'')+'</footer></section>'
 const Q=q=>root.querySelector(q)
 canvas=Q('canvas');modeContent=Q('.modebar');controlPanel=Q('.controls');stats=Q('.stats');status=Q('.status');description=Q('.description');quiz=Q('.check');legend=Q('.legend')
 const keys=['battery','resistor','coil','capacitor','lamp','led','diode','motor','switch','fuse','meter','transformer','ac','socket','breaker','kettle']
 const partMenu=Q('#cwb-inspect')
 partMenu.innerHTML=keys.map(k=>option(k,nameOf(lang,k),'')).join('')
 function firstPart(){return s.mode==='dc'?s.load:s.mode==='inductor'?'coil':s.mode==='transformer'?'transformer':'kettle'}
 function viewState(){
  const close=!!inspecting
  Q('[data-view=board]').setAttribute('aria-pressed',String(!close))
  Q('[data-view=part]').setAttribute('aria-pressed',String(close))
  Q('[data-view=labels]').setAttribute('aria-pressed',String(labelsOn))
  Q('[data-view=labels]').hidden=close
  Q('.inspector').hidden=!close
  Q('.partnote').hidden=!close
  for(const node of [legend,Q('.modelnote'),stats,status])node.hidden=close
  if(close){
   partMenu.value=inspecting
   let hint=T(...partInfo[inspecting])
   if(inspecting==='resistor'){
    const r=inspectionOhms(s)
    const bandText={24:T('Red, yellow, black and gold','ក្រហម លឿង ខ្មៅ និងមាស'),47:T('Yellow, violet, black and gold','លឿង ស្វាយ ខ្មៅ និងមាស'),100:T('Brown, black, brown and gold','ត្នោត ខ្មៅ ត្នោត និងមាស'),220:T('Red, red, brown and gold','ក្រហម ក្រហម ត្នោត និងមាស')}
    hint=r+' Ω ±5% · '+bandText[r]+'. '+T('The gold band shows the tolerance.','ឆ្នូតពណ៌មាសបង្ហាញកម្រិតលម្អៀង។')
   }
   if(inspecting==='coil')hint=s.inductance+' mH · '+hint
   Q('.partnote').innerHTML='<b>'+nameOf(lang,inspecting)+'</b> · '+hint
   canvas.setAttribute('aria-label',nameOf(lang,inspecting)+'. '+hint)
  }else canvas.setAttribute('aria-label',canvas.dataset.summary||'')
 }
 function examine(key){
  inspecting=key;camera=homeView(key);viewState();draw()
 }
 function playLabel(){const b=Q('[data-camera=play]');b.textContent=playing?T('Ⅱ Pause','Ⅱ ផ្អាក'):T('▶ Play','▶ លេង');b.setAttribute('aria-pressed',String(playing))}
 function renderControls(){
 modeContent.innerHTML=modeDefs.map(([key,icon,title])=>'<button type="button" data-mode="'+key+'" aria-pressed="'+(key===s.mode)+'"><span class="mini" aria-hidden="true">'+icon+'</span>'+title+'</button>').join('')
 let h='',k=s.mode
 if(k==='dc'){
 h='<h2>'+T('Build a DC circuit','បង្កើតសៀគ្វី DC')+'</h2>'+toggle('closed',T('Switch','កុងតាក់'),true,false,[T('Closed / ON','បិទ / ON'),T('Open / OFF','បើក / OFF')],true)+select('v',T('Virtual battery','ថ្មនិម្មិត'),[3,6,9,12].map(v=>[v,v+' V DC']))+select('load',T('Component','គ្រឿងបង្គុំ'),Object.entries(LOADS).map(([k,v])=>[k,T(...v.name)]))+select('material',T('Wire core material','សម្ភារៈស្នូលខ្សែ'),Object.entries(MATERIALS).map(([k,v])=>[k,T(...v.name)]),T('Same length: 2 m; same area: 0.10 mm².','ប្រវែង 2 m និងផ្ទៃកាត់ 0.10 mm² ដូចគ្នា។'))+toggle('coated',T('Rubber coating on conductive core','ស្រោមកៅស៊ូលើស្នូលចម្លង'),true,false,[T('Coated','មានស្រោម'),T('Bare core','គ្មានស្រោម')],true)
 if(LOADS[s.load].threshold)h+=toggle('reverse',T('Diode direction','ទិសឌីយ៉ូត'),false,true,[T('Forward','ទៅមុខ'),T('Reverse','ច្រាស')],true)
 if(s.load==='capacitor')h+='<div class="control wide"><button type="button" data-restart>'+T('Reset capacitor charge','កំណត់បន្ទុកកុងដង់សាទ័រឡើងវិញ')+'</button></div>'
 }else if(k==='inductor'){
 h='<h2>'+T('Compare coils','ប្រៀបធៀបរបុំខ្សែ')+'</h2>'+toggle('wave',T('Source','ប្រភព'),'ac','dc',['AC RMS','DC step'],true)+select('inductance',T('Inductance L','អាំងឌុចតង់ L'),[10,47,100,220].map(v=>[v,v+' mH']))+(s.wave==='ac'?select('frequency',T('AC frequency','ប្រេកង់ AC'),[10,50,100,200].map(v=>[v,v+' Hz'])):'<div class="control"><small>'+T('A DC step shows how current rises instead of jumping immediately. The animation is slowed.','ការចាប់ផ្តើម DC បង្ហាញចរន្តកើនបន្តិចម្តងៗ។ ចលនាត្រូវបានបន្ថយល្បឿន។')+'</small></div>')+'<div class="control wide"><button type="button" data-restart>'+T('Restart experiment','ចាប់ផ្តើមពិសោធន៍ឡើងវិញ')+'</button></div>'
 }else if(k==='transformer'){
 h='<h2>'+T('Compare windings','ប្រៀបធៀបរបុំខ្សែ')+'</h2>'+toggle('transformWave',T('Input source (virtual)','ប្រភពចូល (និម្មិត)'),'ac','dc',['6 V AC','6 V DC (concept)'],true)+select('ratio',T('Secondary ÷ primary turns','ចំនួនជុំទី២ ÷ ទី១'),[[.5,'1 : 2 · '+T('Step down','បន្ថយ')],[1,'1 : 1 · '+T('Same voltage','តង់ស្យុងដូចគ្នា')],[2,'2 : 1 · '+T('Step up','បង្កើន')]])+'<div class="control wide"><small>'+T('Two windings exchange energy through changing magnetic flux. They are not joined by a conducting wire.','របុំទាំងពីរផ្ទេរថាមពលតាមភ្លុចម៉ាញេទិចដែលប្រែប្រួល។ មិនភ្ជាប់ដោយខ្សែចម្លងទេ។')+'</small></div>'
 }else{
 h='<h2>'+T('Recognize the hazard','សម្គាល់គ្រោះថ្នាក់')+'</h2>'+select('scenario',T('Illustrated situation','ស្ថានភាពគំរូ'),[['intact',T('Normal operation','ដំណើរការធម្មតា')],['fault',T('Damaged insulation / live case','អ៊ីសូឡង់ខូច / សំបកមានភ្លើង')],['trip',T('Protection interrupts a detected fault','ការការពារផ្តាច់ពេលរកឃើញបញ្ហា')],['off',T('Power isolated (concept)','ផ្តាច់ប្រភព (គំនិត)')]])+'<div class="control wide"><div class="warning"><h3>'+T('Never test with your body','កុំសាកល្បងដោយរាងកាយ')+'</h3><p>'+T('This is a recognition lesson, not a test of whether a real circuit is safe. Do not touch live parts or open electrical equipment.','នេះជាមេរៀនសម្គាល់គ្រោះថ្នាក់ មិនមែនសាកថាសៀគ្វីពិតមានសុវត្ថិភាពទេ។ កុំប៉ះផ្នែកមានភ្លើង ឬបើកឧបករណ៍អគ្គិសនី។')+'</p></div></div>'
 }
 controlPanel.innerHTML=h
 const labels={
 dc:T('Blue: electron motion in an external DC circuit','ខៀវ៖ ចលនាអេឡិចត្រុងក្នុងសៀគ្វី DC ខាងក្រៅ'),
 inductor:T('Blue: charge motion; purple: magnetic field (schematic)','ខៀវ៖ ចលនាបន្ទុក; ស្វាយ៖ ដែនម៉ាញេទិច (គំរូ)'),
 transformer:T('Blue: primary charges; green: secondary charges; violet: linked magnetic flux','ខៀវ៖ បន្ទុកទី១; បៃតង៖ បន្ទុកទី២; ស្វាយ៖ ភ្លុចម៉ាញេទិច'),
 safety:T('Red: live (L); blue: neutral (N); green: protective earth (PE). Illustrative colors only.','ក្រហម៖ ខ្សែមានភ្លើង L; ខៀវ៖ ណឺត N; បៃតង៖ ខ្សែដី PE។ ពណ៌សម្រាប់គំរូប៉ុណ្ណោះ។')}
 legend.innerHTML=k==='dc'?dot(CYAN,T('Electrons','អេឡិចត្រុង'))+dot(GOLD,T('Conductor','ខ្សែចម្លង'))+dot('#81839e',T('Insulating sleeve','ស្រោមអ៊ីសូឡង់')):k==='inductor'?dot(CYAN,T('Charge motion','ចលនាបន្ទុក'))+dot(VIOLET,T('Magnetic field','ដែនម៉ាញេទិច')):k==='transformer'?dot(CYAN,T('Primary','ទី១'))+dot(GREEN,T('Secondary','ទី២'))+dot(VIOLET,T('Magnetic flux','ភ្លុចម៉ាញេទិច')):dot(RED,'L · '+T('Live','ខ្សែភ្លើង'))+dot('#9bbdff','N · '+T('Neutral','ណឺត'))+dot(GREEN,'PE · '+T('Earth','ដី'))
 canvas.dataset.summary=labels[k];canvas.setAttribute('aria-label',labels[k]);Q('.modelnote').textContent=k==='safety'?T('Colors and paths are explanatory, not a wiring guide. A protective device can fail or fail to detect some hazards.','ពណ៌ និងផ្លូវចរន្តសម្រាប់ពន្យល់ មិនមែនការណែនាំតខ្សែទេ។ ឧបករណ៍ការពារអាចខូច ឬមិនស្គាល់គ្រោះថ្នាក់ខ្លះ។'):T('Motion is slowed or exaggerated for visibility. Charge carriers are already present in the conductors; the electrical signal travels much faster than their drift.','ចលនាត្រូវបានបន្ថយ ឬពង្រីកដើម្បីឱ្យមើលឃើញ។ បន្ទុកមានស្រាប់ក្នុងខ្សែ ហើយសញ្ញាអគ្គិសនីលឿនជាងចលនាអេឡិចត្រុង។')
 }
 function model(){return s.mode==='dc'?dcModel(s,elapsed):s.mode==='inductor'?inductorModel(s,elapsed*.07):s.mode==='transformer'?transformerModel(s):{}}
 function updateStats(force=false){
 const m=model();let data='',msg='',warning=false
 if(s.mode==='dc'){
 data=stat(T('Current','ចរន្ត'),fmt(m.current*1000,2),'mA')+stat(T('Wire resistance','រេស៊ីស្តង់ខ្សែ'),fmt(m.w,3),'Ω')+stat(s.load==='capacitor'?T('Capacitor voltage','តង់ស្យុងកុងដង់សាទ័រ'):T('Resistor / load power','អានុភាពរេស៊ីស្ទ័រ'),fmt(s.load==='capacitor'?m.capV:m.power,3),s.load==='capacitor'?'V':'W')
 if(!s.closed){msg=T('Switch open — no continuous current path.','សៀគ្វីបើក — គ្មានផ្លូវចរន្តពេញលេញ។');warning=true}
 else if(s.material==='rubber'){msg=T('Insulating core — rubber replaces the conductor, breaking the ideal circuit.','ស្នូលអ៊ីសូឡង់ — កៅស៊ូជំនួសស្នូលចម្លង ធ្វើឱ្យសៀគ្វីផ្តាច់។');warning=true}
 else if(s.reverse&&LOADS[s.load].threshold){msg=T('Reverse-biased diode — current is blocked in this ideal model.','ឌីយ៉ូតទិសច្រាស — ចរន្តត្រូវបានរារាំងក្នុងគំរូ។');warning=true}
 else if(s.load==='capacitor'){msg=T('Charging capacitor — current decreases as the voltage across the plates rises.','កុងដង់សាទ័រកំពុងសាក — ចរន្តថយពេលតង់ស្យុងលើបន្ទះកើន។')}
 else msg=T('Complete path — current flows. Higher resistance means less current for the same voltage.','ផ្លូវពេញលេញ — ចរន្តហូរ។ រេស៊ីស្តង់ខ្ពស់ធ្វើឱ្យចរន្តតិចនៅតង់ស្យុងដូចគ្នា។')
 }else if(s.mode==='inductor'){
 data=stat(m.ac?T('RMS current','ចរន្ត RMS'):T('Current','ចរន្ត'),fmt(m.i*1000,2),'mA')+stat(T('Reactance Xₗ','រេអាក់តង់ Xₗ'),fmt(m.x,2),'Ω')+stat(m.ac?T('Current lag','មុំយឺតនៃចរន្ត'):T('Time constant','ថេរពេលវេលា'),fmt(m.ac?m.phase*180/Math.PI:m.tau*1000,2),m.ac?'°':'ms')
 msg=m.ac?T('AC: increasing inductance or frequency increases opposition to changing current.','AC៖ ការកើនអាំងឌុចតង់ ឬប្រេកង់ បង្កើនការរារាំងបម្រែបម្រួលចរន្ត។'):T('DC: current rises gradually toward its steady value; an ideal inductor has no steady DC voltage drop.','DC៖ ចរន្តកើនបន្តិចម្តងៗ។ អាំងឌុចទ័រអុីដេអាល់គ្មានការធ្លាក់តង់ស្យុង DC ថេរ។')
 }else if(s.mode==='transformer'){
 data=stat(T('Primary input','តង់ស្យុងចូលទី១'),'6',m.ac?'V AC':'V DC')+stat(T('Turns ratio N₂/N₁','ផលធៀបជុំ N₂/N₁'),fmt(m.ratio,2))+stat(T('Secondary output','តង់ស្យុងចេញទី២'),fmt(m.secondary,2),'V RMS')
 msg=m.ac?T('Changing magnetic flux induces secondary voltage; this is an ideal unloaded ratio. It does not create energy.','ភ្លុចម៉ាញេទិចប្រែប្រួលបង្កើតតង់ស្យុងទី២។ នេះជាផលធៀបអុីដេអាល់គ្មានបន្ទុក។ មិនបង្កើតថាមពលទេ។'):T('Steady DC cannot sustain secondary voltage. Real transformer windings can overheat on DC. Do not try this with actual equipment.','DC ថេរមិនអាចបង្កើតតង់ស្យុងទី២បន្តទេ។ របុំត្រង់ស្វូពិតអាចក្តៅខ្លាំងជាមួយ DC។ កុំសាកល្បងលើឧបករណ៍ពិត។');warning=!m.ac
 }else{
 const st=s.scenario
 data=stat('L',st==='off'||st==='trip'?T('Interrupted','ផ្តាច់'):T('Energized','មានភ្លើង'))+stat('N',T('Return','ខ្សែត្រឡប់'))+stat('PE',st==='fault'?T('Fault path','ផ្លូវកំហុស'):T('Protective','ការពារ'))
 msg=st==='fault'?T('DANGER — faulty insulation can energize a metal enclosure. Keep away; have a qualified electrician isolate and inspect it.','គ្រោះថ្នាក់ — អ៊ីសូឡង់ខូចអាចធ្វើឱ្យសំបកលោហៈមានតង់ស្យុង។ នៅឱ្យឆ្ងាយ ហើយឱ្យជាងជំនាញផ្តាច់ និងត្រួតពិនិត្យ។'):st==='trip'?T('Protection may interrupt a fault. Do not assume equipment is safe after a trip.','ឧបករណ៍ការពារអាចផ្តាច់ពេលមានបញ្ហា។ កុំសន្មតថាឧបករណ៍មានសុវត្ថិភាពក្រោយផ្តាច់។'):st==='off'?T('This diagram represents isolation. In real life, a qualified person must verify absence of voltage.','គំរូបង្ហាញការផ្តាច់ប្រភព។ ក្នុងជីវិតពិត អ្នកជំនាញត្រូវផ្ទៀងផ្ទាត់ថាគ្មានតង់ស្យុង។'):T('Normal operation does not mean safe to touch. Live and neutral can both be hazardous.','ដំណើរការធម្មតាមិនមានន័យថាប៉ះបានដោយសុវត្ថិភាពទេ។ ខ្សែ L និង N អាចមានគ្រោះថ្នាក់ទាំងពីរ។');warning=true
 }
 if(stats.innerHTML!==data)stats.innerHTML=data
 if(force||status.textContent!==msg){status.classList.toggle('warn',warning);status.textContent=msg}
 }
 function renderDescription(){
 let html=''
 if(s.mode==='dc'){
 const mat=MATERIALS[s.material],l=LOADS[s.load],rows=Object.entries(MATERIALS).map(([k,v])=>{const r=resistance(k),pct=Number.isFinite(r)?pad((Math.log10(r)+1.2)/4.2*100,4,100):100;return '<div class="barRow'+(k===s.material?' current':'')+'"><span>'+T(...v.name)+'</span><span class="barTrack"><i style="--c:'+v.color+';width:'+pct+'%"></i></span><span>'+(!Number.isFinite(r)?T('Insulator','អ៊ីសូឡង់'):fmt(r,3)+' Ω')+'</span></div>'}).join('')
 html='<div class="desc">'+card(T('Why the material matters','ហេតុអ្វីសម្ភារៈសំខាន់'),'<p>'+T(...mat.description)+'</p><div class="formula">R = ρL/A</div><p>'+T('Rubber around metal insulates the outside but does not interrupt the metal path. If rubber replaces the core, the ideal circuit opens. Real insulation can break down; do not rely on ordinary rubber for protection.','កៅស៊ូជុំវិញលោហៈជាអ៊ីសូឡង់ខាងក្រៅ ប៉ុន្តែមិនផ្តាច់ចរន្តក្នុងលោហៈ។ បើកៅស៊ូជំនួសស្នូល សៀគ្វីអុីដេអាល់ត្រូវផ្តាច់។ អ៊ីសូឡង់ពិតអាចខូច។')+'</p><div class="compare"><div class="comparehead">'+T('Resistance comparison','ប្រៀបធៀបរេស៊ីស្តង់')+'<small>'+T('Log scale · ~20 °C','មាត្រដ្ឋានលោការីត · ~20 °C')+'</small></div><div class="bars">'+rows+'</div></div>')+card(T('What the component does','មុខងាររបស់គ្រឿងបង្គុំ'),'<p>'+T(...l.description)+'</p><div class="formula">'+(s.load==='capacitor'?'I(t) = I₀e⁻ᵗ/ᴿᶜ':l.threshold?'I ≈ (V − Vᶠ)/(Rₗ + Rw)':'I = V/(Rₗ + Rw)')+'</div><p>'+T('Conventional current goes from positive toward negative outside a battery. Electrons in a metal drift in the opposite direction. The fuse is an illustrative component, not a shock-protection guarantee.','ចរន្តសន្មតហូរពីប៉ូលវិជ្ជមានទៅអវិជ្ជមានខាងក្រៅថ្ម។ អេឡិចត្រុងក្នុងលោហៈផ្លាស់ទីទិសផ្ទុយ។ ហ្វុយស៊ីបក្នុងគំរូមិនធានាការពារឆក់ទេ។')+'</p>')+'</div>'
 }else if(s.mode==='inductor'){
 html='<div class="desc">'+card(T('Inductance and magnetic energy','អាំងឌុចតង់ និងថាមពលម៉ាញេទិច'),'<p>'+T('An inductor opposes changes in current and stores energy in its magnetic field. More turns can increase inductance, together with core material and coil geometry.','អាំងឌុចទ័ររារាំងបម្រែបម្រួលចរន្ត និងផ្ទុកថាមពលក្នុងដែនម៉ាញេទិច។ ចំនួនជុំ សម្ភារៈស្នូល និងរាងរបុំមានឥទ្ធិពល។')+'</p><div class="formula">U = ½LI²</div>')+card(T('AC versus DC','AC ធៀបនឹង DC'),'<p>'+T('With AC, electron motion reverses and the current lags the voltage in this series RL circuit. At steady DC, the ideal coil acts as a conductor. Opening an inductive circuit can generate high voltage; do not experiment on real equipment.','ក្នុង AC ចលនាអេឡិចត្រុងច្រាសទិស ហើយចរន្តយឺតជាងតង់ស្យុងក្នុងសៀគ្វី RL។ ក្នុង DC ថេរ របុំអុីដេអាល់ដូចជាខ្សែចម្លង។ ការផ្តាច់របុំអាចបង្កើតតង់ស្យុងខ្ពស់។')+'</p><div class="formula">Xₗ = 2πfL · τ = L/R</div>')+'</div>'
 }else if(s.mode==='transformer'){
 html='<div class="desc">'+card(T('How a transformer works','របៀបត្រង់ស្វូដំណើរការ'),'<p>'+T('Alternating current in the primary winding creates changing magnetic flux in the shared core. That change induces an alternating voltage in the secondary winding. Electrons do not travel between the two windings.','ចរន្តឆ្លាស់ក្នុងរបុំទី១បង្កើតភ្លុចម៉ាញេទិចប្រែប្រួលក្នុងស្នូលរួម។ បម្រែបម្រួលនេះបង្កើតតង់ស្យុងឆ្លាស់ក្នុងរបុំទី២។ អេឡិចត្រុងមិនឆ្លងពីរបុំមួយទៅមួយទេ។')+'</p><div class="formula">V₂/V₁ ≈ N₂/N₁</div>')+card(T('Energy and real transformers','ថាមពល និងត្រង់ស្វូពិត'),'<p>'+T('In an ideal transformer, increasing voltage decreases the available current for the same power. Real devices lose some power as heat. This is an ideal low-voltage model, not instructions for connecting a transformer to the mains.','ក្នុងត្រង់ស្វូអុីដេអាល់ ការបង្កើនតង់ស្យុងកាត់បន្ថយចរន្តសម្រាប់អានុភាពដូចគ្នា។ ឧបករណ៍ពិតបាត់បង់ថាមពលជាកម្ដៅ។ នេះជាគំរូតង់ស្យុងទាប មិនមែនវិធីភ្ជាប់ទៅបណ្ដាញភ្លើងទេ។')+'</p>')+'</div>'
 }else{
 html='<section class="warning" style="margin-top:15px"><h3>'+T('Electrical shock can be fatal','ការឆក់អគ្គិសនីអាចបណ្ដាលឱ្យស្លាប់')+'</h3><p>'+T('A shock occurs when current passes through the body; electrocution means a fatal electrical injury. Voltage alone cannot tell you whether contact will kill or injure. Current path, duration, frequency, wet skin, equipment and the power source all matter. Even apparently low-voltage circuits can burn or start fires. Never touch to find out.','ការឆក់កើតពេលចរន្តឆ្លងកាត់រាងកាយ។ Electrocution មានន័យថាស្លាប់ដោយអគ្គិសនី។ តង់ស្យុងតែមួយមិនអាចប្រាប់ថាការប៉ះនឹងស្លាប់ ឬរបួសទេ។ ផ្លូវចរន្ត រយៈពេល ប្រេកង់ ស្បែកសើម ឧបករណ៍ និងប្រភពមានឥទ្ធិពល។ កុំប៉ះដើម្បីសាកល្បង។')+'</p></section><div class="safetygrid">'+[['#ff968c','L · '+T('Live / line','ខ្សែមានភ្លើង'),T('Supplies electrical energy at a voltage relative to neutral or earth. It can cause severe shock.','ផ្គត់ផ្គង់ថាមពលនៅតង់ស្យុងធៀបនឹងណឺត ឬដី។ អាចបណ្ដាលឱ្យឆក់ធ្ងន់។')],['#a7c4ff','N · '+T('Neutral','ខ្សែណឺត'),T('Carries return current in normal operation. It may become hazardous due to faults or wrong wiring. Never assume it is safe to touch.','ដឹកចរន្តត្រឡប់ក្នុងដំណើរការធម្មតា។ អាចមានគ្រោះថ្នាក់ពេលខូច ឬតខ្សែខុស។ កុំសន្មតថាប៉ះបាន។')],['#83e2a6','PE · '+T('Protective earth / ground','ខ្សែដីការពារ'),T('Bonds exposed metal to a protective path so fault protection can operate. It is not the normal load return. A missing or faulty ground can be dangerous. A circuit ground reference is not always protective earth.','ភ្ជាប់សំបកលោហៈទៅផ្លូវការពារ ដើម្បីឱ្យឧបករណ៍ផ្តាច់ពេលខូច។ មិនមែនផ្លូវចរន្តត្រឡប់ធម្មតា។ ខ្សែដីខូច ឬគ្មានខ្សែដីអាចមានគ្រោះថ្នាក់។')]].map(([c,h,p])=>'<article class="card" style="--c:'+c+'"><h3>'+h+'</h3><p>'+p+'</p></article>').join('')+'</div><div class="desc">'+card(T('How to recognize a risk','របៀបសម្គាល់ហានិភ័យ'),'<p>'+T('Treat unknown or damaged wiring as energized. Wire colors vary by location, age and installation; never identify safety from color alone.','ចាត់ទុកខ្សែមិនស្គាល់ ឬខូចថាមានភ្លើង។ ពណ៌ខ្សែខុសគ្នាតាមទីកន្លែង អាយុ និងការតខ្សែ។ កុំកំណត់សុវត្ថិភាពតាមពណ៌តែប៉ុណ្ណោះ។')+'</p><ul class="safetylist">'+safetyChecks.map(([q,a])=>'<li><strong>'+q+'</strong> '+a+'</li>').join('')+'</ul>')+card(T('Prevention and emergency response','ការការពារ និងជួយពេលអាសន្ន'),'<p>'+T('A residual-current device (RCD/GFCI) detects current imbalance and can interrupt some ground faults. It cannot prevent every shock. A circuit breaker or fuse protects primarily against overcurrent.','ឧបករណ៍ RCD/GFCI រកភាពមិនស្មើគ្នានៃចរន្ត និងអាចផ្តាច់កំហុសខ្សែដីខ្លះ។ មិនអាចទប់ស្កាត់ការឆក់គ្រប់ប្រភេទទេ។ កុងតាក់ផ្តាច់ និងហ្វុយស៊ីបការពារចរន្តលើស។')+'</p><ul class="safetylist"><li>'+T('Do not approach fallen power lines or energized equipment in water.','កុំចូលជិតខ្សែភ្លើងធ្លាក់ ឬឧបករណ៍មានភ្លើងក្នុងទឹក។')+'</li><li>'+T('If someone is shocked, do not touch them while they may be energized. Call local emergency services. Shut off power only if you can do so without approaching danger.','បើមានអ្នកឆក់ កុំប៉ះពួកគេនៅពេលអាចមានចរន្ត។ ហៅសង្គ្រោះបន្ទាន់។ ផ្តាច់ប្រភពតែបើអាចធ្វើពីទីសុវត្ថិភាព។')+'</li><li>'+T('Once the scene is confirmed safe, follow emergency dispatcher instructions, including CPR/AED if indicated. Electrical injury needs medical evaluation.','ពេលកន្លែងមានសុវត្ថិភាព សូមអនុវត្តតាមការណែនាំរបស់អ្នកសង្គ្រោះ រួមទាំង CPR/AED បើចាំបាច់។ របួសអគ្គិសនីត្រូវពិនិត្យដោយគ្រូពេទ្យ។')+'</li></ul>')+'</div>'
 }
 description.innerHTML=html
 }
 const questions={
 dc:[T('What happens if rubber replaces the metal core?','តើមានអ្វីកើតឡើងបើកៅស៊ូជំនួសស្នូលលោហៈ?'),[T('Current stops in the ideal model.','ចរន្តឈប់ក្នុងគំរូអុីដេអាល់។'),T('Current increases.','ចរន្តកើន។'),T('Nothing changes.','មិនប្រែប្រួល។')],0,T('Correct — rubber interrupts the conducting path. A rubber sleeve around a metal core does not.','ត្រឹមត្រូវ — កៅស៊ូផ្តាច់ផ្លូវចរន្ត។ ស្រោមកៅស៊ូជុំវិញលោហៈមិនផ្តាច់ទេ។')],
 inductor:[T('At the same AC frequency, what does a larger L do?','នៅប្រេកង់ AC ដូចគ្នា តើ L ធំធ្វើអ្វី?'),[T('Reduces opposition to AC','បន្ថយការរារាំង AC'),T('Increases inductive reactance','បង្កើនរេអាក់តង់'),T('Makes current and voltage always in phase','ធ្វើឱ្យចរន្ត និងតង់ស្យុងស្របផាសជានិច្ច')],1,T('Correct — Xₗ = 2πfL increases as L increases.','ត្រឹមត្រូវ — Xₗ កើនពេល L កើន។')],
 transformer:[T('Why is there no steady secondary voltage with constant DC?','ហេតុអ្វី DC ថេរមិនបង្កើតតង់ស្យុងទី២បន្ត?'),[T('Electrons disappear','អេឡិចត្រុងបាត់'),T('The turns are too large','ចំនួនជុំធំពេក'),T('Magnetic flux is not changing','ភ្លុចម៉ាញេទិចមិនប្រែប្រួល')],2,T('Correct — a changing magnetic flux induces voltage.','ត្រឹមត្រូវ — ភ្លុចម៉ាញេទិចប្រែប្រួលបង្កើតតង់ស្យុង។')],
 safety:[T('You notice a damaged electrical cord. What should you do?','អ្នកឃើញខ្សែអគ្គិសនីខូច។ តើគួរធ្វើអ្វី?'),[T('Keep away, stop using it and report it.','នៅឱ្យឆ្ងាយ ឈប់ប្រើ និងរាយការណ៍។'),T('Assume the color identifies a safe wire.','សន្មតថាពណ៌ខ្សែប្រាប់ពីសុវត្ថិភាព។'),T('Keep using the damaged equipment.','បន្តប្រើឧបករណ៍ខូច។')],0,T('Correct — keep away and seek qualified help. Never use your body to test a circuit.','ត្រឹមត្រូវ — នៅឱ្យឆ្ងាយ និងស្វែងរកអ្នកជំនាញ។ កុំសាកដោយរាងកាយ។')]
 }
 function quizRender(){const [q,a]=questions[s.mode];quiz.innerHTML='<h3>'+T('Check your understanding','ពិនិត្យការយល់ដឹង')+'</h3><p>'+q+'</p><div class="checks">'+a.map((x,i)=>'<button type="button" data-answer="'+i+'">'+x+'</button>').join('')+'</div><div class="feedback" role="status"></div>'}
 function draw(){if(disposed||!canvas.isConnected)return;const m=model();projectScene(canvas,{...camera,labels:labelsOn,macro:inspecting?closeCamera(inspecting):null},g=>{if(inspecting)inspectPart(g,s,m,elapsed,motion,lang,inspecting);else if(s.mode==='dc')drawDC(g,s,m,elapsed,motion,lang);else if(s.mode==='inductor')drawInductor(g,s,m,elapsed,motion,lang);else if(s.mode==='transformer')drawTransformer(g,s,m,elapsed,motion,lang);else drawSafety(g,s,m,elapsed,motion,lang)},lang)}
 let lastDraw=0,lastStats=0
 function tick(now){frame=0;if(disposed||!playing||!visible||document.hidden)return;if(!last)last=now;let dt=Math.min((now-last)/1000,.08);last=now;motion+=dt;elapsed+=dt;if(now-lastDraw>33&&(!inspecting||inspecting==='motor'||inspecting==='meter'&&s.load==='capacitor')){lastDraw=now;draw()}if(now-lastStats>200&&(s.mode==='dc'&&s.load==='capacitor'||s.mode==='inductor'&&s.wave==='dc')){lastStats=now;updateStats()}frame=requestAnimationFrame(tick)}
 function schedule(){cancelAnimationFrame(frame);frame=0;last=0;if(playing&&visible&&!document.hidden)frame=requestAnimationFrame(tick)}
 function redraw(focus=''){renderControls();viewState();renderDescription();quizRender();updateStats(true);playLabel();draw();schedule();if(focus){const el=root.querySelector(focus);el?.focus({preventScroll:true})}}
 function restart(){elapsed=0;motion=0;last=0;updateStats(true);draw();schedule()}
 function handle(e){
 const b=e.target.closest?.('button');if(!b)return
 if(b.dataset.view){
  if(b.dataset.view==='labels'){labelsOn=!labelsOn;viewState();draw()}
  else examine(b.dataset.view==='part'?(inspecting||firstPart()):'')
  return
 }
 if(b.dataset.step){examine(keys[(keys.indexOf(inspecting)+Number(b.dataset.step)+keys.length)%keys.length]);return}
 if(b.dataset.mode){if(s.mode!==b.dataset.mode||inspecting){s.mode=b.dataset.mode;inspecting='';elapsed=motion=0;camera=homeView('');redraw('[data-mode="'+s.mode+'"]')}return}
 if(b.dataset.toggle){const k=b.dataset.toggle,v=b.dataset.value;s[k]=v==='true'?true:v==='false'?false:v;elapsed=motion=0;redraw('[data-toggle="'+k+'"][data-value="'+v+'"]');return}
 if(b.dataset.restart!==undefined){restart();return}
 if(b.dataset.camera){const k=b.dataset.camera;if(k==='play'){playing=!playing;playLabel();schedule()}else if(k==='left')camera.yaw-=.30;else if(k==='right')camera.yaw+=.30;else if(k==='in')camera.zoom=pad(camera.zoom+.12,.65,1.52);else if(k==='out')camera.zoom=pad(camera.zoom-.12,.65,1.52);else if(k==='top'){camera.yaw=0;camera.pitch=1.53}else if(k==='reset')camera=homeView(inspecting);draw();return}
 if(b.dataset.answer!==undefined){const [,a,correct,explain]=questions[s.mode],ok=Number(b.dataset.answer)===correct;quiz.querySelector('.feedback').textContent=ok?explain:T('Try again. Revisit the model explanation.','សាកម្តងទៀត។ អានការពន្យល់គំរូ។');quiz.querySelectorAll('[data-answer]').forEach(x=>x.setAttribute('aria-pressed',String(x===b&&ok)));return}
 if(b.dataset.legacy!==undefined){legacy=!legacy;options.onLegacy?.(legacy);b.setAttribute('aria-expanded',String(legacy));b.textContent=legacy?T('Hide original challenges','លាក់លំហាត់ដើម'):T('Open original level challenges','បើកលំហាត់តាមកម្រិតដើម')}
 }
 function change(e){const el=e.target;if(el===partMenu){examine(el.value);return}if(el.matches('select[data-setting]')){const k=el.dataset.setting;s[k]=['v','inductance','frequency','ratio'].includes(k)?Number(el.value):el.value;if(inspecting&&k==='load'){inspecting=s.load;camera=homeView(inspecting)}elapsed=motion=0;redraw('#cwb-'+k)}}
 root.addEventListener('click',handle);root.addEventListener('change',change)
 canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,camera.yaw,camera.pitch];if(e.pointerType==='mouse')canvas.setPointerCapture(e.pointerId)})
 canvas.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(e.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)*1.5)return;camera.yaw=drag[2]+dx*.012;camera.pitch=pad(drag[3]+dy*.008,.25,1.53);draw()})
 for(const k of ['pointerup','pointercancel','lostpointercapture','pointerleave'])canvas.addEventListener(k,()=>drag=null)
 canvas.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')camera.yaw-=.15;if(e.key==='ArrowRight')camera.yaw+=.15;if(e.key==='ArrowUp')camera.pitch=pad(camera.pitch+.12,.25,1.53);if(e.key==='ArrowDown')camera.pitch=pad(camera.pitch-.12,.25,1.53);draw()}})
 const onVisibility=()=>schedule();document.addEventListener('visibilitychange',onVisibility)
 if('IntersectionObserver' in window){observer=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);schedule()},{rootMargin:'100px'});observer.observe(canvas)}
 redraw()
 return {get state(){return {...s}},get view(){return {part:inspecting,labels:labelsOn,camera:{...camera}}},dispose(){disposed=true;cancelAnimationFrame(frame);observer?.disconnect();root.removeEventListener('click',handle);root.removeEventListener('change',change);document.removeEventListener('visibilitychange',onVisibility)}}
}
// Mount on the existing subject-lab hash. The original four-level challenges remain opt-in.
const style=document.createElement('style');style.id='cwb-site-style';style.textContent='main.cwbOpen:not(.cwbLegacy) > .courses,main.cwbOpen:not(.cwbLegacy) > #lab353Entry{display:none!important} main.cwbOpen #'+MOUNT+'{display:block;grid-column:1/-1;width:100%}';document.head.append(style)
let active,host,lang,main,queued=false,preserved={...DEFAULT}
function sync(){
 queued=false
 const m=document.querySelector('main'),on=location.hash===ROUTE,language=/^km|^kh/.test(document.documentElement.lang)||/[ក-៿]/.test(document.querySelector('aside nav a')?.textContent||'')?'km':'en'
 if(!on||!m){if(active){preserved=active.state;active.dispose();active=null}host?.remove();host=null;main?.classList.remove('cwbOpen','cwbLegacy');main=null;return}
 const anchor=m.querySelector('#scBar')
 if(!anchor&&!document.body.hasAttribute('data-circuit-preview'))return
 if(host?.isConnected&&main===m&&lang===language)return
 const existingView=active?.view
 if(active){preserved=active.state;active.dispose()}host?.remove();main?.classList.remove('cwbOpen','cwbLegacy')
 main=m;lang=language;host=document.createElement('div');host.id=MOUNT;host.lang=language;if(anchor)anchor.after(host);else m.prepend(host)
 main.classList.add('cwbOpen');active=mount(host,language,{state:preserved,view:existingView,legacy:!document.body.hasAttribute('data-circuit-preview'),onLegacy:on=>{main.classList.toggle('cwbLegacy',on);if(on)main.querySelector(':scope > .courses')?.scrollIntoView({behavior:'auto',block:'start'})}})
}
function queue(){if(!queued){queued=true;requestAnimationFrame(sync)}}
const root=document.getElementById('root')||document.body
new MutationObserver(queue).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['lang']})
new MutationObserver(queue).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
addEventListener('hashchange',queue);addEventListener('pageshow',queue);sync()
// Test interface exposes only pure model calculations, never private state or device access.
if(document.body.hasAttribute('data-circuit-preview'))window.SCCCircuitModel=Object.freeze({dcModel,inductorModel,transformerModel,resistance,DEFAULT:Object.freeze(DEFAULT)})
})()
