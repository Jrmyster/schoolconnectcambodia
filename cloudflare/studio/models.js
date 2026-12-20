// SCC • miniature concept stage. Units are arbitrary. +Y is up.
const TAU=Math.PI*2,{sin,cos,abs,sqrt}=Math
const colors=['#45e7c6','#ffbd55','#ff727d','#8fafff','#b691ff','#67ddff','#fd99d4','#b7ea65']
const mint=colors[0],g=colors[1],p=colors[2],u=colors[3],v=colors[4],c=colors[5],f=colors[6],l=colors[7],w='#fff4d9',k='#152445',wood='#be7242',tea='#188780'
const spin=(n,fn)=>{for(let i=0;i<n;i++)fn(TAU*i/n,i)}
function tint(h,q){return '#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.slice(i,i+2),16)*q))).toString(16).padStart(2,'0')).join('')}
const parsed=new Set
function render(canvas,row,turn=-.28,tilt=.32,t=.72,state){
 const X=state.x,Y=state.y,V=state.value,F=state.fraction,fmt=state.fmt,CH=state.pick
 state.hits=[]
 const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height,yBase=H*.687,Z=state.zoom*Math.min(W/8.74,H/5.11)*Math.min(1,.464/Math.max(.46,sin(tilt)))
 const n=row.id,A=colors[(n*5+2)%8],B=colors[(n*5+5)%8],P=(n%6),ss=sin(t),cc=cos(t)
 const grad=ctx.createRadialGradient(W*.5,H*.45,3,W*.5,H*.45,W*.67)
 const hues=state.hues||[204+n*17%143,198+n*23%145,31+n*7%32]
 const wash=(i,s,l)=>'hsl('+hues[i]+','+s+'%,'+l+'%)'
 grad.addColorStop(0,wash(1,53,30));grad.addColorStop(.68,wash(0,57,15));grad.addColorStop(1,wash(0,56,9))
 ctx.fillStyle=grad;ctx.fillRect(0,0,W,H)
 for(let i=0;i<61;i++){
  ctx.fillStyle=i%4?'#d4edff55':'#d4edff99';ctx.beginPath();ctx.arc(W*((i*i*93+13*n*i+5)%977)/977,H*((i*127+33*n)%239)/239,Z*(i%5===0?.018:.010),0,TAU);ctx.fill()
 }
 const co=cos(turn),si=sin(turn),st=sin(tilt),ct=cos(tilt)
 const project=([x,y,z])=>[W/2+(x*co+z*si)*Z,yBase+((z*co-x*si)*st-y*ct)*Z,(z*co-x*si)*ct+y*st]
 let parts=[],O=[0,0,0],size=1,ry=0
 function point(x,y,z){return project([O[0]+size*(x*cos(ry)+z*sin(ry)),O[1]+size*y,O[2]+size*(z*cos(ry)-x*sin(ry))])}
 function poly(a,h,off=0){
  const a2=a.map(e=>point(...e))
  parts.push([a2.reduce((b,j)=>b+j[2],0)/a2.length+off,()=>{ctx.beginPath();a2.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath()
  if(a2.length>2&&Z>0){
   const [x,y]=a2[0], [u,v]=a2[2]
   const light=ctx.createLinearGradient(x,y,u+.01,v+.01)
   light.addColorStop(0,tint(h,1.12+.1*cos(turn)));light.addColorStop(.32,h);light.addColorStop(1,tint(h,.8))
   ctx.fillStyle=light
  }else ctx.fillStyle=h
  ctx.globalAlpha=state.glass?.40:1;ctx.fill();ctx.globalAlpha=1;ctx.lineWidth=.012*Z;ctx.strokeStyle='#10274748';ctx.stroke()}])
 }
 function b(x,y,z,a,d,e,h=A){
  const X=a/2,L=d/2,D=e/2,face=(m,j,r)=>[x+X*m,y+L*j,z+D*r],a0=turn+ry
  const face1=sin(a0)>0?-1:1,face2=cos(a0)>0?1:-1
  const box=[[1,1],[1,-1],[-1,-1],[-1,1]]
  poly(box.map(([m,r])=>face(m,1,r)),tint(h,1.14))
  poly(box.map(([m,j])=>face(m,j,face2)),tint(h,.88))
  poly(box.map(([m,j])=>face(face1,j,m)),tint(h,.65))
 }
 function s(x,y,z,r,h=A){
  const [a,m,d]=point(x,y,z),R=Z*r*size
  parts.push([d+r*size*.23,()=>{
   ctx.beginPath();ctx.arc(a,m,R,0,TAU)
   const glow=ctx.createRadialGradient(a-R*.32,m-R*.45,0,a,m,R*1.06)
   glow.addColorStop(0,tint(h,1.35));glow.addColorStop(.45,h);glow.addColorStop(1,tint(h,.51))
   ctx.fillStyle=glow;ctx.globalAlpha=state.glass?.5:1;ctx.fill();ctx.globalAlpha=1
   if(R>5){ctx.fillStyle='#ffffff72';ctx.beginPath();ctx.ellipse(a-.32*R,m-.43*R,.16*R,.107*R,-.48,0,TAU);ctx.fill()}
  }])
 }
 function edge(a,e,h=g,r=.05,light=true){
  const [x,y,d]=point(...a),[q,j,D]=point(...e),R=r*size*Z
  parts.push([(d+D)/2,()=>{
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(q,j);ctx.lineWidth=R*2;ctx.lineCap='round'
   ctx.strokeStyle=tint(h,.72);ctx.stroke()
   if(light){ctx.strokeStyle=h;ctx.lineWidth=R*1.43;ctx.stroke()}
  }])
 }
 const line=(a,h,r)=>a.slice(1).forEach((q,i)=>edge(a[i],q,h,r))
 function ring(x,y,z,r,h=A,rx=0,rz=0,d=.036){
  let a=[];for(let i=0;i<=32;i++){let e=TAU*i/32,X=r*cos(e),Y=r*sin(e)*sin(rx);a.push([x+X*cos(rz)-Y*sin(rz),y+X*sin(rz)+Y*cos(rz),z+r*sin(e)*cos(rx)])}line(a,h,d)
 }
 function tag(txt,x=0,y=1.2,z=0,h=w,fs=.34){
  const [a,m,d]=point(x,y,z)
  parts.push([d+3,()=>{
   ctx.font='800 '+Z*fs*Math.min(1.24,size)+'px "DejaVu Sans",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
   const wide=ctx.measureText(txt).width+.28*Z,ht=.52*Z*Math.min(1.24,size),j=Math.min(W-wide/2-3,Math.max(wide/2+3,a))
   ctx.beginPath();ctx.roundRect(j-wide/2,m-ht/2,wide,ht,.10*Z);ctx.fillStyle='#081731ee';ctx.fill();ctx.strokeStyle=h;ctx.lineWidth=Z*.016;ctx.stroke();ctx.fillStyle=h;ctx.fillText(txt,j,m)
  }])
 }
 const pivot=(x,y,z,q,fn,angle=0)=>{
  const o=O,e=size,d=ry;O=[o[0]+e*(x*cos(ry)+z*sin(ry)),o[1]+e*y,o[2]+e*(z*cos(ry)-x*sin(ry))];size*=q;ry+=angle;fn();O=o;size=e;ry=d
 }
 function flush(){parts.sort((a,b)=>a[0]-b[0]).forEach(m=>m[1]());parts=[]}
 function floor(x,z,r,h,dy=0,scale=1){
  const [a,m]=project([x,dy,z])
  ctx.beginPath();ctx.ellipse(a,m,r*Z*scale,r*Z*st,0,0,TAU)
  if(h==='#050a1a70'||h==='#00000050'){
   const pool=ctx.createRadialGradient(a,m,0,a,m,r*Z*scale+.01)
   pool.addColorStop(0,'#020517b0');pool.addColorStop(.8,h);pool.addColorStop(1,'#02051700');ctx.fillStyle=pool
  }else ctx.fillStyle=h
  ctx.fill()
 }
 const outdoor='GH'.includes(row.cat)||[3,5,6,10,11,44,47,63,88,101,136,177,210,252,253,254,255,280,281,282,296,306,317].includes(n)
 const words='AL'.includes(row.cat)&&!outdoor
 const science='CPMT'.includes(row.cat)&&!outdoor
 const space=row.cat==='E'||[25,37,65,95,100,152,163,165,190].includes(n)
 const water=[10,14,32,47,54,57,75,82,136,141,158,183,193,216,281,282,311,318].includes(n)
 if(space){
  for(let i=0;i<240;i++){
   ctx.beginPath();ctx.arc((i*337.49%41)/41*W,(i*i*19.33%96)/96*H,Z*(.003+i%4*.004),0,TAU)
   ctx.fillStyle=i%3?'#c2deff83':'#ffffe7e0';ctx.fill()
  }
  for(let i=0;i<4;i++)ring(0,.1,0,1.46+i*.67,tint(A,.68),.027,-.08,.011);flush()
 }else if(outdoor||water){
  const sky=ctx.createLinearGradient(0,0,0,H)
  sky.addColorStop(0,wash(0,52,17));sky.addColorStop(.59,wash(n%2?2:1,59,57));sky.addColorStop(.6,'#144864');sky.addColorStop(1,'#082841');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H)
  let ax=W*(n%2?.77:.22),ay=H*.258
  ctx.fillStyle='#ffdfa3';ctx.beginPath();ctx.arc(ax,ay,Z*.526,0,TAU);ctx.fill()
  for(let j=0;j<3;j++){
   ctx.beginPath();ctx.moveTo(0,H*.65);for(let i=0;i<=60;i++)ctx.lineTo(W*i/60,H*(.446+j*.061+.067*sin(n+i*.18+j)+.019*sin(n+i*.68)))
   ctx.lineTo(W,H*.68);ctx.lineTo(0,H*.68);ctx.fillStyle=['#32496f85','#22556a','#134455'][j];ctx.fill()
  }
  ctx.fillStyle='#104663';ctx.fillRect(0,H*.65,W,H*.36)
  for(let i=0;i<84;i++){ctx.fillStyle=i%2?'#51dbc566':'#52bad466';ctx.fillRect(W*(i*89%131)/131+ss*Z*.13,H*(.65+.35*(i*41%147)/147),Z*(.1+i%7*.067),Z*.018)}
  if(!water){
   floor(0,0,2.41,'#835138',-.18,1.45);floor(0,0,2.4,'#e3ae58',-.08,1.45);floor(0,0,2.4,'#218272',0,1.45)
   for(let i=0;i<17;i++){let x=3.1*cos(i*.63),z=2*sin(i*.63);for(let j=-1;j<=1;j++)edge([x,0,z],[x+j*.079,.13+.06*sin(i),z],l,.021)}
  }else{
   for(let j=0;j<3;j++)ring(0,.025,0,2.29+.32*j+.06*ss,'#42b7bf',0,0,.015)
  }
  flush()
 }else if(words){
  for(const d of [-1,1]){
   for(let i=0;i<7;i++){ctx.beginPath();ctx.moveTo(W*.5+d*(W*.5-i*Z*.14),0);ctx.quadraticCurveTo(W*.5+d*W*.48,H*.45,W*.5+d*W*.52,H*.99);ctx.strokeStyle=i%2?'#722951':'#aa3b55';ctx.lineWidth=Z*.165;ctx.stroke()}
  }
  ctx.fillStyle='#ffd276';ctx.fillRect(0,0,W,.035*Z)
  for(let i=0;i<24;i++){ctx.beginPath();ctx.arc((i+.5)*W/24,H*.047,Z*.027,0,TAU);ctx.fillStyle=i%3?'#ffe2a6':'#f69155';ctx.fill()}
  floor(0,0,2.53,'#984a43',-.19,1.39);floor(0,0,2.54,g,-.065,1.39);floor(0,0,2.55,'#724457',0,1.39)
 }else if(science){
  for(let i=-6;i<=6;i++){
   edge([i*.56,0,-2.06],[i*.56,0,2.06],'#3e718c',.009)
   if(abs(i)<5)edge([-3.36,0,i*.48],[3.36,0,i*.48],'#3e718c',.009)
  }
  for(let i of [-1,1])for(let j of [-1,1])line([[i*2.9,0,j*2.06],[i*3.38,0,j*2.06],[i*3.38,0,j*1.59]],A,.04)
  flush()
 }else{
  floor(0,0,2.7,'#071326',-.15,1.26);floor(0,0,2.68,tint(A,.72),-.085,1.26);floor(0,0,2.68,'#173150',0,1.26)
  ring(0,.01,0,2.49,tint(A,.52),0,0,.011);flush()
 }

 const eye=(x,y,z,r=.12)=>{s(x,y,z,r,w);s(x+.035,y,z+r*.85,r*.6,k)}
 const roof=(h,a=1.15,y=1.3,b=.65)=>{for(const z of [-b,b])poly([[-a,y,z],[a,y,z],[a*.65,y+.66,0],[-a*.65,y+.66,0]],z>0?h:tint(h,.8))}
 function wheel(x,y,z,q,h=k){ring(x,y,z,q,h,1.57,0,.077);s(x,y,z,.085,g);spin(6,a=>edge([x,y,z],[x+q*cos(a),y+q*sin(a),z],w,.018))}
 const stick=(y,x,z,q,h)=>edge([x,0,z],[x,y,z],h,q)
 function human(h=A){
  b(0,.81,0,.61,.71,.36,h);s(0,1.53,0,.4,'#f5b274');s(0,1.7,-.077,.366,k)
  for(let d of [-1,1]){
   eye(.14*d,1.55,.369,.061)
   edge([d*.16,.49,0],[d*.21,.085,0],k,.112)
   edge([d*.31,1.02,0],[d*.56,.77+ss*d*.26,.11],'#f5b274',.084)
  }
 }
 function plant(h=l){
  stick(1.78,.0,0,.065,tea)
  for(let j=0;j<6;j++){let d=j%2?1:-1,y=.41+.18*j,r=1-j*.09;poly([[0,y,0],[r*.4*d,y+.54,.16],[d*.92*r,y+.44,.1],[d*.44*r,y+.15,.22]],j%2?h:mint)}
 }
 function vessel(h=c){
  b(0,.38,0,1.42,.67,1.06,h);ring(0,1.43,0,.81,w)
  spin(8,a=>edge([.8*cos(a),.11,.8*sin(a)],[.8*cos(a),1.43,.8*sin(a)],c,.021))
  ring(0,.13,0,.8,c)
 }
 const tooth=()=>{s(-.21,1.46,0,.48,w);s(.21,1.46,0,.48,w);for(const d of [-1,1])edge([d*.2,1.25,0],[d*.34,.25,.08],w,.19)}
 const chars={doctor:c,guide:g,kid:l,judge:v,coach:p}
 function model(key,h=A,word=''){
 parsed.add(key)
 if(chars[key]){human(chars[key]);if(key==='doctor'){b(0,.92,.23,.32,.089,.04,w);b(0,.92,.23,.089,.32,.05,w)}return}
 switch(key){
 case 'water':
  if(n===22){s(0,1,0,.32,p);for(let j=0;j<X;j++){let r=(j-0.5)*1.82,pt=[.86*sin(r),1+.86*cos(r),.12*j];edge([0,1,0],pt,w,.067);s(...pt,.2,w)}for(let j=0;j<Y;j++)for(let d of [-1,1])s((j-(Y-1)/2)*.43+d*.076,.45,.44,.071,mint);break}
  s(0,.89,0,.48,p);for(let d of [-1,1]){const a=[.79*d,1.51,0];edge([0,.89,0],a,w,.102);s(...a,.26,w);}break
 case 'tetra':
  if(n===30&&CH>=0){s(0,1.16,0,.32,g);[[1,1,1],[-1,-1,1],[1,-1,-1],[-1,1,-1]].forEach(([x,y,z],j)=>{let a=[x*.69,1.16+y*.69,z*.69];if(j<2+CH){edge([0,1.16,0],a,w,.102);s(...a,.25,c)}else for(let d of [-1,1])s(a[0]+d*.12,a[1],a[2],.088,f)});break}
  s(0,1.16,0,.32,g);for(let q of [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]]){
   const a=[q[0]*.69,1.16+q[1]*.69,q[2]*.69];edge([0,1.16,0],a,w,.073);s(...a,.25,c)
  }break
 case 'octa':
  s(0,1.18,0,.34,g);for(let q of [[1,0,0],[0,1,0],[0,0,1]])for(let d of [-1,1]){let a=[q[0]*d,1.18+q[1]*d,q[2]*d];edge([0,1.18,0],a,w,.068);s(...a,.18,mint)}break
 case 'slits':
  for(let i of [-1,0,1])b(0,1.19,i*.72,.17,2.25,.55,w)
  if(CH>=1)b(0,1.19,-.36,.17,2.25,.36,w);if(CH===2){b(0,1.19,.36,.17,2.25,.36,w);break}
  for(let i=-6;i<=6;i++){let y=.21+1.68*(CH===1?Math.exp(-i*i*.12):cos(i*1.05)**2);b(2.66,y/2,i*.203,.12,y,.156,c)}
  spin(22,(a,i)=>s(-2.99+((t/TAU+i*.207)%1)*2.53,.98+sin(a*5)*.43,cos(a)*.81,.051,g))
  for(let j of (CH===1?[1]:[-1,1]))for(let i=0;i<3;i++){
   let curve=[];for(let d=-8;d<=8;d++){let angle=d*.116,r=.12+(i+t/TAU*2)%3*.73;curve.push([r*cos(angle),1,r*sin(angle)+j*.37])}line(curve,j>0?f:c,.02)
  }
  break
 case 'route':{
  let theta=X*Math.PI/180
  const pos=(f,a=theta)=>[-2.75+5.5*sin(2*a)*f,.15+10.9*f*(1-f)*sin(a)**2,0]
  for(let j=0;j<=20;j++)s(...pos(j/20,Math.PI/6),.037,mint)
  const target=pos(1,Math.PI/6)
  ring(target[0],target[1],0,.22,mint)
  tag('30°',target[0],.51,0,mint,.27)
  line(Array.from({length:41},(_,j)=>pos(j/40)),g,.026);s(...pos((t/TAU)%1),.166,w);break}
 case 'conic':
  spin(20,a=>{let x=cos(a)*1.38,z=sin(a)*1.38;edge([x,0,z],[0,2.33,0],h,.021)})
  ring(0,0,0,1.38,g);ring(0,1.17,0,.73,w,.16,.39,.047);break
 case 'solid':
  for(let i=0;i<6;i++){let d=[[-1,0],[0,0],[1,0],[0,1],[0,-1],[0,-2]][i];b(d[0]*.96,.1,d[1]*.96,.91,.12,.91,colors[i])}break
 case 'towerlamp':
  state.bits=[];spin(8,(a,i)=>{let x=(i-3.5)*.77,y=1.23+.072*x*x;state.bits.push(point(x,y,0));edge([x,2,0],[x,y,0],w,.02);s(x,y,0,.27,(X & (128>>i))?g:k);tag((X & (128>>i))?'1':'0',x,.53,0,w,.27)});break
 case 'pendpair':
  b(0,2.67,0,5,.1,.15,wood);for(const d of [-1,1]){
   let a=.23*sin(t*2.5/(d===1?V:1)),x=d*1.34,m=2*(d===1?X:1)/Math.max(1,X)
   edge([x,2.66,0],[x+m*sin(a),2.66-m*cos(a),0],w,.036);s(x+m*sin(a),2.66-m*cos(a),0,d===1?.18+Y*.00055:.235,g)
  }break
 case 'telescope':
  for(let i of [-1,1])edge([i*.7,.12,0],[0,1.22,0],g,.075);edge([-.93,.98,0],[.96,1.95,0],w,.26);s(1.02,2,0,.257,c);break
 case 'xray':
  spin(12,(a,i)=>b((i-5.5)*.165,.44+.58*abs(cos(a)),0,.125,.28+1.2*abs(cos(a)),.31,i%2?c:u));break
 case 'earthcut':
  for(let j=0;j<4;j++){
   let r=1.19-j*.26;for(let i=0;i<=(state.section?15:23);i++){
    let a=i*TAU/30;edge([r*cos(a),1.32+r*sin(a),j*(state.section?.29:.018)],[r*cos(a+.21),1.32+r*sin(a+.21),j*(state.section?.29:.018)],[mint,wood,p,g][j],.137)
   }
  }s(0,1.32,0,.29,w);break
 case 'volley':
  for(let d of [-1,1])stick(1.57,0,d*.92,.044,g);for(let i=0;i<=5;i++)edge([0,.85+i*.14,-.91],[0,.85+i*.14,.91],w,.017);break
 case 'rail':
  for(let i=-4;i<=4;i++)b(i*.69,.05,0,.15,.08,1.59,wood);for(let d of [-1,1])b(0,.11,d*.58,6.35,.08,.09,w);break
 case 'spectra':
  for(let i=-12;i<=12;i++){if([0,1,4,7,11,12].includes(abs(i)))continue;b(i*.105,1,0,.063,1.85,.11,[v,c,mint,g,p][Math.floor((i+12)/5)])}break
 case 'chair':b(0,.81,0,1.3,.13,1.28,h);b(0,1.36,-.59,1.27,1.24,.14,h);for(let j of [-1,1])for(let d of [-1,1])stick(.77,d*.53,j*.53,.057,wood);break

 case 'tuk':case 'bus':case 'car':case 'train':case 'truck':
  b(0,.63,0,2.16,.54,1,h);b(-.19,1.14,0,key==='train'?1.78:1.38,.53,.86,c)
  b(-.19,1.47,0,1.8,.13,1.08,key==='tuk'?g:k)
  for(let d of [-1,1]){b(-.2,1.14,.45*d,.09,.55,.035,k);for(let j of [-1,1])wheel(j*.73,.37,d*.55,.3)}
  if(key==='truck')b(-.7,1.24,0,.88,1.04,1.14,g)
  if(key==='train')for(let d of [-1,1])b(0,.065,d*.53,2.7,.06,.11,w)
  if(key==='tuk')edge([1,.87,0],[1.18,1.18,0],g,.04)
  break
 case 'bike':wheel(-.84,.51,0,.48);wheel(.84,.51,0,.48);line([[-.84,.51,0],[0,.51,0],[-.27,1.25,0],[-.84,.51,0],[.6,1.18,0],[0,.51,0]],h,.052);line([[.84,.51,0],[.56,1.51,0],[.33,1.52,0]],w,.042);b(-.28,1.32,0,.45,.12,.26,k);break
 case 'boat':case 'ship':
  b(0,.37,0,2.1,.43,.78,wood);for(let j of [-1,1])edge([j*.76,.44,0],[j*1.32,.75,0],g,.17)
  if(key==='ship'){b(-.41,.88,0,.68,.62,.62,w);b(-.41,1.23,0,.74,.12,.7,p)}
  else{stick(2,0,0,.04,wood);poly([[.06,1.98,0],[1,.81,0],[.06,.81,0]],w);poly([[-.06,1.71,0],[-.9,.84,0],[-.06,.84,0]],h)}
  break
 case 'plane':case 'heli':case 'drone':
  edge([-.85,1,0],[.88,1,0],w,.22);s(.73,1.08,0,.21,c)
  if(key==='plane'){for(let d of [-1,1])poly([[.44,1,0],[-.25,1.04,d*1.52],[-.53,1.06,d*1.55],[-.25,1.018,0]],h);b(-.82,1.25,0,.33,.52,.1,p);b(-.8,1,0,.35,.07,1.05,p)}
  else if(key==='heli'){s(.52,1,0,.46,h);stick(1.57,0,0,.045,k);pivot(0,1.6,0,1,()=>b(0,0,0,2.9,.07,.15,g),t*5)}
  else spin(4,a=>{let x=cos(a+.78)*1.06,z=sin(a+.78)*1.06;edge([0,1,0],[x,1.2,z],h,.067);ring(x,1.21,z,.43,g);edge([x-.4*ss,1.23,z-.4*cc],[x+.4*ss,1.23,z+.4*cc],w,.055)})
  break
 case 'house':case 'school':case 'clinic':case 'hall':case 'mill':
  b(0,.65,0,1.86,1.3,1.05,key==='hall'?w:wood);roof(key==='school'?p:h)
  b(0,.51,.54,.46,1,.1,k)
  for(const j of [-1,1])b(j*.62,.83,.54,.33,.47,.09,c)
  if(key==='school'){stick(2.42,-.75,-.1,.037,w);b(-.38,2.27,-.1,.68,.4,.05,u);b(-.38,2.27,-.06,.68,.18,.02,p)}
  if(key==='clinic'){b(0,1.46,.65,.61,.17,.06,p);b(0,1.46,.65,.16,.61,.06,p)}
  if(key==='mill')b(-.74,1.68,-.12,.24,1.33,.33,wood)
  if(key==='hall')spin(4,(a,i)=>b(i*.53-.8,.67,.74,.13,1.34,.12,w))
  break
 case 'wat':case 'temple':
  b(0,.18,0,2.28,.36,1.35,'#ae7654')
  for(let d=-1;d<=1;d++){
   const q=d?.8:1.08
   for(let i=0;i<6;i++){let m=(.77-.099*i)*q;b(.74*d,.45+i*.255*q,0,m,.32*q,m,i%2?wood:g)}
   s(.74*d,.48+1.46*q,0,.081,w)
  }
  break
 case 'city':for(let i=0;i<7;i++){
  let x=(i%3-1)*.69,z=(Math.floor(i/3)-1)*.63,a=.69+((i*5+n)%9)*.177
  b(x,a/2,z,.56,a,.5,[h,tea,u][i%3]);for(let j=.28;j<a;j+=.29)b(x,j,z+.259,.39,.076,.022,g)
 }break
 case 'bridge':for(let d of [-1,1]){b(.91*d,.8,0,.16,1.62,.48,w);line([[-1.52,.57,d*.32],[-.91,1.76,d*.32],[0,.64,d*.32],[.91,1.76,d*.32],[1.52,.57,d*.32]],g,.044)}b(0,.57,0,3.18,.18,.8,h);break
 case 'flag':stick(2.24,-.63,0,.05,w);for(let i=0;i<3;i++)b(.12,2-i*.31,0,1.52,.315,.09,[u,p,u][i]);b(.12,1.71,.07,.46,.21,.11,w);break
 case 'rice':case 'field':case 'farm':b(0,.1,0,2.05,.22,1.62,tea);spin(12,(a,i)=>{let x=i%4*.48-.7,z=Math.floor(i/4)*.5-.52;for(let j=-1;j<=1;j++)edge([x,.23,z],[x+j*.19,.86+.16*cos(i+ss)+j*.06,z],j===0?g:l,.048)});break
 case 'palm':edge([0,.12,0],[.15,1.75,0],wood,.14);spin(8,a=>{let X=cos(a),R=sin(a);line([[.15,1.72,0],[.15+.62*X,2,.62*R],[.15+1.04*X,1.61,1.04*R]],l,.12)});s(.32,1.52,.22,.22,g);break
 case 'tree':stick(1.31,0,0,.18,wood);s(0,1.77,0,.64,l);s(-.46,1.35,0,.52,tea);s(.43,1.49,0,.48,mint);break
 case 'plant':case 'leaf':case 'crop':plant();break
 case 'lotus':case 'flower':stick(1,0,0,.07,tea);spin(9,a=>{let x=.6*cos(a),z=.6*sin(a);edge([0,.75,0],[x,1.14+.21*sin(3*a),z],f,.19)});s(0,1.09,0,.3,g);break
 case 'fruit':case 'mango':case 'durian':case 'apple':
  s(0,.85,0,.77,key==='apple'?p:key==='durian'?l:g);edge([0,1.53,0],[.11,1.9,0],wood,.061);edge([.11,1.82,0],[.55,1.92,0],mint,.126)
  if(key==='durian')spin(45,(a,i)=>{let y=i/22-1,r=sqrt(1-y*y);s(.76*r*cos(i*2.4),.85+y*.76,.76*r*sin(i*2.4),.123,l)})
  break
 case 'fish':case 'whale':case 'shark':
  s(0,.96,0,.64,h);edge([-.61,.93,0],[.55,.94,0],h,.36);poly([[-.52,1,0],[-1.26,.42,0],[-1.25,1.55,0]],g);eye(.44,1.15,.37,.17);poly([[0,1.41,0],[-.35,1.88,0],[-.43,1.36,0]],h);break
 case 'octo':spin(8,a=>line([[0,.89,0],[cos(a)*.66,.21,sin(a)*.66],[cos(a)*1.02,.39+sin(a+t)*.15,sin(a)*1.02]],v,.12));s(0,1.15,0,.64,v);eye(.25,1.25,.57);eye(-.25,1.25,.57);break
 case 'frog':case 'duck':case 'owl':case 'chick':
  {const col=key==='frog'?l:key==='owl'?wood:g;s(0,.59,0,.64,col);s(.04,1.26,0,.51,col);for(let d of [-1,1]){eye(d*.23,1.42,.41,.16);edge([d*.36,.14,.04],[d*.46,.13,.42],g,.125);s(d*.53,.66,.04,.23,col)}
  b(.05,1.17,.53,.5,.12,.36,key==='frog'?tea:p)}break
 case 'cow':case 'buffalo':case 'cat':case 'dog':case 'elephant':case 'dino':
  {const col=key==="buffalo"?"#576688":key==='dino'?mint:key==='elephant'?u:wood
   edge([-.61,.83,0],[.4,.83,0],col,.46);s(.69,1.23,0,.49,col)
   for(let d of [-1,1]){for(let j of [-1,1])edge([.44*d,.83,.25*j],[.52*d,.15,.27*j],col,.127)
   eye(.965,1.34,d*.326,.111);edge([.63,1.53,d*.23],[.51,1.84,d*.5],key==='buffalo'?w:col,.087)}
   if(key==='buffalo')for(let d of [-1,1])line([[.68,1.53,d*.26],[.34,1.71,d*.62],[.13,1.88,d*.81]],w,.076)
   if(key==='elephant')line([[.97,1.13,0],[1.16,.55,0],[1.51,.69,0]],u,.133)
   else edge([-.87,.92,0],[-1.28,1.44,0],col,.065)
  }break
 case 'bee':case 'bug':case 'mosquito':
  s(0,.93,0,.56,g);ring(0,.93,0,.54,k,1.57,1.57,.084);s(.48,1.12,0,.33,k);eye(.65,1.18,.24);for(let d of [-1,1]){edge([0,1.24,0],[-.16,1.65+.18*sin(t*6),.54*d],c,.25);edge([.5,1.32,0],[.78,1.66,d*.27],k,.04)}break
 case 'robot':b(0,.71,0,.95,.9,.67,h);b(0,1.51,0,1.22,.72,.86,w);b(0,1.54,.45,1,.46,.08,k);for(let d of [-1,1]){s(.227*d,1.55,.52,.094,mint);edge([.48*d,.94,0],[.83*d,1+ss*d*.44,.12],h,.125);s(.31*d,.22,.04,.206,k)}edge([0,1.84,0],[0,2.1,0],g,.05);s(0,2.16,0,.12,p);break
 case 'sun':case 'moon':case 'planet':case 'earth':case 'globe':case 'ball':case 'hole':
  s(0,1.13,0,.84,({sun:g,moon:w,earth:'#237fe0',hole:'#070b19'})[key]||h)
  if(key==='earth'||key==='globe'){if(key==='globe'){for(let j=0;j<4;j++)ring(0,1.13,0,.865,h,1.57,j*.8,.019)}spin(10,(a,i)=>{let y=.64*sin(a*3+n),q=sqrt(.66-y*y);s(q*cos(a),1.13+y,q*sin(a),.16+.11*abs(sin(i)),l)});ring(0,1.13,0,.875,w,0,.25,.02)}
  if(key==='planet'||key==='hole')for(let i=0;i<4;i++)ring(0,1.13,0,1.05+i*.095,i%2?g:w,.02,.27,.034)
  if(key==='sun')spin(12,a=>edge([.96*cos(a),1.13+.96*sin(a),0],[1.14*cos(a),1.13+1.14*sin(a),0],g,.06))
  break
 case 'orbit':case 'atom':s(0,1.2,0,.32,g);spin(3,a=>{ring(0,1.2,0,1.14,h,.25,a,.027);s(1.14*(cc*cos(a)-ss*.247*sin(a)),1.2+1.14*(cc*sin(a)+ss*.247*cos(a)),1.1*ss,.14,w)});break
 case 'rocket':edge([0,.63,0],[0,1.78,0],w,.36);s(0,1.94,0,.31,p);s(0,1.44,.34,.169,c);for(const d of [-1,1])edge([0,1,0],[.49*d,.46,0],p,.153);s(0,.22,0,.22,g);break
 case 'sat':b(0,1.11,0,.68,.65,.65,g);for(let j of [-1,1])for(let i=0;i<3;i++)b(j*(.53+i*.36),1.1,0,.32,.13,.78,u);edge([0,1.2,0],[.22,1.9,.09],w,.07);s(.22,1.91,.09,.12,p);break
 case 'galaxy':spin(70,(a,i)=>{let r=.11+i*.019;s(r*cos(a*2+i%3*2.1),1.08+.23*sin(a*7),r*sin(a*2+i%3*2.1),.075,i%3?w:B)});s(0,1.1,0,.29,g);break
 case 'snow':case 'star':spin(6,a=>{edge([0,1.1,0],[cos(a),1.1+sin(a),0],w,.06);for(let d of [-1,1])edge([.55*cos(a),1.1+.55*sin(a),0],[.83*cos(a+.34*d),1.1+.83*sin(a+.34*d),0],c,.045)});break
 case 'clock':case 'radar':case 'target':case 'lens':case 'loop':
  ring(0,1.12,0,.93,h,1.57,0,.09)
  if(key==='loop')break
  if(key==='lens'){edge([.68,.48,0],[1.18,.06,0],g,.13);break}
  spin(12,a=>s(.78*cos(a),1.12+.78*sin(a),0,.055,w))
  edge([0,1.12,0],[.63*sin(t),1.12+.63*cos(t),.05],g,.052)
  if(key==='clock')edge([0,1.12,0],[-.42,1.28,.06],w,.059)
  else for(let j=1;j<4;j++)ring(0,1.12,0,j*.21,mint,1.57,0,.024)
  break
 case 'mountain':case 'volcano':case 'ice':
  spin(8,(a,i)=>{let f=a+TAU/8;poly([[1.35*cos(a),.07,1.35*sin(a)],[1.35*cos(f),.07,1.35*sin(f)],[.3*cos(f),1.78,.3*sin(f)],[.3*cos(a),1.78,.3*sin(a)]],tint(key==='ice'?c:wood,.68+i*.06))})
  s(0,1.78,0,.31,key==='volcano'?p:w)
  if(key==='volcano')spin(8,a=>s(.61*cos(a),2.2+.35*sin(t*2+a),.62*sin(a),.086,g))
  break
 case 'wave':case 'sound':case 'stairs':case 'chart':case 'spectrum':case 'bars':
  if(n===330&&key==='wave'){let points=[];for(let j=0;j<=120;j++)points.push([j/24-2.5,1+.78*Math.sin(Math.PI*X*j/120)*Math.cos(t*2.5),0]);points[120][1]=1;line(points,c,.052);for(let j=0;j<=X;j++)s(5*j/X-2.5,1,0,.085,g);break}
  if(n===162||n===295||n===235||n===242||n===324||n===325||n===342||n===267||n===272||n===200||n===41||n===29){
    for(let j=0;j<12;j++){let h=.1+1.98*state.sample(j/11);b((j-5.5)*.196,h/2,0,.165,h,.47,Math.round((state.curveF??state.fraction)*11)===j?g:c)}break}
  spin(11,(a,j)=>{let y=key==='stairs'?.16+j*.171:key==='chart'?.36+1.55*abs(sin(j*1.5+n)):1.07+.82*sin(a+t);let x=(j-5)*.233;b(x,y/2,0,.177,y,key==='stairs'?1.26:.48,key==='spectrum'?colors[(j+1)%8]:j%2?h:B)});break
 case 'river':case 'sea':case 'pool':for(let i=0;i<6;i++){let a=[];spin(14,(q,j)=>a.push([j*.2-1.3,.4+.19*sin(q+t+i*.44),i*.31-.75]));line(a,i%2?c:u,.077)}break
 case 'cloud':case 'rain':case 'storm':
  for(let i=0;i<5;i++)s((i-2)*.41,1.46+.24*sin(i),0,.49,w)
  if(key==='rain')spin(12,(a,i)=>s(cos(a),.08+(i*.217+3-t/TAU*2%1)%1,.42*sin(a),.069,c))
  if(key==='storm')line([[.26,1.32,0],[-.16,.7,0],[.25,.75,0],[-.23,.06,0]],g,.088)
  break
 case 'drop':s(0,.74,0,.68,c);edge([0,1,0],[0,1.73,0],c,.21);s(0,1.79,0,.14,c);break
 case 'flame':spin(6,a=>{let q=.34*cos(a),r=.34*sin(a);edge([q,.36,r],[q*.5+.15*ss,1.24+.39*sin(a+t*3),r*.5],a<3?p:g,.21)});s(0,.65,.36,.34,g);break
 case 'balance':case 'lever':
  {const ss=n===21?-Math.tanh(V):n===308||n===96?Math.tanh(1-V/(n===308?60:1200)):0;stick(1.14,0,0,.099,w);edge([-1.26,1.2-ss*.35,0],[1.26,1.2+ss*.35,0],g,.069)
  for(let d of [-1,1]){let y=1.2+ss*.35*d;edge([d*1.14,y,0],[d*1.14,y-.56,0],c,.035);b(d*1.14,y-.6,0,.7,.095,.62,h);s(d*1.14,y-.35,0,.2,d===1?p:l)}}break
 case 'pulley':case 'pendulum':{let ss=sin(t*2/(n===213?V:1));edge([-.9,2.22,0],[.91,2.22,0],w,.08);edge([0,2.22,0],[ss*.41,2.22-sqrt(2.84-.1681*ss*ss),0],h,.045);s(ss*.41,2.22-sqrt(2.84-.1681*ss*ss),0,.34,g);break}
 case 'gear':case 'fan':case 'turbine':
  if(key==='turbine')stick(1.45,0,0,.089,w)
  spin(key==='gear'?12:key==='fan'?5:3,q=>{let a=q+t*(n===7?V:n===209?V/300:n===88?V:n===135?Y/20:1);edge([cos(a)*.18,1.24+sin(a)*.18,0],[cos(a),1.24+sin(a),0],h,key==='gear'?.119:.14)})
  if(key==='gear')ring(0,1.24,0,.69,g,1.57,0,.16)
  s(0,1.24,0,.236,w);break
 case 'bolt':case 'coil':case 'spring':case 'helix':case 'dna':
  for(let d of key==='dna'?[-1,1]:[1]){let points=[];for(let i=0;i<=38;i++){let a=i*.33+t,y=.15+i*.056,x=d*.51*cos(a),z=d*.51*sin(a);points.push([x,y,z]);if(key==='dna'&&d===1&&i%3===0)edge([x,y,z],[-x,y,-z],i%2?g:w,.044)}line(points,d===1?h:p,.084)}break
 case 'cube':case 'box':case 'brick':case 'block':b(0,.78,0,1.53,1.53,1.53,h);break
 case 'stack':case 'layers':case 'rocks':case 'chip':case 'books':case 'filter':
  for(let i=0;i<5;i++)pivot(0,.26+i*(state.section?.54:.36),state.section?.17*i:0,1,()=>b(0,0,0,1.81,.263,1.23,colors[(i+n)%8]),key==='stack'?ss*i*.13:0);break
 case 'grid':case 'bits':case 'pixels':case 'array':
  for(let i=0;i<16;i++){let ht=key==='grid'?.15:((n+i*3)%7+2)*.21;b(i%4*.54-.81,ht/2,Math.floor(i/4)*.54-.81,.47,ht,.47,(i*7+n)%5<2?B:h)}break
 case 'pyramid':for(let i=0;i<5;i++)b(0,.22+.4*i,0,2.48-.44*i,.39,2.48-.44*i,i%2?wood:g);break
 case 'ladder':for(let i=0;i<7;i++)b(0,.2+i*.31,0,1.14,.083,.16,g);for(let d of [-1,1])stick(2.24,d*.54,0,.06,w);break
 case 'book':case 'paper':
  for(let d of [-1,1]){poly([[0,.23,.67],[d,.69,.67],[d,.69,-.67],[0,.23,-.67]],w);for(let i=0;i<4;i++)edge([d*.22,.38,.38-i*.26],[d*.86,.69,.38-i*.26],tea,.026);edge([0,.22,.69],[d,.68,.69],h,.057)}break
 case 'board':case 'tv':case 'phone':case 'pc':case 'mirror':
  {let q=key==='phone'?.61:1;b(0,1.14,0,2*q,1.5/q**.5,.25,k);b(0,1.14,.145,1.84*q,1.38/q**.5,.06,key==='mirror'?c:tea)
  if(key==='pc')b(0,.14,.45,2.16,.18,1.33,w)
  if(word)tag(word,0,1.17,.2,w,.39);else if(key!=='mirror')for(let i=0;i<4;i++)b(-.07,1.6-i*.28,.21,.89+sin(i)*.22,.101,.03,i%2?g:w)}break
 case 'coin':case 'cash':
  for(let i=0;i<5;i++)ring(0,.15+i*.19,0,.57,g,0,0,.118)
  s(0,1.36,0,.52,g);tag(word||"KHR",0,1.39,.6,w,.42);break
 case 'gate':case 'door':
  for(let d of [-1,1])b(.74*d,.95,0,.21,1.9,.35,h);b(0,1.93,0,1.83,.23,.4,g)
  pivot(-.6,0,0,1,()=>b(.62,.89,0,1.22,1.76,.16,wood),n===323?-1.57*V/100:-.79-.68*ss);break
 case 'lock':b(0,.68,0,1.42,1.14,.75,h);ring(0,1.38,0,.51,w,1.57,0,.121);s(0,.74,.39,.173,k);break
 case 'key':ring(-.55,1.07,0,.44,g,1.57,0,.12);edge([-.16,1.07,0],[1.05,1.07,0],g,.106);for(let j of [.47,.84])edge([j,1.07,0],[j,.76,0],g,.094);break
 case 'bulb':s(0,1.32,0,.77,g);for(let j=0;j<3;j++)ring(0,.28+j*.16,0,.32,w,0,0,.093);break
 case 'battery':b(0,.9,0,1.36,1.6,.87,k);for(let j=0;j<4;j++)b(0,.38+.33*j,.45,1.09,.25,.05,n===320?(V>50*j?mint:'#31415b'):j===3?g:mint);b(0,1.8,0,.61,.19,.47,w);break
 case 'panel':b(0,.56,0,.21,.94,.21,w);for(let i=0;i<12;i++)b((i%4-1.5)*.59,1.47-Math.floor(i/4)*.21,(Math.floor(i/4)-1)*.45,.54,.13,.46,u);break
 case 'tower':for(let d of [-1,1])edge([d*.64,0,0],[0,1.86,0],w,.067);s(0,1.93,0,.171,p);for(let i=1;i<4;i++)ring(0,1.93,0,i*.32,c,0,0,.028);break
 case 'pipe':line([[-1.06,.13,0],[-1.06,1.34,0],[.85,1.34,0],[.85,.57,0]],h,.168);s(.85,.25+.17*ss,0,.125,c);break
 case 'light':case 'flash':case 'ray':for(let i=-1;i<=1;i++)edge([-1,1,0],[1,1+i*.74,0],i===0?g:i<0?p:c,.051);break
 case 'net':case 'mesh':case 'molecule':case 'nodes':{
 const atoms=key==='molecule'?4:7
 spin(atoms,(a,i)=>{let end=[cos(a)*1.05,1.08+.85*sin(a),.46*cos(a*3+t)]
 edge([0,1.06,0],end,w,.042);s(...end,key==='molecule'?.31:.18,i%2?B:h)
 if(key==='mesh')edge(end,[-end[0],1.25,end[2]],g,.03)})
 s(0,1.06,0,.39,p)}break
 case 'chain':case 'protein':case 'string':for(let i=0;i<11;i++){let z=.57*cos(i+t);s(.23*i-1.15,1+.65*sin(i*.74+t),z,.197,i%3?h:g)}break
 case 'crystal':case 'lattice':case 'salt':
 for(let i=0;i<27;i++){let x=(i%3-1)*.63,y=.36+Math.floor(i/9)*.63,z=(Math.floor(i/3)%3-1)*.63;s(x,y,z,i%2?.207:.29,i%2?h:w)}break
 case 'gas':case 'sparks':case 'dots':case 'dust':
 {const speed=n===325?V:n===19?sqrt(Y/300):1;spin(n===7?X:n===284?Math.min(256,2**X):n===323?Math.round(V*.3):23,(a,i)=>s(sin(t*speed+a*3)*1.07,1.14+.95*sin(i*1.56+t*speed),.87*cos(a+t*speed),n===284?.45/Math.cbrt(2**X):.09+(i%3)*.026,i%2?h:g))};break
 case 'jar':case 'tank':case 'glass':case 'cup':vessel(h);break
 case 'bottle':case 'flask':s(0,.74,0,.72,h);edge([0,1.15,0],[0,1.98,0],c,.193);ring(0,1.99,0,.23,w,0,0,.062);break
 case 'test':for(let i=-1;i<=1;i++){edge([i*.59,.3,0],[i*.59,1.81,0],c,.197);edge([i*.59,.31,.04],[i*.59,1.17+.36*sin(i+t),.04],colors[i+2],.196);ring(i*.59,1.94,0,.23,w)}break
 case 'magnet':line([[-.74,1.9,0],[-.74,.61,0],[0,.28,0],[.74,.61,0],[.74,1.9,0]],p,.21);edge([.74,1.03,0],[.74,1.87,0],u,.22);break
 case 'scale':case 'ruler':b(0,1.05,0,.52,2.09,.17,g);for(let j=0;j<10;j++)b(.13,.15+j*.2,.099,.18+.07*(j%2),.039,.023,k);break
 case 'cell':case 'germ':case 'virus':case 'brain':case 'heart':
  if(key==='heart'){s(-.33,1.3,0,.58,p);s(.33,1.3,0,.58,p);edge([0,.87,0],[0,.57,.08],p,.45);break}
  if(key==='cell'&&state.section){
   for(let i=0;i<10;i++)ring(0,1.1-.83*cos(i*.178),0,.82*sin(i*.178),h,0,0,.046)
   ring(0,1.22,0,.82,mint,0,0,.047)
   s(-.15,1.24,.06,.40,v);s(-.14,1.47,.29,.15,f)
   for(let j=0;j<4;j++){const a=j*1.51;s(.59*cos(a),1.28,.59*sin(a),.13,g)}
   break
  }
  s(0,1.1,0,.8,h);spin(key==='brain'?26:12,(a,i)=>{let X=.8*cos(a),m=1.1+.78*sin(a);if(key==='virus')edge([X,m,0],[X*1.38,1.1+(m-1.1)*1.38,0],p,.066);s(X,m,.36*sin(i),key==='brain'?.244:.118,key==='brain'?f:h)})
  if(key==='cell'){s(0,1.1,.64,.32,v);s(.49,.88,.46,.16,g)}
  break
 case 'bone':edge([-.8,.57,0],[.8,1.5,0],w,.146);for(let d of [-1,1])for(let i of [-1,1])s(d*.8+i*.09,1.04+d*.47-i*.16,0,.227,w);break
 case 'lungs':for(let d of [-1,1]){edge([.46*d,.6,0],[.44*d,1.23,0],f,.39);edge([.4*d,1,0],[0,1.55,0],w,.082)}edge([0,1.54,0],[0,2.1,0],w,.11);break
 case 'pill':edge([-.61,.56,0],[0,1.04,0],w,.362);edge([0,1.04,0],[.61,1.52,0],p,.362);break
 case 'eye':s(0,1.05,0,.85,w);s(.04,1.05,.65,.45,c);s(.04,1.05,.99,.22,k);break
 case 'tooth':tooth();break
 case 'mask':s(0,1.06,0,.82,h);eye(-.31,1.24,.69,.18);eye(.31,1.24,.69,.18);line([[-.33,.82,.69],[0,.65+ss*.24,.76],[.33,.82,.69]],k,.05);break
 case 'drum':for(let j=0;j<5;j++)ring(0,.19+j*.27,0,.8,j%2?wood:g,0,0,.14);for(let i=1;i<=6;i++)ring(0,1.29,0,i*.119,w,0,0,.083);for(let d of [-1,1])edge([d*.26,1.6+.22*ss*d,0],[d*.82,2,.14],w,.047);break
 case 'guitar':s(-.42,.68,0,.54,wood);s(-.1,1.08,0,.41,g);edge([0,1,0],[.88,2.19,0],wood,.13);s(-.3,.81,.44,.2,k);break
 case 'mic':stick(1.4,0,0,.069,w);s(0,1.61,0,.45,k);ring(0,1.64,0,.44,w);break
 case 'camera':b(0,.99,0,1.83,1.06,.68,h);s(0,.99,.44,.498,k);s(0,.99,.81,.265,c);b(-.5,1.62,0,.5,.23,.29,w);break
 case 'map':for(let i=0;i<9;i++)b(i%3*.75-.75,.19,Math.floor(i/3)*.57-.57,.746,.25,.564,[mint,l,tea,c][(i+n)%4]);edge([.39,.38,.21],[.39,1.39,.21],w,.05);s(.39,1.46,.21,.243,p);break
 case 'pin':edge([0,.15,0],[0,1.34,0],w,.071);s(0,1.4,0,.46,p);break
 case 'sign':case 'tile':b(0,1,0,1.8,1.25,.21,h);tag(word||'?',0,1,.16,w,Math.min(.48,2.2/(word.length||1)));break
 default:throw Error(key+' @'+n)
 }}
 const objs=row.scene.split(' '),len=objs.length
 if(state.numeric&&![309,329,328].includes(n)){
  const handles=row.controls
  handles.forEach((m,i)=>{
   if(state.fixed&&i)return
   const value=i?Y:X,amount=(value-m.min)/(m.max-m.min)
   const h=.1+1.5*amount,x=i?3.17:-3.17
   const color=i?g:mint
   b(x,h*.5,.6,.18,h,.2,color)
   ring(x,.01,.6,.21,color,0,0,.024)
   s(x,h,.6,.13,w)
   if(state.moving)tag(fmt(value),x,h+.33,.6,color,.28)
  })
 }

 if(n===318&&state.beds){
  const shares=[X,Y,V],loss=state.tier>=2
  shares.forEach((a,i)=>{
   const x=2.04*(i-1),net=loss?a*(1-i*.1):a,color=net>=18?mint:p
   b(x,.08,0,1.85,.16,2.6,wood)
   b(x,.19,0,1.7,.08,2.45,tea)
   for(let k=0;k<5;k++){
    const z=(k-2)*.46
    for(const dx of [-.55,.55]){
     edge([x+dx,.25,z],[x+dx,.72,z],l,.03)
     edge([x+dx,.47,z],[x+dx+.13,.62,z],mint,.025)
    }
   }
   const h=Math.max(0,net)/27
   b(x,.26+h/2,0,.52,.015+h,2.4,c)
   if(loss&&i)b(x,.26+h+Math.max(0,a-net)/54,0,.52,.01+Math.max(0,a-net)/27,2.4,p)
   if(state.tier!==1||i!==2)tag('ABC'[i]+' '+(net<0?'—':fmt(net)),x,2.47,0,color,.31)
   for(let j=0;j<4&&net>0;j++)s(x,.31+h,2.4*((t*.22+j/4)%1)-1.2,.062,w)
  })
  flush();return
 }
 objs.forEach((item,i)=>{
  let [label,pose]=item.split('@'),[raw,word]=label.split(':'),key=raw.replace(/[^a-z]/g,''),D=i-(len-1)/2
  let [x,y,z,q]=pose?pose.split(',').map(Number):[D*(len>3?1.68:2.18),0,abs(D)*-.28,len===1?1.3:len===2?1.13:len===3?(i===1?1.07:.79):.67]
  if(!state.numeric&&raw.includes('^'))y+=.38+.33*ss
  if(!state.numeric&&raw.includes('>'))x+=.58*ss
  if(raw.includes('~'))z+=.6*ss
  if(!pose&&len===3){
   if(n%4===0){z=i===1?-.85:.45;q=i===1?1.22:.73}
   if(n%4===1){z=.54*D;x+=.04;q=i===1?.88:i===0?1.04:.79}
   if(n%4===2){z=i===1?.59:-.86;q=i===1?1.11:.84}
  }
  // Place the manipulated pieces in model space before projection.
  const on=state.pick,idx=state.active,chosen=idx===i
  if(state.numeric){
    if(n===3&&i===0){
      edge([-1.8,.14,1],[1.8,.14,1],w,.024)
      for(let j=-3;j<=3;j++)edge([j*.60,.13,.91],[j*.60,.13,1.09],j?mint:g,.045)
      const cg=(X*Y-200)/(100+Y)*.60
      edge([cg,.15,1],[cg,2.04,1],V===0?mint:g,.018)
      b(-1.2,.38,.53,.5,.47,.44,p)
      tag('100 kg',-1.2,.91,.53,w,.24)
    }
    if(n===3&&key==='durian'){x=X*.60;q=.34+Y/650;y=.16}
    if(n===3&&key==='sign'){x=(X*Y-200)/(100+Y)*.60;y=2.01;z=1;q=.4;word=V===0?'CG ✓':'CG'}
    if(n===4&&i===1)word=X+' × '+Y
    if(n===4&&i!==1){
      for(let j=0;j<(i?Y:X);j++)pivot(x+(j%2-.5)*.75,.63*Math.floor(j/2),0,.4,()=>model(key))
      return
    }
    if(n===7&&i===0)q=.35+X/23
    if(n===10&&i===2){x=1.95+(V===0?0:Math.sign(V)*((t*.27%1)-.5)*2.1);y=Y*.06}
    if(n===10&&i===1){y=X*.053;tag(V>0?'→ Lake':V<0?'← Mekong':'Level',0,2.34,0,w,.39)}
    if(n===14&&i===1)x=V===0?0:Math.sign(V)*((t*.5%1)-.5)*1.8
    if(n===15&&i===0){
      const center=[-1.63,1.18,0]
      for(let j=0;j<V;j++){
        const a=j*2.4,ht=1-2*(j+.5)/V,rad=.56*sqrt(1-ht*ht)
        s(center[0]+rad*cos(a),center[1]+.55*ht,rad*sin(a),.238,j<X?p:c)
      }
      tag(['Be','B','C','N','O','F'][X-4]+'-'+V,-1.64,2.34,0,w,.36)
      return
    }
    if(n===15&&i>0)word=i===1?'p⁺ '+X:'n '+Y
    if(n===26&&i===2){word=V+' H₂O';q=.45+.04*V;tag(word,x,2.18,0,c,.31)}
    if(n===29||n===324){
      if(key==='drop'){q*=.8;y+=.2-.4*((t*1.3)%1)}
      if(key==='flask'){
       const tintColor=V<0?'#79d9f9':V===0?'#ffbde3':'#ee5ba6'
       pivot(x,y,z,q,()=>model(key,tintColor))
       tag(n===29?(V===0?'Equal':V<0?'Acid':'Base'):(V<0?'Before':V===0?'End point':'Past'),x,2.3,z,tintColor,.28)
       return
      }
    }
    if(n===43&&i===1)q=.55+.5*(V+10000)/30000
    if(n===59&&i===1)y=.12*Y
    if(n===100&&i===2)word=fmt(V)+'×'
    if(n===110&&i!==1)word=i===0?'Aa '+Y:'E '+X/2
    if(n===116&&i===2)tag(Y+' NH₃',x,2.1,z,w,.3)
    if(n===116&&i===1)tag(X+' H₂',x,2.38,z,w,.32)
    if(n===151&&i===1)q=.51+.006*(X+2*Y)
    if(n===164&&i===0){
     const gridW=X*.074,gridH=Y*.074,x0=-2.12
     b(x0,1.36,0,gridW,gridH,.12,tea)
     for(let j=0;j<=X;j++)edge([x0-gridW/2+j*.074,1.36-gridH/2,.074],[x0-gridW/2+j*.074,1.36+gridH/2,.074],mint,.006,false)
     for(let j=0;j<=Y;j++)edge([x0-gridW/2,1.36-gridH/2+j*.074,.074],[x0+gridW/2,1.36-gridH/2+j*.074,.074],mint,.006,false)
     return
    }
    if(n===187&&i===2)tag((V>=0?'+':'')+V,x,2.31,z,V<0?p:mint,.29)
    if(n===193&&i===2)tag(V<0?'—':String(V),x,2.25,z,V<25?p:mint,.34)
    if(n===215&&i===1){for(const d of [-1,1])b(d*X/10,1,0,.1,1.91,1,V<0?p:mint);b(0,.71,.35,1.90,.71,.8,g);return}
    if(n===217&&i===1){x=1.4*((t*V/10)%2-1);tag(X<Y?'Cut':X===Y?'Equal':'Pack',0,2.26,0,w,.32)}
    if(n===222&&i===1)q=.41+.76/(1+V)
    if(n===243&&i===0)x=-2.33+X*.025
    if(n===269&&key==='sound'){
     const curve=[];for(let j=0;j<=100;j++)curve.push([-1.43+.0286*j,1+.63*sin(TAU*(j*.01*X/220)-t),0]);line(curve,g,.037);return
    }
    if(n===299&&key==='bulb')q=.47+.062*Y
    if(n===318&&i===2)tag(V<0?'—':String(V),x,2.3,z,mint,.34)
    if(n===320&&key==='battery')tag(fmt(Math.max(0,V))+' Wh',x,2.06,z,V<0?p:mint,.3)
    if(n===336&&i===0)tag('n = '+X,x,2.53,z,c,.3)
    if(n===337&&i===0)tag(X+' ticks',x,2.48,z,g,.30)
    if(n===351&&key==='target')q*=X/50
    if(n===19&&key==='gas')q=.44+X*.063
    if(n===21&&key==='sign')word=i?'+'+X:String(-2*Y)
    if(n===22&&key==='dots')return
    if(n===23&&key==='sign')word=18*X+' / '+44*Y+' g'
    if(n===26&&i<2)word=i?Y+' O₂':X+' H₂'
    if(n===28&&key==='crystal')q=V>0?.35+V*.012:0
    if(n===31&&i!==0)q=i===1?.4+Math.min(1.12,V*.61):1.2-Y*.008
    if(n===52&&i===0)y=.05+(1-Math.cos(t))*(.26+Y*.61)
    if(n===64&&key==='array'||n===69&&key==='grid'||n===344&&key==='grid'){
      const total=n===64?X*Y:n===69?Y:20,cols=n===64?Y:5,sz=n===64?.365:.44
      for(let j=0;j<total;j++){
        let vx=(j%cols-(cols-1)/2)*sz,vz=(Math.floor(j/cols)-Math.ceil(total/cols)/2+.5)*sz
        if(n===64)pivot(vx,.12,vz,.173,()=>model('duck'))
        else b(vx,.28,vz,sz*.9,.22,sz*.9,j<X?g:u)
      }
      return
    }
    if(n===69&&i!==1)word=i?fmt(V)+'%':X+'/'+Y
    if(n===70&&i===1){
      for(let h=0;h<3;h++)for(let z0 of [-.7,.7])for(let d of [-.7,.7]){
       const vec=[d+.24*X*(h-1),h*Y*.38+.12,z0]
       s(...vec,.106,g)
       if(h<2)edge(vec,[vec[0]+.24*X,vec[1]+Y*.38,z0],c,.033)
       edge(vec,[vec[0],vec[1],-z0],mint,.024);edge(vec,[vec[0]-2*d,vec[1],z0],mint,.024)
      }return
    }
    if(n===71&&key==='palm')q=.46+V*.046
    if(n===72){if(i===0){
      for(let j=-4;j<=4;j++){let m=j*.39
       edge([m,0,-1.56],[m,0,1.56],j?u:w,j?.011:.025)
       edge([-1.56,0,m],[1.56,0,m],j?u:w,j?.011:.025)
      }
      line([[0,.05,0],[X*.39,.05,0],[X*.39,.05,-Y*.39]],g,.04)
      return
    }if(i===1){x=X*.39;z=-Y*.39;q=.45}if(i===2)word=X+', '+Y}
    if(n===95){
     if(i)return
     for(let j=-5;j<=5;j++){let a=j*.32;edge([a,0,-1.6],[a,0,1.6],j?u:w,.012);edge([-1.6,0,a],[1.6,0,a],j?u:w,.012)}
     let end=[X*.32,.14,-Y*.32]
     edge([0,.13,0],end,mint,.05);s(...end,.14,g);tag(X+', '+Y,end[0],.66,end[2],w,.33)
     return
    }
    if(n===73&&key==='bars'){for(let j=0;j<X;j++){const h=(j/X)**2*2.14;b((j/X-.5)*2.6,h*.5,0,2.56/X,h,.55,j%2?c:g)}return}
    if(n===75&&i===2)x=.64+1.46*X
    if(n===76&&key==='fruit'){
     for(let j=0;j<Math.min(32,V);j++)pivot(-2.5+(j%4)*.37,.48*Math.floor(j/8),.56*(j%8>=4?1:0),.218,()=>model('fruit'));return
    }
    if(n===76&&key==='tile')word=String(V)
    if(n===80&&key==='tile')word=fmt(V)+'×'
    if(n===82&&key==='drop')y=.85-V*.042
    if(n===89&&key==='mango')y=.38*X
    if(n===91&&i<2){x=(i===0?-.85:-.73)+Math.min(3.7,.24*V*((t%TAU)/2)**2);if(!i){y=1.03;q=.52}}
    if(n===94&&i===0)x=-2.4+Math.min(1.23,V/25)
    if(n===96&&i===2)x=1+X*.31
    if(n===99&&key==='box')y=1.64*((t/Y)%1)
    if(n===113&&i===1)tag((V>0?'+':'')+fmt(V)+' L',0,2.26,0)
    if(n===125&&i===0){
      pivot(x,.98,0,1,()=>{const p=[];for(let j=0;j<5;j++){const a=X*Math.PI/180+Math.PI*(.25+j*.5);p.push([cos(a),sin(a),0]);s(...p.at(-1),.12,mint)}line(p,g,.053)});return
    }
    if(n===163&&i===0){
     const dx=2*cos(X*Math.PI/180),dy=2*sin(X*Math.PI/180)
     edge([-3,.14,.5],[dx-3,.14+dy,.5],w,.057);edge([-3,.14,.5],[dx-3,.14,.5],mint,.041);edge([dx-3,.14,.5],[dx-3,.14+dy,.5],g,.041);s(dx-3,.14+dy,.5,.12,w);return
    }
    if(n===141&&i===1)x=-.87+1.8*(t*.24%1)
    if(n===158&&i===0)x=-2+Math.sin(t*X)*.47
    if(n===165&&i===1)tag('10^'+V+' m',0,2.74,0)
    if(n===167&&i===1)x=-.72+X*.013
    if(n===178&&i===0)q=.34+X*.008
    if(n===198&&i===2)word=X+'%'
    if(n===208&&i===1){for(let j=0;j<Math.min(28,V);j++){let h=2.9*X;b(0,j*h*.43,0,1.6,h*.36,1.2,j%2?g:u);if(j*h*.43>1.9)break}return}
    if(n===216&&key==='ship')y=V*.011
    if(n===225&&i===0){b(x,1,0,1.5,1.5,.4,'#ff'+X.toString(16).padStart(2,'0')+Y.toString(16).padStart(2,'0'));return}
    if(n===220&&key==='tank')y=X*.17
    if(n===221&&key==='storm')x=1.2+.014*V
    if(n===229&&key==='tile')word=fmt(1000/X)+' fps'
    if(n===230&&key==='cloud')y=X*.77
    if(n===251&&key==='tuk')x=1.35*Math.tanh(V/12)
    if(n===264&&key==='tile')word=String(i?7-X:8+X)
    if(n===265&&key==='tile')word=i?String(V):'x'+(X===5?'':X<5?'+'+(5-X):String(5-X))
    if(n===266&&key==='ladder'){
     let angle=X*Math.PI/180
     for(let d of [-.29,.29])edge([-3.17,.1,d],[-3.17+2.35*cos(angle),.1+2.35*sin(angle),d],w,.055)
     for(let j=1;j<9;j++){let a=-3.17+j*.25*cos(angle),h=.1+j*.25*sin(angle);edge([a,h,-.29],[a,h,.29],g,.04)}
     return
    }
    if(n===269&&i===2)word=X+' Hz'
    if(n===272&&i===0)q=.55+.062*X
    if(n===286&&i===1)q=.46+X*.69
    if(n===295&&i===0)x=-2.2+.56*sin(t*X)
    if(n===297&&key==='box')q=.5+.0009*(X+Y)
    if(n===310&&key==='heart')q*=1+.1*abs(sin(t*V*Math.PI/60))
    if(n===311){if(i!==1)y=X*.35;else{y=.7;for(let u0 of [-.54,.54])edge([x+u0,0,z],[x+u0,y,z],wood,.054)}}
    if(n===312&&i===2){x=2.3*cos(t/V);z=1.65*sin(t/V);y=.34}
    if(n===315&&i===1)q=.52+X*.04
    if(n===317&&i===1){x=-2+4*X/Y;q=.55;edge([-2,1,0],[2,.16,0],g,.018);edge([-2,1,0],[2,Math.min(2.98,1+.39*V),0],g,.018)}
    if(n===317&&i===2)q=.5+Math.min(.96,V*.135)
    if(n===319&&i===1)q=.55+.05*X
    if(n===323&&i===0)word=X+' V'
    if(n===323&&i===2&&V===0)return
    if(n===332&&key==='cup'){for(let j=0;j<X;j++)pivot((j%5-2)*.52,.65*Math.floor(j/5),.48,.32,()=>model('cup'));return}
    if(n===335&&key==='mesh'){for(let j=0;j<X;j++){let at=j=>[1.16*cos(j*TAU/X),1.35+1.16*sin(j*TAU/X),0];s(...at(j),.12,g);for(let h=0;h<j;h++)edge(at(j),at(h),mint,.016)}return}
    if(n===339&&key==='tile'&&Number(word)===V)y=.56
    if(n===349&&i===2){x=.6+1.55*cos(X*Math.PI/180);y=1.3*sin(X*Math.PI/180)}
    if(n===350&&key==='nodes'){for(let j=0;j<3;j++)b(1.3+j*.64,.75,0,.49,1.42,.55,j<V?mint:u);return}

  }else{
    if(chosen){y+=.19;q*=1.11;ring(x,.085,z,q*.95,g,0,0,.04)}
    if(n===37&&i===1)word=on>=0?row.choices[on][0]:'___'
    if(n===37&&on===0&&i===0)y+=abs(ss)*.61
    if(n===40&&on>=0){if(on===0&&!i||on===1&&i===2||on===2&&i!==1)return}
    if(n===25&&key==='gas'&&on===1){if(i===1)return;x=0;q=1.27}
    if(n===25&&on===2&&key==='gas'){if(!i)ring(0,1,0,1.8,g,.28,0,.038);return}
    if(n===55&&key==='earthcut'&&on>=0)tag(['1200 km','35 km','2900 km'][on],x,2.5,0,mint,.31)
    if(n===33&&i!==1&&on>=0&&(on!==0||i===0))return
    if(n===6&&key==='plant'&&on===0)x=-.3
    if(n===13&&key==='salt'&&on===0)q=1.2
    if(n===17&&i===1&&on>=0)tag(['590 + 620','590 + 610','?'][on],0,2.6,0)
    if(n===30&&on>=0&&i===1)word=['Bent','Pyramid','Tetra'][on]
    if(n===63&&key==='bulb'&&on>0)q=.35
    if(n===68&&i===0)q=1.04
    if(n===252&&on>=0&&i<2)y+=abs(sin(t*3))*(on===i?.77:.24)
    if(n===313&&i===2&&on>=0){if(on===2)return;x=on===0?-1.1:1.87}
  }

  if(state.spread){
   const dest=(i-(len-1)/2)*Math.min(2.75,6.6/Math.max(1,len-1))
   x=dest;y=.08+(i%2)*.47;z=0;q=Math.min(q,2.8/len)
  }
  if(state.offset[i]){const [dx,dy,dz]=state.offset[i];x+=dx;y+=dy;z+=dz}
  if(q<=0)return
  if(!state.numeric&&state.tier===2&&state.active===i)tag('?',x,2.75,z,g,.4)
  if(!state.numeric&&state.tier===3)ring(x,.08,z,q*1.12,chosen?g:v,0,0,.025)
  if(state.focus===i)ring(x,.04,z,q*1.14,mint,0,0,.034)
  if(row.order&&state.sequence?.includes(i)){
    const j=state.sequence.indexOf(i)
    tag(String(j+1),x,2.38+Math.min(.25,y),z,g,.36)
  }
  const hit=point(x,y+.93*q,z)
  state.hits.push({i,x:hit[0],y:hit[1],d:hit[2],r:1.06*Z*q})
  const rot=n===125&&!i?X*Math.PI/180:n===78&&i===1?X*Math.PI/180:n===255&&!i?t*V/130:raw.includes('*')?t:raw.includes('/')?-.84:.11-.154*D+.068*sin(t+i)
  floor(x,z,q*.91,'#050a1a70')
  pivot(x,y,z,q,()=>model(key,n===349&&i===1?tint(g,.12+.88*V/100):n===225&&i<=1?'#ff'+X.toString(16).padStart(2,'0')+Y.toString(16).padStart(2,'0'):chosen?g:colors[(n*3+i*3)%8],word?.replaceAll('_',' ')),rot)
 })
 flush()
}
