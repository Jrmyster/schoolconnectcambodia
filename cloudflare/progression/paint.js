function shade(k,m){return "#"+[1,3,5].map(i=>Math.round(parseInt(k.slice(i,i+2),16)*m).toString(16).padStart(2,"0")).join("")}
const canvas=$('world'),ctx=canvas.getContext('2d')
let clock=0,holding,last=0
const ink='#123d43',aqua='#58e7c6',sun='#ffcc70',blue='#5fa6ff',leaf='#a5e478',coral='#ff8875',milk='#ecf7ef',grape='#ccadff'
function render(){
 let W=canvas.clientWidth,H=canvas.clientHeight,r=Math.min(devicePixelRatio||1,2)
 if(!W||!H)return
 if(canvas.width!==Math.round(W*r)||canvas.height!==Math.round(H*r)){canvas.width=Math.round(W*r);canvas.height=Math.round(H*r)}
 if(board){
  ctx.resetTransform();hits=[]
  const cat=['M','C','G','T','T','P','G','E','L','L','H','L','A','G','H','T'][id]
  story(canvas,{id:500+N,cat},yaw,tilt,clock,{x:2,y:3,value:3,fraction:.6,fmt,pick:-1,hues:document.documentElement.sccHues,zoom:.99,cards,slots,rows,mark,pixel:r,anchors:hits});return
 }
 const c=ctx,cos=Math.cos,sin=Math.sin,pi=Math.PI,scale=Math.min(W/9.1,H/6.6)
 c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,W,H)
 const cx=W*(.5+.18*sin(yaw)),cy=H*.65
 const pool=ctx.createRadialGradient(cx,cy,0,cx,cy,W*.45)
 pool.addColorStop(0,'#49dada33');pool.addColorStop(1,'#1b60a000')
 c.fillStyle=pool;c.fillRect(0,0,W,H)
 c.save();c.translate(W/2,H*.74);c.scale(1,.12+.2*sin(tilt))
 const contact=c.createRadialGradient(0,0,0,0,0,scale*3.8)
 contact.addColorStop(0,'#030b23b0');contact.addColorStop(1,'#00082000')
 c.fillStyle=contact;c.fillRect(-scale*4,-scale*4,scale*8,scale*8);c.restore()
 const project=([X,Y,Z])=>{let u=X*cos(yaw)+Z*sin(yaw),d=Z*cos(yaw)-X*sin(yaw);return [W/2+scale*u,H*.51+scale*(d*sin(tilt)-Y*cos(tilt)),d*cos(tilt)+Y*sin(tilt)]}
 let layer=[],tags=[],offset=0
 const stroke=(p,k,w=1,fill='',extra=0)=>{const v=p.map(project)
 layer.push([v.reduce((s,k)=>s+k[2],0)/v.length+extra+offset,()=>{c.beginPath();for(let i=0;i<v.length;i++)c[i?'lineTo':'moveTo'](v[i][0],v[i][1]);if(fill){c.closePath();c.fillStyle=fill;c.fill()
  if(v.length===4){const shine=c.createLinearGradient(v[0][0],v[0][1],v[2][0]+.01,v[2][1]+.01)
   shine.addColorStop(0,'#ddffff57');shine.addColorStop(.4,'#fff1');shine.addColorStop(1,'#020e372e');c.fillStyle=shine;c.fill()}
  }if(k){c.strokeStyle=k;c.lineWidth=w;c.stroke()}}])}
 const line=(p,q,k,w=2)=>stroke([p,q],k,w)
 const diag=(p,q,t)=>p.map((e,i)=>e+(q[i]-e)*t)
 const ball=(p,size,hue)=>{const [u,v,z]=project(p),s=size*scale
 layer.push([z+.02,()=>{const g=c.createRadialGradient(u-s*.33,v-s*.38,0,u,v,s);g.addColorStop(0,milk);g.addColorStop(.35,hue);g.addColorStop(1,shade(hue,.46));c.beginPath();c.arc(u,v,s,0,pi*2);c.fillStyle=g;c.fill()}])}
 function cube(X,Y,Z,w,h,d,k,lean=0){
  const p=Array.from({length:8},(_,j)=>{let b=(j&4?1:-1)*d/2;return [X+(j&1?1:-1)*w/2,Y+(j&2?1:-1)*h/2+b*lean,Z+b]})
  for(const [ix,light] of [[[0,1,3,2],.7],[[4,5,7,6],.8],[[0,2,6,4],.57],[[1,3,7,5],.61],[[0,1,5,4],.38],[[2,3,7,6],1]])stroke(ix.map(i=>p[i]),'#07273388',.65,shade(k,light))
 }
 const pos=(i,n,step=1)=>(i-(n-1)/2)*step
 const ring=(p,r,k)=>{for(let i=0;i<60;i++){const f=j=>[p[0]+r*cos(pi*j/30),p[1],p[2]+r*sin(pi*j/30)];line(f(i),f(i+1),k,1.5)}}
 const note=(p,s,k=milk)=>tags.push([project(p),String(s),k])
 function cable(p,q,k=aqua){
  line(p,q,k,2.4);for(let i=3;i>=0;i--)ball(diag(p,q,((clock*.32)+1-i*.04)%1),.078-i*.017,i?k:sun)
 }
 for(let j=-4;j<=4;j++){
  stroke([[j,-1.48,-4],[j,-1.48,4]],'#579aa43b',.8,'',-15)
  stroke([[-4,-1.48,j],[4,-1.48,j]],'#579aa43b',.8,'',-15)
 }
 hits=[]; const B=L>0&&L<3||L===3&&show&&secret===1
 const alt=L===3&&!show
 const available=B||alt
 /*GEOMETRY*/ else if(id===0){
  for(let i=0;i<x;i++)for(let j=0;j<y;j++)for(let h=0;h<2;h++){
   const cut=i===x-1&&j===y-1&&h===1
   if(cut&&B)ball([pos(i,x),.43,pos(j,y)],.11,sun)
   else cube(pos(i,x),h-.52,pos(j,y),.95,.95,.95,cut&&available?sun:h?aqua:blue)
  }
 }else if(id===1){
  let p=[-2.4,0,1.3],q=[2.4,0,1.3],u=[2.4,0,-1.3],v=[-2.4,0,-1.3]
  cable(p,q);cable(q,u);cable(u,v);cable(v,p)
  for(let i=0;i<x;i++)cube(-1.65+i*.36,.1,1.3,.31,.74,.66,sun)
  for(let i=0;i<y;i++)cube(pos(i,y,.43),.15,-1.3,.38,.38,.5,coral)
  if(available)cube(-2.4,0,0,.6,.5,.8,grape)
  ball([2.4,.28,0],alt?.32:.24+.1*Math.min(4,challenge().fn(x,y)),sun)
  note([0,.7,-1.3],y+' Ω');note([-1,.88,1.3],x+' V')
 }else if(id===2){
  for(let j=0;j<y;j++)for(let k=0;k<=x;k++){
   let n=B&&j===0?1:2**k
   for(let i=0;i<n;i++){
    const node=(k,i,n)=>[pos(i,n,5/n),1.92-k*2.95/x,pos(j,y,.81)]
    let p=node(k,i,n);if(k)line(node(k-1,Math.floor(i/2),Math.max(1,n/2)),p,'#77c9a699',1.2)
    ball(p,Math.min(.22,1.95/n),j===0&&available?sun:k===x?aqua:blue)
   }
  }
 }else if(id===3){
  cube(-2,-.68,0,.36,1.6,.6,blue);cube(-2+x*.47,.2,0,x*.94+.2,.2,.36,sun)
  for(let i=0;i<=x;i++)ball([-2+i*.94,.33,0],.07,milk)
  const X=-2+x*.94
  line([X,.17,0],[X,-.7,0],milk)
  for(let j=0;j<y;j++)cube(X,-.7+j*.14,0,.7,.125,.66,coral)
  if(available){line([-2+x*.47,.15,0],[-2+x*.47,-.65,0],aqua,3);ball([-2+x*.47,-.66,0],.15,aqua)}
  note([X,.9,0],y+' N');note([-2,-1.3,0],'pivot')
 }else if(id===4){
  for(let j=0;j<8;j++){
   let a=pos(7-j,8,.79)
   cube(a,-.61,0,.72,.21,1.28,ink)
   if(j<4||!available)ball([a,.08,0],.29,(x<<y)&1<<j?aqua:'#45627a')
   else ball([a,.08,0],.24,(x<<y)&1<<j?sun:'#243949')
   note([a,-.8,.5],2**j)
  }
  if(available)cube(0,.05,0,.06,1.7,.32,coral)
  note([0,1.42,0],x+' << '+y,sun)
 }else if(id===5){
  for(let i=0;i<x;i++){
   let u=pos(i,x,5.6/x),h=available&&i===0?coral:sun
   const lineP=[[-.5,0],[-.24,0],[-.14,-.22],[0,1.4],[.15,-.48],[.24,0],[.5,0]].map(([a,b])=>[u+a*5.6/x,b,0])
   stroke(lineP,h,2.5);ball([u,1.4,0],.105,h)
  }
  for(let i=0;i<=y;i++)cube(pos(i,y+1,5.6/y),-.78,0,.05,.35,.6,aqua)
  note([0,-1.12,.24],y+' seconds')
 }else if(id===6){
  for(let i=0;i<3;i++){let top=-1.22+.31*i*y-(i===2&&B?.155:0)
   cube((i-1)*1.76,(top-1.5)/2,0,1.7,top+1.5,3.2,leaf)
   if(i===2){cube(1.76,top+.33,0,1.07,.66,1.15,sun);cube(1.76,top+.75,0,1.32,.16,1.45,coral)}
  }
  for(let i=0;i<15;i++)line([-3,-1.22+.31*x+.03*sin(clock+i),pos(i,15,.29)],[3,-1.22+.31*x,pos(i,15,.29)],'#60bcff99',3)
 }else if(id===7){
  let R=.56+x*.53;ball([0,0,0],.27+.045*y,sun);ring([0,0,0],R,'#68d9df')
  let h=clock/Math.sqrt(x*x*x/y)
  ball([R*cos(h),0,R*sin(h)],.17,blue)
  if(available){ring([0,-.45,0],R,'#ffcc7066');ball([R*cos(h/1.1),-.45,R*sin(h/1.1)],.11,coral)}
 }else if(id===8){
  for(let i=0;i<x;i++){
   let X=pos(i,x,1.25);cube(X,-.28,1.55,.43,.8,.39,blue);ball([X,.38,1.55],.26,sun)
   for(let j=0;j<y;j++)if(!B||j<y-1)line([X,.4,1.55],[pos(j,y,1.27),.72,-1.34],j===y-1&&available?coral:'#87f4d4aa',1.6)
  }
  for(let j=0;j<y;j++){cube(pos(j,y,1.27),.72,-1.34,.98,.56,.18,j===y-1&&available?coral:aqua);note([pos(j,y,1.27),1.35,-1.34],'P'+(j+1))}
 }else if(id===9){
  let prev
  for(let i=0;i<=x;i++){
   let p=[pos(i,x+1,1.08),-.55+i*.33,.35*sin(i)]
   if(i&&(!B||i!==y))line(prev,p,i===y&&available?coral:sun,4)
   ball(p,.28,B&&i>=y?'#52718b':aqua);note([p[0],p[1]+.55,p[2]],String.fromCharCode(65+i));prev=p
  }
 }else if(id===10){
  for(let j=0;j<(available?2:1);j++)for(let i=0;i<=x;i++){
   let p=pos(i,x+1,1.04)+j*.32
   cube(p,-.55+i*y*.05,j*1.16-.6,.87,1+i*y*.1,.64,j?sun:blue)
   if(!i||i===x)note([p,.24+i*y*.1,j*1.16-.6],i?'+'+x+' gaps':1900+2*j)
  }
 }else if(id===11){
  let prev
  for(let j=0;j<y;j++){
   let group=[],u=pos(j,y,1.35)
   for(let i=0;i<x;i++){
    let p=[u+.48*sin(i*2*pi/x),.2+.92*cos(i*2*pi/x),sin(j)*.72]
    for(let q of group)line(q,p,'#61d2c8',1.6)
    ball(p,.13,j%2?blue:aqua);group.push(p)
   }
   if(prev&&available)line(prev,group[0],sun,3)
   prev=group[0]
  }
 }else if(id===12){
  let u=-2.7+5.4*x/(x+y),s=B?4:3
  ball([-2.7,0,0],.23,sun);offset=-6;cube(2.77,0,0,.08,4,3.5,'#bddec4');offset=0
  const puppet=(X,h,k)=>{ball([X,h*.35,0],h*.14,k);line([X,h*.21,0],[X,-h*.23,0],k,h*scale*.12);for(let dir of [-1,1]){line([X,-h*.2,0],[X,-h*.47,dir*h*.18],k,h*scale*.08);line([X,h*.08,0],[X,h*.23,dir*h*.26],k,h*scale*.08)}}
  puppet(u,s*.115,coral);offset=1;puppet(2.59,s*.115*(x+y)/x,ink);offset=0
  for(let dir of [-1,1])line([-2.7,0,0],[2.52,dir*s*.0575*(x+y)/x,0],sun)
 }else if(id===13){
  offset=-10;cube(0,-.9,0,6.26,.52,4.36,'#8e6641');cube(0,-.56,-1.72,6.06,.2,.55,blue);offset=0
  for(let i=0;i<5;i++){
   let u=pos(i,5,1.18),on=i<x
   offset=-5;cube(u,-.53,.38,1.07,.22,3.48,on?'#409b91':'#ad8657');offset=0
   cube(u,-.05,-1.42,.8,.32,.16,on?aqua:coral)
   for(let j=0;j<6;j++)for(let k of [-1,1]){
    const p=[u+k*.28,-.41,pos(j,6,.55)+.43]
    for(let a=-1;a<=1;a++)line(p,[p[0]+a*.13,p[1]+(on?.53:.31)-Math.abs(a)*.11,p[2]+.08*a],on?leaf:sun,2.1)
   }
   if(on){for(let n=0;n<y;n++)ball([u,-.33,-1.3+((clock*.24+n/y)%1)*3.3],.09,aqua)
   if(available)for(let j=0;j<3;j++)ball([u+.46,-.28,.1+j*.37],.07,coral)}
  }
  if(L===2){const f=allocation();for(let i=0;i<3;i++){let h=f.net[i]/32,X=pos(i,3,1.9)
    cube(X,-.8+h/2,2.52,1.65,h+.04,.54,f.net[i]>=18?aqua:coral);note([X,.5,2.67],fmt(f.net[i])+' L')
   }}
  if(L===3){for(let [Z,label] of [[-2,'IN'],[1.93,'OUT']]){cube(-2.89,.1,Z,.08,1.4,.08,milk);ball([-2.89,.87,Z],.2,sun);note([-2.89,1.23,Z],label)}}
 }else if(id===14){
  for(let i=0;i<x;i++){
   let u=pos(i,x,1.13);offset=-5;cube(u,-.41,0,1,.44,1.83,'#a96630');offset=0
   for(let j=0;j<y;j++)ball([u,.05+j*.27,0],.24,j%2?sun:leaf)
  }
  if(available)note([0,-.65,1.73],'500 ៛ fee',sun)
 }else{
  for(let i=0;i<x;i++){
   let u=pos(i,x,1.16);cube(u,-.55,0,.09,1.4,.11,aqua)
   for(let j=-2;j<=2;j++)cube(u,.03-j*.11,j*.37,1.04,.07,.345,j%2?'#589eef':'#456edf',-.3)
   cable([u,-.72,0],[0,-.75,1.7])
  }
  cube(0,-.73,1.78,1.46,.8,.76,available?sun:aqua);ball([1.4,1.77,-1],.38,sun)
  for(let n=0;n<y;n++)ball([pos(n,y,.36),1.2,-1],.08,milk)
 }
 layer.sort((a,b)=>a[0]-b[0]);for(let [,fn] of layer)fn()
 c.textAlign='center';c.font='bold 12px system-ui'
 for(const [[u,v],s,k] of tags){let w=c.measureText(s).width;c.fillStyle='#07222fee';c.fillRect(u-w/2-5,v-14,w+10,19);c.fillStyle=k;c.fillText(s,u,v)}
}
function camera(d){yaw=d===0?-.49:yaw+d;tilt=d===0?.55:tilt;render()}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);holding=[e.clientX,e.clientY]}
canvas.onpointermove=e=>{if(!holding)return;yaw+=(e.clientX-holding[0])*.012;tilt=Math.max(.05,Math.min(1.42,tilt+(e.clientY-holding[1])*.009));holding=[e.clientX,e.clientY];render()}
canvas.onlostpointercapture=()=>holding=null
canvas.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();if(e.key==='ArrowUp'||e.key==='ArrowDown')tilt=Math.max(.05,Math.min(1.42,tilt+(e.key==='ArrowUp'?.12:-.12)));else yaw+=e.key==='ArrowRight'?.22:-.22;render()}
