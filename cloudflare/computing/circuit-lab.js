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
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
`
const pad=(v,min,max)=>Math.max(min,Math.min(max,v)), mix=(a,b,t)=>a+(b-a)*t
const V=(x,y,z=.36)=>[x,y,z]
function interp(a,b,t){return a.map((x,i)=>mix(x,b[i],t))}
function length(p,q){return Math.hypot(...p.map((x,i)=>x-q[i]))}
function along(path,frac){const lengths=path.slice(1).map((p,i)=>length(p,path[i])),total=lengths.reduce((a,b)=>a+b,0);let t=((frac%1+1)%1)*total;for(let i=0;i<lengths.length;i++){if(t<=lengths[i])return interp(path[i],path[i+1],t/(lengths[i]||1));t-=lengths[i]}return path.at(-1)}
function projectScene(canvas,camera,objects,lang){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,zoom=camera.zoom* Math.min(w/12.0,h/8.0)
 const cs=Math.cos(camera.yaw),sn=Math.sin(camera.yaw),sp=Math.sin(camera.pitch),cp=Math.cos(camera.pitch)
 const project=p=>{const [x,y,z]=p,xx=x*cs-y*sn,yy=x*sn+y*cs;return [w*.5+xx*zoom,h*.53+(yy*sp-z*cp)*zoom,yy*cp+z*sp]}
 const bg=ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#071725');bg.addColorStop(.54,'#102f46');bg.addColorStop(1,'#081a29');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)
 const halo=ctx.createRadialGradient(w*.5,h*.40,0,w*.5,h*.40,w*.63);halo.addColorStop(0,'#2181a326');halo.addColorStop(1,'#07121a00');ctx.fillStyle=halo;ctx.fillRect(0,0,w,h)
 const drawn=[],labelled=[]
 const shades=(color,f)=>{const n=parseInt(color.slice(1),16);return 'rgb('+[n>>16&255,n>>8&255,n&255].map(x=>Math.round(pad(x*f,0,255))).join(',')+')'}
 const points=(a)=>a.map(project)
 function poly(ps,color,stroke){const q=points(ps);drawn.push({depth:q.reduce((s,p)=>s+p[2],0)/q.length,paint:()=>{ctx.beginPath();q.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=color;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=Math.max(1,w/900);ctx.stroke()}}})}
 function line(a,b,color,width,glow=false){const p=project(a),q=project(b),s=width*zoom;drawn.push({depth:(p[2]+q[2])/2,paint:()=>{ctx.lineCap='round';if(glow){ctx.shadowColor=color;ctx.shadowBlur=s*3}ctx.strokeStyle=color;ctx.lineWidth=Math.max(1,s);ctx.beginPath();ctx.moveTo(...p.slice(0,2));ctx.lineTo(...q.slice(0,2));ctx.stroke();if(width>.05&&!glow){ctx.shadowBlur=0;ctx.strokeStyle=shades(color,1.45);ctx.lineWidth=Math.max(.7,s*.27);ctx.beginPath();ctx.moveTo(p[0],p[1]-s*.2);ctx.lineTo(q[0],q[1]-s*.2);ctx.stroke()}ctx.shadowBlur=0}})}
 function ball(p,color,r,glow=false){const [x,y,d]=project(p),rr=Math.max(1,r*zoom);drawn.push({depth:d+.04,paint:()=>{let g=ctx.createRadialGradient(x-rr*.32,y-rr*.35,0,x,y,rr);g.addColorStop(0,'#ffffff');g.addColorStop(.27,color);g.addColorStop(1,shades(color,.62));ctx.fillStyle=g;if(glow){ctx.shadowBlur=rr*2.8;ctx.shadowColor=color}ctx.beginPath();ctx.arc(x,y,rr,0,TAU);ctx.fill();ctx.shadowBlur=0}})}
 function box(p,sz,c){const [x,y,z]=p,[a,b,d]=sz,vs=[V(x-a/2,y-b/2,z-d/2),V(x+a/2,y-b/2,z-d/2),V(x+a/2,y+b/2,z-d/2),V(x-a/2,y+b/2,z-d/2),V(x-a/2,y-b/2,z+d/2),V(x+a/2,y-b/2,z+d/2),V(x+a/2,y+b/2,z+d/2),V(x-a/2,y+b/2,z+d/2)];[[[0,1,2,3],.45],[[0,1,5,4],.76],[[1,2,6,5],.55],[[2,3,7,6],.65],[[3,0,4,7],.95],[[4,5,6,7],1.25]].forEach(([ids,f])=>poly(ids.map(i=>vs[i]),shades(c,f),'#10203680'))}
 function cylinder(a,b,r,c,n=12){const d=b.map((x,i)=>x-a[i]),l=Math.hypot(...d);if(!l)return;const e=d.map(x=>x/l),ref=Math.abs(e[2])>.85?[0,1,0]:[0,0,1],cross=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];let u=cross(e,ref),un=Math.hypot(...u);u=u.map(x=>x/un);const v=cross(e,u),ring=(p,i)=>p.map((x,k)=>x+r*(u[k]*Math.cos(i*TAU/n)+v[k]*Math.sin(i*TAU/n)));for(let i=0;i<n;i++)poly([ring(a,i),ring(a,i+1),ring(b,i+1),ring(b,i)],shades(c,.74+.28*Math.sin(i*TAU/n+.5)));poly(Array.from({length:n},(_,i)=>ring(a,i)),shades(c,.84));poly(Array.from({length:n},(_,i)=>ring(b,i)),shades(c,1.12))}
 function label(p,name,accent='#bde9f3'){labelled.push({p:project(p),name,accent})}
 // Raised PCB-style board and grid. The diagram is schematic, never wiring instructions.
 const board=[V(-4.65,-2.52,-.12),V(4.65,-2.52,-.12),V(4.65,2.52,-.12),V(-4.65,2.52,-.12)]
 const p=points(board);ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle='#0a293b';ctx.fill();ctx.strokeStyle='#24566b';ctx.lineWidth=2;ctx.stroke()
 ctx.strokeStyle='#28566c70';ctx.lineWidth=Math.max(.65,w/1400);for(let x=-4.5;x<=4.51;x+=.5){const a=project(V(x,-2.5,-.1)),b=project(V(x,2.5,-.1));ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}for(let y=-2.5;y<=2.51;y+=.5){const a=project(V(-4.5,y,-.1)),b=project(V(4.5,y,-.1));ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
 const api={line,ball,box,cylinder,label,poly,path:(ps,c,r,g=false)=>ps.slice(1).forEach((p,i)=>line(ps[i],p,c,r,g))}
 objects(api)
 drawn.sort((a,b)=>a.depth-b.depth).forEach(a=>a.paint())
 // Screen-space labels with small leader lines and collision avoidance.
 const used=[],fs=pad(w/47,13,24);ctx.font='650 '+fs+'px system-ui,"Noto Sans Khmer",sans-serif';ctx.textBaseline='middle'
 labelled.forEach(({p:[x,y],name,accent})=>{const tw=Math.min(w-12,ctx.measureText(name).width+18),th=fs+13;let px=pad(x-tw/2,6,w-tw-6),py=pad(y-th-7,7,h-th-7);for(let i=0;i<6&&used.some(b=>px<b.x+b.w+3&&px+tw+3>b.x&&py<b.y+b.h+3&&py+th+3>b.y);i++)py=pad(py+(py<y?-(th+4):th+4),7,h-th-7);used.push({x:px,y:py,w:tw,h:th});ctx.strokeStyle=accent+'77';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(pad(x,px+4,px+tw-4),py+th);ctx.stroke();ctx.fillStyle='#071c2be8';ctx.strokeStyle=accent+'bd';ctx.beginPath();ctx.roundRect(px,py,tw,th,Math.min(9,th/2));ctx.fill();ctx.stroke();ctx.fillStyle=accent;ctx.textAlign='center';ctx.fillText(name,px+tw/2,py+th/2,tw-8)})
}
const GOLD='#e6a951',CYAN='#66dbff',GREEN='#6cedb7',RED='#ff7f77',STEEL='#9cafc5',VIOLET='#ce9bff'
const electrons=(g,path,offset,count,c=CYAN,move=true)=>{for(let k=0;k<count;k++)g.ball(along(path,k/count+(move?offset:0)),c,.075,true)}
const coil=(x0,x1,y,z,turns,r)=>Array.from({length:turns*20+1},(_,i)=>{const f=i/(turns*20),a=f*TAU*turns;return V(mix(x0,x1,f),y+r*Math.sin(a),z+r*Math.cos(a))})
function field(g,center,rx,ry,z,phase,color=VIOLET){for(let k=0;k<3;k++){const a=rx*(1+.28*k),b=ry*(1+.28*k),pts=Array.from({length:41},(_,i)=>{const theta=i/40*TAU;return V(center[0]+a*Math.cos(theta),center[1]+b*Math.sin(theta),z+.15*Math.sin(theta+phase))});g.path(pts,color,.024,true);g.ball(along(pts,phase/TAU+k*.29),color,.065,true)}}
function battery(g,voltage){g.box(V(0,1.65,.44),[2.34,.72,.67],'#0e8d80');g.box(V(0,1.65,.79),[2.34,.72,.09],'#237e78');g.cylinder(V(-1.27,1.65,.36),V(-1.14,1.65,.36),.15,STEEL);g.cylinder(V(1.12,1.65,.36),V(1.28,1.65,.36),.15,GOLD);g.label(V(0,1.65,.9),'−  '+voltage+' V  +',GREEN)}
function switchPart(g,closed,lang){g.box(V(-3.65,.02,.16),[.60,1.2,.24],'#294c61');const a=V(-3.65,.58,.37),b=V(-3.65,-.58,.37);g.ball(a,GOLD,.13);g.ball(b,GOLD,.13);g.cylinder(a,closed?b:V(-3.65,-.33,.97),.08,closed?GREEN:'#ffb271');g.label(V(-3.65,.0,.91),closed?tr(lang,'Switch ON','បិទសៀគ្វី'):tr(lang,'Switch open','បើកសៀគ្វី'),closed?GREEN:RED)}
function loadPart(g,s,m,time,lang){
 const active=m.current>.00005,x=0,y=-1.65,z=.36
 if(s.load==='lamp'){g.cylinder(V(-.60,y,z),V(.60,y,z),.26,'#9c9da5');g.cylinder(V(0,y,.42),V(0,y,.78),.34,'#8d9bab');g.ball(V(0,y,1.02),active?'#ffe998':'#9caab7',.47,active);g.label(V(0,y,1.55),tr(lang,'Lamp','អំពូល'),active?'#ffedab':STEEL)}
 else if(s.load==='motor'){g.cylinder(V(-.71,y,z+.16),V(.71,y,z+.16),.42,'#6590b2');g.cylinder(V(.72,y,z+.16),V(1.1,y,z+.16),.1,GOLD);const a=time*5*pad(m.current*5,0,1);for(let i=0;i<4;i++){const b=a+i*TAU/4;g.line(V(1.1,y,z+.16),V(1.1,y+Math.cos(b)*.52,z+.16+Math.sin(b)*.52),CYAN,.14)}g.label(V(0,y,1.12),tr(lang,'DC motor','ម៉ូទ័រ DC'),CYAN)}
 else if(s.load==='capacitor'){for(const i of [-1,1]){g.box(V(i*.23,y,.48),[.15,.67,.86],i===-1?'#74c5eb':'#ea9e55');g.line(V(i*1.15,y,z),V(i*.31,y,z),GOLD,.09)}for(let i=0;i<7;i++){const u=i/6-.5;g.ball(V(-.13,y+u*.51,.7),CYAN,.052);if(m.capV/s.v>i/7)g.ball(V(.13,y+u*.51,.7),RED,.052,true)}g.label(V(0,y,1.14),fmt(m.capV,2)+' V',CYAN)}
 else if(s.load==='led'||s.load==='diode'){g.cylinder(V(-.77,y,z),V(-.15,y,z),.23,'#657488');g.cylinder(V(-.42,y,z),V(-.35,y,z),.24,'#f4e7d6');g.cylinder(V(.35,y,z),V(.98,y,z),.13,'#d0a36a');if(s.load==='led'){g.cylinder(V(.45,y,.40),V(.45,y,.63),.23,'#9b8c8c');g.ball(V(.45,y,.81),active?'#66ffb0':'#496f6b',.25,active)}g.label(V(0,y,1.10),tr(lang,s.load==='led'?'LED + R':'Diode + R',s.load==='led'?'LED + R':'ឌីយ៉ូត + R'),active?GREEN:STEEL)}
 else {g.cylinder(V(-.85,y,z),V(.85,y,z),.25,'#d4b27b');for(const [u,c] of [[-.55,'#79472d'],[-.3,'#f19b52'],[.06,'#282c38'],[.57,'#e9c85c']])g.cylinder(V(u-.06,y,z),V(u+.06,y,z),.257,c);g.label(V(0,y,.98),'47 Ω',GOLD)}
}
function drawDC(g,s,m,time,motion,lang){
 const path=[V(-1.25,1.65),V(-3.65,1.65),V(-3.65,.58),V(-3.65,-.58),V(-3.65,-1.65),V(-1.15,-1.65),V(1.15,-1.65),V(3.65,-1.65),V(3.65,1.65),V(1.25,1.65)]
 // Separate metal wire paths, not a visually false closed circuit at the switch or insulator.
 g.path(path.slice(0,3),GOLD,.105);g.path(path.slice(3,5),GOLD,.105);g.path(path.slice(6),GOLD,.105)
 const a=path[4],b=path[5],mat=MATERIALS[s.material];g.line(a,b,mat.color,.145)
 if(s.coated&&s.material!=='rubber'){g.cylinder(interp(a,b,.14),interp(a,b,.72),.20,'#47516d');g.cylinder(interp(a,b,.60),interp(a,b,.77),.19,'#53627c');g.line(interp(a,b,.71),interp(a,b,1),mat.color,.10)}
 g.label(V(-2.48,-1.65,.88),tr(lang,...mat.name),s.material==='rubber'?RED:'#e8d8c1')
 battery(g,s.v);switchPart(g,s.closed,lang);loadPart(g,s,m,time,lang)
 // Fuse and ammeter are distinct components. The fuse is illustrative, not a safety rating.
 g.cylinder(V(1.76,1.65,.36),V(2.82,1.65,.36),.17,'#7ca9b9');g.cylinder(V(1.72,1.65,.36),V(1.93,1.65,.36),.18,STEEL);g.cylinder(V(2.63,1.65,.36),V(2.85,1.65,.36),.18,STEEL);g.label(V(2.28,1.65,.83),tr(lang,'Fuse','ហ្វុយស៊ីប'),STEEL)
 g.box(V(3.65,-.08,.48),[.77,.94,.54],'#244965');g.box(V(3.65,-.08,.78),[.56,.72,.06],'#162b3f');g.label(V(3.65,-.08,1.04),fmt(m.current*1000,2)+' mA',CYAN)
 const speed=m.current>1e-6?pad(Math.sqrt(m.current)*.32,0,.24):0
 if(speed>0){if(s.load==='capacitor'){// Charge accumulates on the plates; electrons do not pass through the dielectric.
   electrons(g,[...path.slice(0,6),V(-.31,-1.65)],motion*speed,9,CYAN,true)
   electrons(g,[V(.31,-1.65),...path.slice(6)],motion*speed,9,CYAN,true)
  }else electrons(g,path,motion*speed,18,CYAN,true)}else{electrons(g,path.slice(0,3),0,4,CYAN,false);electrons(g,path.slice(6),0,7,CYAN,false);if(s.material!=='rubber')electrons(g,[a,b],0,3,CYAN,false)}
}
function drawInductor(g,s,m,time,motion,lang){
 const n=s.inductance===10?5:s.inductance===47?8:s.inductance===100?12:17,r=.43+s.inductance/800
 const helix=coil(-1.30,1.30,-1.55,.69,n,r),start=helix[0],end=helix.at(-1)
 const path=[V(-1.1,1.65),V(-3.65,1.65),V(-3.65,-1.55),V(-1.3,-1.55),start,...helix.slice(1),V(1.3,-1.55),V(3.65,-1.55),V(3.65,1.65),V(1.1,1.65)]
 g.path(path.slice(0,5),GOLD,.10);g.path(helix,'#e8a66c',.115);g.path(path.slice(-5),GOLD,.10)
 g.cylinder(V(-1.50,-1.55,.69),V(1.50,-1.55,.69),r*.5,'#31495d')
 const phase=motion*2.5,osc=m.ac?Math.sin(phase-m.phase):1
 field(g,V(0,-1.55),1.68,r+.18,.48,phase,VIOLET)
 g.box(V(0,1.65,.43),[2.25,.85,.68],'#30598a');g.label(V(0,1.65,.96),m.ac?'6 V AC RMS':'6 V DC',CYAN);g.label(V(0,-1.55,1.67),s.inductance+' mH',GOLD)
 g.cylinder(V(3.65,-.72,.36),V(3.65,.62,.36),.22,'#b58460');g.label(V(3.65,0,.92),'24 Ω',GOLD)
 const shift=m.ac?.035*Math.sin(phase-m.phase)*pad(m.i/.25,.08,1):motion*pad(m.i/.25,0,1)*.09
 electrons(g,path,shift,22,CYAN,m.i>1e-6)
}
function drawTransformer(g,s,m,time,motion,lang){
 // Two separate windings share a core, with no electron path between them.
 const phase=motion*2.4,n1=10,n2=s.ratio===.5?5:s.ratio===1?10:20
 g.box(V(-1.60,0,.78),[.42,2.76,1.05],'#60748d');g.box(V(1.60,0,.78),[.42,2.76,1.05],'#60748d');g.box(V(0,-1.18,.78),[3.22,.43,1.05],'#7489a1');g.box(V(0,1.18,.78),[3.22,.43,1.05],'#7489a1')
 const wind=(x,turns)=>Array.from({length:turns*16+1},(_,i)=>{let t=i/(turns*16),a=t*TAU*turns;return V(x+.51*Math.cos(a),mix(-.94,.94,t),.83+.72*Math.sin(a))})
 const p=wind(-1.60,n1),q=wind(1.60,n2)
 g.path(p,'#e9a159',.105);g.path(q,'#75e8b9',.105)
 const primary=[V(-3.5,-.64),V(-3.5,-1.8),V(-2.1,-1.8),p[0],...p.slice(1),V(-2.1,1.8),V(-3.5,1.8),V(-3.5,.64)]
 const secondary=[V(3.5,-.64),V(3.5,-1.8),V(2.1,-1.8),q[0],...q.slice(1),V(2.1,1.8),V(3.5,1.8),V(3.5,.64)]
 g.path(primary.slice(0,4),GOLD,.10);g.path(primary.slice(-4),GOLD,.10);g.path(secondary.slice(0,4),GREEN,.10);g.path(secondary.slice(-4),GREEN,.10)
 g.box(V(-3.5,0,.53),[.85,1.24,.75],'#315a82');g.label(V(-3.5,0,1.05),m.ac?'6 V AC':'6 V DC',CYAN)
 g.cylinder(V(3.5,-.64,.36),V(3.5,.64,.36),.20,'#a97a52');g.ball(V(3.5,0,.95),m.ac?'#ffe78e':'#79909b',.33,m.ac);g.label(V(3.5,0,1.42),fmt(m.secondary,1)+' V AC',m.ac?GREEN:STEEL)
 g.label(V(-1.6,0,1.85),tr(lang,'Primary','របុំទី១'),GOLD);g.label(V(1.6,0,1.85),tr(lang,'Secondary','របុំទី២'),GREEN)
 if(m.ac){const flux=VIOLET;const loop=[V(-1.60,-1.18,1.35),V(1.60,-1.18,1.35),V(1.60,1.18,1.35),V(-1.60,1.18,1.35),V(-1.60,-1.18,1.35)];g.path(loop,flux,.045,true);g.ball(along(loop,phase/TAU),flux,.09,true);electrons(g,primary,.035*Math.sin(phase),18,CYAN);electrons(g,secondary,.035*Math.sin(phase),18,GREEN)}
}
function drawSafety(g,s,m,time,motion,lang){
 const fault=s.scenario==='fault'||s.scenario==='trip',off=s.scenario==='trip'||s.scenario==='off',wireLive=fault&&!off
 const live=[V(-3.65,-1.65),V(-1.95,-1.65),V(-.25,-1.65),V(.9,-1.65),V(2.18,-1.65),V(2.18,-.73)]
 const neutral=[V(2.18,.73),V(2.18,1.65),V(-3.65,1.65)]
 const earth=[V(2.83,.73),V(2.83,2.1),V(-2.2,2.1),V(-2.2,1.65)]
 g.box(V(-3.65,0,.60),[.92,3.45,.85],'#304c63');g.label(V(-3.65,0,1.15),tr(lang,'Supply','ប្រភព'),STEEL)
 g.box(V(-1.05,-1.65,.51),[1.20,.76,.67],off?'#6a7f88':'#346b75');g.label(V(-1.05,-1.65,1.12),off?tr(lang,'RCD opened','RCD ផ្តាច់'):tr(lang,'Protection','ការការពារ'),off?GREEN:CYAN)
 g.path(live,off?'#865f5f':'#e96e5d',.12);g.path(neutral,'#779ee3',.12);g.path(earth,'#62c68b',.13)
 g.box(V(2.4,0,.58),[1.95,1.65,.96],wireLive?'#915449':'#8797a7');g.box(V(2.4,0,1.11),[1.40,1.15,.10],wireLive?'#e57666':'#3b6878');g.label(V(2.4,0,1.27),wireLive?tr(lang,'Danger: live case','គ្រោះថ្នាក់៖ សំបកមានចរន្ត'):tr(lang,'Metal case','សំបកលោហៈ'),wireLive?RED:STEEL)
 g.label(V(-2.8,-1.65,.64),'L · '+tr(lang,'Live','ខ្សែភ្លើង'),RED);g.label(V(-2.8,1.65,.65),'N · '+tr(lang,'Neutral','ណឺត'),'#9bbdff');g.label(V(0,2.1,.65),'PE · '+tr(lang,'Earth','ដី'),GREEN)
 // The ground symbol is conceptual; no real installation details or human exposure calculation.
 for(let i=0;i<3;i++)g.line(V(-2.2-(.30-i*.09),2.35+i*.09,.13),V(-2.2+(.30-i*.09),2.35+i*.09,.13),GREEN,.045)
 if(!off){const shift=.025*Math.sin(motion*2.4);electrons(g,live,shift,10,'#ffd2a7');electrons(g,neutral,-shift,10,'#b4d5ff');if(fault){g.line(V(2.17,-.72,.61),V(2.72,.5,1.0),RED,.10,true);g.label(V(2.68,.0,1.62),tr(lang,'Insulation fault','អ៊ីសូឡង់ខូច'),RED);electrons(g,earth,shift,8,GREEN)}}
}
function mount(host,lang,options={}){
 const T=(a,b)=>tr(lang,a,b),s={...DEFAULT,...options.state},root=host.shadowRoot||host.attachShadow({mode:'open'})
 let frame=0,last=0,motion=0,elapsed=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,legacy=false,observer,disposed=false
 let camera={yaw:-.20,pitch:.64,zoom:1},canvas,drag=null,modeContent,controlPanel,stats,status,description,quiz,legend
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
 root.innerHTML='<style>'+styles+'</style><section class="cwb" lang="'+lang+'"><header class="title"><div><a class="back" href="#learn/physical">← '+T('Physical Sciences','វិទ្យាសាស្ត្ររូបវិទ្យា')+'</a><h1>'+T('Electricity & circuits lab','ពិសោធន៍អគ្គិសនី និងសៀគ្វី')+'</h1><p>'+T('Build a virtual circuit, watch charge move and discover what each component does. Compare materials, coils and transformers, then learn how to recognize electrical danger.','បង្កើតសៀគ្វីនិម្មិត មើលចលនាបន្ទុក និងស្វែងយល់មុខងាររបស់គ្រឿងបង្គុំ។ ប្រៀបធៀបសម្ភារៈ របុំខ្សែ ត្រង់ស្វូ និងសុវត្ថិភាពអគ្គិសនី។')+'</p></div></header><nav class="modebar" aria-label="'+T('Experiment','ពិសោធន៍')+'"></nav><div class="layout"><div><section class="model" aria-label="'+T('Interactive 3D simulation','គំរូ 3D អន្តរកម្ម')+'"><div class="modelhead"><b>◇ '+T('Interactive 3D','3D អន្តរកម្ម')+'</b><span>'+T('Drag sideways to rotate','អូសទៅឆ្វេង ឬស្តាំដើម្បីបង្វិល')+'</span></div><canvas width="960" height="665" tabindex="0" role="img"></canvas><div class="modeltools"><button type="button" data-camera="play" aria-pressed="'+playing+'"></button><button type="button" data-camera="left" aria-label="'+T('Rotate left','បង្វិលឆ្វេង')+'">↶</button><button type="button" data-camera="right" aria-label="'+T('Rotate right','បង្វិលស្តាំ')+'">↷</button><button type="button" data-camera="out" aria-label="'+T('Zoom out','បង្រួម')+'">−</button><button type="button" data-camera="in" aria-label="'+T('Zoom in','ពង្រីក')+'">+</button><button type="button" data-camera="top">'+T('Top','ពីលើ')+'</button><button type="button" data-camera="reset">'+T('Reset view','កំណត់ទិដ្ឋភាពឡើងវិញ')+'</button></div><div class="legend"></div><p class="modelnote"></p></section><div class="stats"></div><div class="status" role="status"></div></div><section class="controls" aria-label="'+T('Experiment settings','ការកំណត់ពិសោធន៍')+'"></section></div><div class="description"></div><section class="check" aria-label="'+T('Check your understanding','ពិនិត្យការយល់ដឹង')+'"></section><footer class="foot"><div class="sources">'+T('References:','ឯកសារយោង៖')+' <a href="https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance" target="_blank" rel="noopener">OpenStax · R</a><a href="https://openstax.org/books/university-physics-volume-2/pages/15-6-transformers" target="_blank" rel="noopener">OpenStax · AC</a><a href="https://www.osha.gov/etools/construction/electrical-incidents/grounding" target="_blank" rel="noopener">OSHA · Grounding</a><a href="https://www.osha.gov/etools/construction/electrical-incidents/ground-fault-circuit-interrupters" target="_blank" rel="noopener">GFCI</a><a href="https://cpr.heart.org/en/resuscitation-science/first-aid-guidelines/first-aid/" target="_blank" rel="noopener">AHA · First aid</a></div>'+(options.legacy?'<button type="button" class="legacy" data-legacy aria-expanded="false">'+T('Open original level challenges','បើកលំហាត់តាមកម្រិតដើម')+'</button>':'')+'</footer></section>'
 const Q=q=>root.querySelector(q)
 canvas=Q('canvas');modeContent=Q('.modebar');controlPanel=Q('.controls');stats=Q('.stats');status=Q('.status');description=Q('.description');quiz=Q('.check');legend=Q('.legend')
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
 canvas.setAttribute('aria-label',labels[k]);Q('.modelnote').textContent=k==='safety'?T('Colors and paths are explanatory, not a wiring guide. A protective device can fail or fail to detect some hazards.','ពណ៌ និងផ្លូវចរន្តសម្រាប់ពន្យល់ មិនមែនការណែនាំតខ្សែទេ។ ឧបករណ៍ការពារអាចខូច ឬមិនស្គាល់គ្រោះថ្នាក់ខ្លះ។'):T('Motion is slowed or exaggerated for visibility. Charge carriers are already present in the conductors; the electrical signal travels much faster than their drift.','ចលនាត្រូវបានបន្ថយ ឬពង្រីកដើម្បីឱ្យមើលឃើញ។ បន្ទុកមានស្រាប់ក្នុងខ្សែ ហើយសញ្ញាអគ្គិសនីលឿនជាងចលនាអេឡិចត្រុង។')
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
 function draw(){if(disposed||!canvas.isConnected)return;const m=model();projectScene(canvas,camera,g=>{if(s.mode==='dc')drawDC(g,s,m,elapsed,motion,lang);else if(s.mode==='inductor')drawInductor(g,s,m,elapsed,motion,lang);else if(s.mode==='transformer')drawTransformer(g,s,m,elapsed,motion,lang);else drawSafety(g,s,m,elapsed,motion,lang)},lang)}
 let lastDraw=0,lastStats=0
 function tick(now){frame=0;if(disposed||!playing||!visible||document.hidden)return;if(!last)last=now;let dt=Math.min((now-last)/1000,.08);last=now;motion+=dt;elapsed+=dt;if(now-lastDraw>29){lastDraw=now;draw()}if(now-lastStats>200&&(s.mode==='dc'&&s.load==='capacitor'||s.mode==='inductor'&&s.wave==='dc')){lastStats=now;updateStats()}frame=requestAnimationFrame(tick)}
 function schedule(){cancelAnimationFrame(frame);frame=0;last=0;if(playing&&visible&&!document.hidden)frame=requestAnimationFrame(tick)}
 function redraw(focus=''){renderControls();renderDescription();quizRender();updateStats(true);playLabel();draw();schedule();if(focus){const el=root.querySelector(focus);el?.focus({preventScroll:true})}}
 function restart(){elapsed=0;motion=0;last=0;updateStats(true);draw();schedule()}
 function handle(e){
 const b=e.target.closest?.('button');if(!b)return
 if(b.dataset.mode){if(s.mode!==b.dataset.mode){s.mode=b.dataset.mode;elapsed=motion=0;camera={yaw:-.20,pitch:.64,zoom:1};redraw('[data-mode="'+s.mode+'"]')}return}
 if(b.dataset.toggle){const k=b.dataset.toggle,v=b.dataset.value;s[k]=v==='true'?true:v==='false'?false:v;elapsed=motion=0;redraw('[data-toggle="'+k+'"][data-value="'+v+'"]');return}
 if(b.dataset.restart!==undefined){restart();return}
 if(b.dataset.camera){const k=b.dataset.camera;if(k==='play'){playing=!playing;playLabel();schedule()}else if(k==='left')camera.yaw-=.30;else if(k==='right')camera.yaw+=.30;else if(k==='in')camera.zoom=pad(camera.zoom+.12,.65,1.52);else if(k==='out')camera.zoom=pad(camera.zoom-.12,.65,1.52);else if(k==='top'){camera.yaw=0;camera.pitch=1.53}else if(k==='reset')camera={yaw:-.2,pitch:.64,zoom:1};draw();return}
 if(b.dataset.answer!==undefined){const [,a,correct,explain]=questions[s.mode],ok=Number(b.dataset.answer)===correct;quiz.querySelector('.feedback').textContent=ok?explain:T('Try again. Revisit the model explanation.','សាកម្តងទៀត។ អានការពន្យល់គំរូ។');quiz.querySelectorAll('[data-answer]').forEach(x=>x.setAttribute('aria-pressed',String(x===b&&ok)));return}
 if(b.dataset.legacy!==undefined){legacy=!legacy;options.onLegacy?.(legacy);b.setAttribute('aria-expanded',String(legacy));b.textContent=legacy?T('Hide original challenges','លាក់លំហាត់ដើម'):T('Open original level challenges','បើកលំហាត់តាមកម្រិតដើម')}
 }
 function change(e){const el=e.target;if(el.matches('select[data-setting]')){const k=el.dataset.setting;s[k]=['v','inductance','frequency','ratio'].includes(k)?Number(el.value):el.value;elapsed=motion=0;redraw('#cwb-'+k)}}
 root.addEventListener('click',handle);root.addEventListener('change',change)
 canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,camera.yaw,camera.pitch];if(e.pointerType==='mouse')canvas.setPointerCapture(e.pointerId)})
 canvas.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(e.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)*1.5)return;camera.yaw=drag[2]+dx*.012;camera.pitch=pad(drag[3]+dy*.008,.25,1.53);draw()})
 for(const k of ['pointerup','pointercancel','lostpointercapture','pointerleave'])canvas.addEventListener(k,()=>drag=null)
 canvas.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')camera.yaw-=.15;if(e.key==='ArrowRight')camera.yaw+=.15;if(e.key==='ArrowUp')camera.pitch=pad(camera.pitch+.12,.25,1.53);if(e.key==='ArrowDown')camera.pitch=pad(camera.pitch-.12,.25,1.53);draw()}})
 const onVisibility=()=>schedule();document.addEventListener('visibilitychange',onVisibility)
 if('IntersectionObserver' in window){observer=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);schedule()},{rootMargin:'100px'});observer.observe(canvas)}
 redraw()
 return {get state(){return {...s}},dispose(){disposed=true;cancelAnimationFrame(frame);observer?.disconnect();root.removeEventListener('click',handle);root.removeEventListener('change',change);document.removeEventListener('visibilitychange',onVisibility)}}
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
 if(active){preserved=active.state;active.dispose()}host?.remove();main?.classList.remove('cwbOpen','cwbLegacy')
 main=m;lang=language;host=document.createElement('div');host.id=MOUNT;host.lang=language;if(anchor)anchor.after(host);else m.prepend(host)
 main.classList.add('cwbOpen');active=mount(host,language,{state:preserved,legacy:!document.body.hasAttribute('data-circuit-preview'),onLegacy:on=>{main.classList.toggle('cwbLegacy',on);if(on)main.querySelector(':scope > .courses')?.scrollIntoView({behavior:'auto',block:'start'})}})
}
function queue(){if(!queued){queued=true;requestAnimationFrame(sync)}}
const root=document.getElementById('root')||document.body
new MutationObserver(queue).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['lang']})
new MutationObserver(queue).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
addEventListener('hashchange',queue);addEventListener('pageshow',queue);sync()
// Test interface exposes only pure model calculations, never private state or device access.
if(document.body.hasAttribute('data-circuit-preview'))window.SCCCircuitModel=Object.freeze({dcModel,inductorModel,transformerModel,resistance,DEFAULT:Object.freeze(DEFAULT)})
})()
