// A small orthographic renderer. Rotate world coordinates, then depth-sort
// solid faces, points and edges. Camera and animation are independent.
const PI=Math.PI,T=2*PI,cos=Math.cos,sin=Math.sin
let yaw=.51,zoom=1,clock=0,active=false,paused=false,scene={},last=0,points=[],texture,earthCache
const globeImage=new Image()
globeImage.onload=()=>{
 const b=document.createElement('canvas');b.width=globeImage.width;b.height=globeImage.height
 const g=b.getContext('2d');g.drawImage(globeImage,0,0);texture=g.getImageData(0,0,b.width,b.height);paint()
}
function ball(g,x,y,r,color){
 const a=g.createRadialGradient(x-r*.25,y-r*.4,.02*r,x,y,r)
 a.addColorStop(0,'#fff7de');a.addColorStop(.36,color);a.addColorStop(1,'#091830')
 g.fillStyle=a;g.beginPath();g.arc(x,y,r,0,T);g.fill()
}
function earth(g,x,y,r,light){
 if(!texture){ball(g,x,y,r,'#38bbd1');return}
 if(!earthCache){const b=document.createElement('canvas');b.width=b.height=384
 const c=b.getContext('2d'),im=c.createImageData(384,384),map=[]
 for(let j=0;j<384;j++)for(let i=0;i<384;i++){
 const X=(i-192)/192,Y=(192-j)/192,d=X*X+Y*Y;if(d>=1)continue
 const Z=Math.sqrt(1-d)
 map.push([4*(j*384+i),Math.floor((.5+Math.atan2(X,Z)/T)*texture.width),Math.floor((.5-Math.asin(Y)/PI)*texture.height)*texture.width,.6+.75*Z+.18*Y-.18*X,Math.pow(1-Z,4)*130])
 }
 earthCache={b,c,im,map}
 }
 const a=earthCache,shift=Math.round(((1.212+yaw/T)%1+1)%1*texture.width)
 if(a.key!==shift+'-'+light){
  a.key=shift+'-'+light
  for(const [p,u,v,k,edge] of a.map){
   const j=4*((u+shift)%texture.width+v)
   for(let h=0;h<3;h++)a.im.data[p+h]=texture.data[j+h]*k*light+edge*(.55+h*.52)
   a.im.data[p+3]=255
  }
  a.c.putImageData(a.im,0,0)
 }
 g.drawImage(a.b,x-r,y-r,2*r,2*r)
}
function world(g,cx,cy,r,s){
 const glow=g.createRadialGradient(cx,cy,r*.86,cx,cy,r*1.17)
 glow.addColorStop(0,'#61eaffab');glow.addColorStop(1,'#198eff00');g.fillStyle=glow;g.fillRect(cx-1.2*r,cy-1.2*r,2.4*r,2.4*r)
 earth(g,cx,cy,r,s.light??1)
 const project=([lon,lat])=>{let b=(lon/360-.212)*T-yaw,a=lat*T/360;return [cx+r*sin(b)*cos(a),cy-r*sin(a),cos(b)*cos(a)]}
 if(s.trade){
 const start=project([104.9,11.55])
 for(const [i,loc] of [[103.8,1.3],[139.7,35.7],[78,22],[115,-30],[121,15],[55,25]].entries()){
 const end=project(loc)
 if(start[2]<0||end[2]<0)continue
 const d=s.open>i,px=(start[0]+end[0])/2,py=(start[1]+end[1])/2-r*.23
 g.beginPath();g.moveTo(...start.slice(0,2));g.quadraticCurveTo(px,py,end[0],end[1]);g.strokeStyle=d?'#82ffdb':'#ff9977';g.lineWidth=2;g.setLineDash(d?[]:[4,5]);g.stroke();g.setLineDash([])
 ball(g,end[0],end[1],4,d?'#41edcb':'#ff7744')
 const q=(clock*.22+i/6)%1,k=1-q;if(d){
  const x=k*k*start[0]+2*q*k*px+q*q*end[0],y=k*k*start[1]+2*q*k*py+q*q*end[1]
  g.fillStyle='#ffe182';g.fillRect(x-7,y-2,14,4);g.fillStyle='#64fff1';g.fillRect(x-5,y-6,6,4);g.fillStyle='#f4faff';g.fillRect(x+2,y-4,3,2)
 }
 }
 if(start[2]>0){ball(g,start[0],start[1],7,'#ffce65');g.fillStyle='#fff9df';g.font='bold 14px system-ui';g.textAlign='center';g.shadowColor='#001e26';g.shadowBlur=4;g.fillText(t('Cambodia','កម្ពុជា'),start[0],start[1]-13);g.shadowBlur=0}
 }
 if(s.haze)for(let i=0;i<s.haze;i++){const a=i*2.4+.04*clock;g.fillStyle='#a0a6b633';g.beginPath();g.arc(cx+cos(a)*r*.97,cy+sin(a)*r*.97,r*.13,0,T);g.fill()}
}
function paint(){
 const w=cv.clientWidth,h=cv.clientHeight;if(w<10||h<10)return
 const d=Math.min(2,window.devicePixelRatio||1),g=cv.getContext('2d')
 if(!g)return
 if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
 const s=scene,sky=g.createLinearGradient(0,0,0,h),H=Math.min(h,w*.81),x0=w/2,y0=h*.52
 const tone=['#207871','#38508b','#a85a32','#633887','#783537','#354259'][s.world]||'#125465'
 sky.addColorStop(0,'#071429');sky.addColorStop(.68,tone);sky.addColorStop(1,'#071927')
 g.setTransform(d,0,0,d,0,0)
 if(s.civ){districtCache=null;paintCambodia(g,w,h,s.civ);return}
 g.fillStyle=sky;g.fillRect(0,0,w,h)
 for(let i=0;i<90;i++){g.fillStyle='rgba(239,255,246,'+(.5+.34*sin(i+clock))+')';g.fillRect((i*187.53)%w,(i*71.4)%h,1.6,1.6)}
 points=[]
 if(s.globe){world(g,x0,h*.5,H*.408*zoom,s);return}
 if(!s.object&&s.world!==4&&s.world!==5&&(s.era==null||s.era>=6)){drawDistrict(g,w,h,s);return}
 const items=[],ca=cos(yaw),sa=sin(yaw),unit=H*zoom/(s.object?8.5:12.7),tilt=s.object?.34:.53
 const pt=([x,y,z])=>{const depth=z*ca+x*sa;return [x0+(ca*x-sa*z)*unit,y0+(s.object?.25:1.16)*unit+(depth*tilt-y*Math.sqrt(1-tilt*tilt))*unit,depth*Math.sqrt(1-tilt*tilt)+y*tilt]}
 const poly=(vs,col,shade=0,stroke=0)=>{const v=vs.map(pt);items.push([v.reduce((sum,p)=>sum+p[2],0)/v.length,v,col,shade,stroke])}
 const dot=(v,size,col)=>{let p=pt(v);items.push([p[2],p,col,0,0,size*unit])}
 const wire=(a,b,col='#ffce82',width=.04)=>poly([a,b],col,0,width*unit)
 function box(x,y,z,a,b,c,col){
  const ring=Y=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+i*a/2,Y,z+j*c/2])
  let bot=ring(y),top=ring(y+b)
  for(let k=0;k<4;k++){let m=(k+1)%4
   if([-ca,sa,ca,-sa][k]>0)poly([bot[k],bot[m],top[m],top[k]],col,[.24,.32,.14,.27][k])}
  poly(top,col)
 }
 const disc=(R,y,col,tilt=0,n=38)=>{const f=i=>[cos(i*T/n)*R,y+sin(i*T/n)*tilt,sin(i*T/n)*R];for(let i=0;i<n;i++)wire(f(i),f(i+1),col,.028)}
 const city=()=>{
  let future=s.world,night=future===5,crisis=future===4||night,era=s.era??7,eraK=(era+1)/8,activity=s.amount??.5
  const lights=night?'#293748':crisis?'#cf745c':future===3?'#f89afb':'#ffe592'
  const swatches=['#51cb87','#e09e64','#96b8ce','#63bfda','#ffa679','#e3f6ee','#eab04e','#4ddbc8','#92c176','#419aea']
  const water=crisis?'#354655':'#22768c'
  for(let i=-5;i<=5;i++){wire([-5,-.58,i],[5,-.58,i],'#65dbe338',.016);wire([i,-.58,-5],[i,-.58,5],'#65dbe338',.016)}
  for(let x=-4;x<=4;x+=2)for(const z of [-2.5,0,2.5])box(x,-.48,z,2,.43,2.5,water)
  for(let i=0;i<10;i++){
   const x=(i%5-2)*1.93,z=i<5?-1.72:1.72,amt=s.auto?s.auto[i]/100:activity
   let color=crisis?'#666d78':future===1?'#91bff6':future===3?'#9787c4':future===2&&i%3?'#927767':swatches[i]
   const height=(future===2&&i%3===0?3.7:future===3?2.25:crisis?.45:1+(.44+(i%4)*.27)*amt+(.45*(future===1)))*eraK
   box(x,-.06,z,1.76,.18,2.36,s.focus===i?'#ffe187':night?'#415642':future===0?'#6ace94':'#338279')
   box(x,.12,z,1.56,.07,2.15,'#164559')
   if(i===0||era<2&&i%2===0){
    for(let k=-2;k<3;k++)box(x+k*.29,.2,z,.22,.12+.12*amt,1.9,night?'#616352':k%2?'#b1db49':'#81ad37')
    if(amt>0&&!night&&era>3)box(x+.5*sin(clock),.56,z,.25,.2,.45,'#fff3bb')
   }else if(i===7&&era>3&&!crisis){
    for(let k=-1;k<=1;k+=2){
     let a=x+k*.41
     box(a,.18,z,.1,1.64,.1,'#dcf6ee');dot([a,1.88,z],.13,'#ffc367')
     for(let j=0;j<3;j++){let v=j*T/3+clock*(1+amt);wire([a,1.88,z],[a+.74*cos(v),1.88+.74*sin(v),z],'#dffffc',.082)}
     box(a,.21,z+.73,.64,.16,.46,'#408bbc')
    }
   }else{
    const n=Math.max(1,Math.round(height*2)),dh=height/n
    for(let k=0;k<n;k++){
     box(x,.19+k*dh,z,1.06,dh*.78,1.12,color)
     box(x,.19+(k+.78)*dh,z,1.09,dh*.22,1.14,night||crisis&&k%2?'#26333b':amt>.5?'#69edec':lights)
    }
    const Y=.19+height
    if(i===4||era<3||i===6){for(let k=0;k<3;k++)box(x,Y+k*.16,z,1.42-k*.35,.16,1.38-k*.32,k%2?'#c66932':'#ecb04c');dot([x,Y+.55,z],.11,lights)}
    else if(i===5){box(x,Y,z,.75,.085,.21,'#ff755c');box(x,Y,z,.22,.09,.81,'#ff755c')}
    else if(i===9||future===1)dot([x,Y,z],.53,'#63d9f1')
    else if(i===2||i===1){box(x+.32,Y,z,.22,.46,.22,lights);box(x-.22,Y,z,.24,.3,.25,lights)}
    else box(x,Y,z,.91,.13,.72,amt>.4?'#5891e8':'#9fdcdc')
    if(future===3){wire([x,Y,z],[x,Y+1,z],lights);dot([x,Y+1,z],.13,'#ff6f94');wire([x,Y+1,z],[x+sin(clock+i),.43,z-.63],'#ff518a95',.025)}
   }
   if(future===0||i%2===0){box(x-.54,.24,z+.78,.09,.4,.09,'#ba723a');dot([x-.54,.78,z+.78],.27,night?'#416932':'#86e377')}
   if(s.focus===i)dot([x,height+1.12+.12*sin(clock*3),z],.18,'#ffd05c')
   points.push([...pt([x,.6,z]),i])
  }
  if(!night)for(let k=0;k<(crisis?1:4);k++){
   const a=((clock*(.55+activity)+k*2.4)%9.4)-4.7
   box(a,.02,.06,.66,.12,.23,k%2?'#f59c53':'#a4edc5')
   if(era>4&&(k===0||activity>.6)){let h=2.7+.18*sin(k+clock);dot([a,h,k*.5],.22,lights);wire([a-.46,h,k*.5],[a+.46,h,k*.5],'#e5ffff',.08)}
  }
  if(future===1||era===8)for(let i=0;i<9;i++)dot([4.6*cos(clock*.43+i*.71),3.1+.54*sin(i),3.6*sin(clock*.43+i*.71)],.115,'#aeedff')
 }
 if(s.object==='stars'){
  let phase=s.kind
  if(phase===0)world(g,x0,y0,H*.235*zoom,{})
  if(phase===1)dot([0,0,0],1.42,'#ffac21')
  if(phase===2)for(let i=0;i<560;i++){
   let r=4*Math.sqrt(i/560),a=r*1.43+i%4*T/4+clock*.035+.12*sin(i)
   dot([r*cos(a),sin(i*9.993)*.36,r*sin(a)],.022+.034*(1-r/5),i%3?'#b5defe':'#ffc870')
  }
  if(phase<2)for(let j=0;j<(phase?5:1);j++){
   let r=3.35-j*.24;disc(r,0,'#a6f5eeaa',j*.7-1)
   for(let i=0;i<(phase?14:4);i++){
    let a=T*i/(phase?14:4)+clock*.19
    let X=r*cos(a),Y=sin(a)*(j*.7-1),Z=r*sin(a)
    box(X,Y,Z,.167,.19,.24,'#f6d794');dot([X,Y+.18,Z],.065,'#fff697')
    for(let side of [-1,1]){box(X+.26*side,Y+.04,Z,.294,.061,.23,'#408cf3');wire([X+.12*side,Y+.12,Z],[X+.362*side,Y+.12,Z],'#76e8fd',.022)}
   }
  }
 }else if(s.object==='tech'){
  const k=s.kind,u=clock*.85,b='#6cebd4',a='#ffbf69',c='#818ffb',w='#dfeefa'
  disc(3.6,-2.05,'#6dedcd');disc(3.24,-2,'#34768c')
  if([0,5,13].includes(k)){
   const N=[9,14,22][[0,5,13].indexOf(k)],P=[]
   for(let i=0;i<N;i++){const h=i/N*2-1,r=2.4*Math.sqrt(1-h*h),q=i*2.4+u*.34;P.push([r*cos(q),2*h,r*sin(q)])}
   P.forEach((v,i)=>{dot(v,.22+.04*sin(i+u*4),i%3?b:a);for(let j of [1,3])wire(v,P[(i+j)%N],i%2?'#849aff80':'#69ffa880')})
   if(k===5)box(0,-2.3,0,2,.33,1.7,c)
  }else if(k===1){box(0,-.75,0,1.6,1.85,1,w);box(0,1.25,0,1.46,1,.92,a)
   for(let i of [-1,1]){dot([i*.32,1.82,.5],.15,c);box(i*.5,-2,0,.5,1.24,.6,c);let p=[i*1.62,.69+sin(u+i),0];wire([i*.76,.7,0],p,b,.32);dot(p,.34,a);wire(p,[i*1.85,p[1]+.6,.7],w,.24)}
  }else if([2,4,10].includes(k)){
   for(let i=0;i<3;i++){let R=2.5-i*.4;disc(R,0,[a,c,b][i],k===4?i*1.6-1.6:i*.38)
    for(let j=0;j<12;j++){let h=T*j/12+u;dot([R*cos(h),sin(h)*(k===4?i*1.6-1.6:i*.38),R*sin(h)],k===10?.33:.14,j%2?a:b)}}
   dot([0,0,0],k===2?1.05:.55,k===2?'#ff7420':b)
  }else if(k===3){for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let z=-1;z<=1;z++){dot([i*1.45,j*1.45,z*1.45],.42,(i+j+z)%2?b:a);if(i<1)wire([i*1.45,j*1.45,z*1.45],[(i+1)*1.45,j*1.45,z*1.45],w,.08)}}
  else if(k===6||k===14){for(let i=0;i<20;i++){let q=i*.44+u,X=cos(q)*1.11,Y=(i-9.5)*.25,Z=sin(q)*1.11;dot([X,Y,Z],.19,a);dot([-X,Y,-Z],.19,b);wire([X,Y,Z],[-X,Y,-Z],k===14&&i%4===1?'#ff6767':c,.085)}}
  else if(k===7||k===12){dot([0,0,0],1.62,k===7?b:c);for(let i=-2;i<=2;i++)disc(2.2,i*.8,w,k===12?.85:0);for(let i=0;i<6;i++)box(2.55*cos(i*T/6),0,2.55*sin(i*T/6),.34,1.1,.44,a)}
  else if(k===8){for(let j=-2;j<=2;j++){box(0,-1.4,j,4.8,.45,.81,'#5fa862');for(let i=-2;i<=2;i++)dot([i,-.53+.22*cos(i+j+u),j],.25,b)}box(2*sin(u),1,0,.42,.39,3.8,a)}
  else if(k===9){let h=Math.floor((clock*3)%10);for(let i=0;i<=h;i++){box(0,-1.8+i*.34,0,3.7,.28,2.6,i%2?a:w)}box(1.55*cos(clock*3),-1.2+h*.34,0,.44,.74,.52,b)}
  else{for(let i=0;i<25;i++)dot([1.6*cos(i*8),sin(i*3.6),1.62*sin(i*8)],.65,i%2?'#a89284':'#726579');box(2.1*cos(u),1.7,2.1*sin(u),.9,.45,.8,a)}
 }else city()
 items.sort((a,b)=>a[0]-b[0])
 for(const [,v,col,shade,width,size] of items){
  if(size){ball(g,v[0],v[1],size,col);continue}
  g.beginPath();v.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))
  if(width){g.lineWidth=width;g.strokeStyle=col;g.stroke();continue}
  g.closePath();g.fillStyle=col;g.fill()
  if(shade){g.fillStyle='rgba(1,12,35,'+shade+')';g.fill()}
  g.strokeStyle='#00122b22';g.lineWidth=.65;g.stroke()
 }
}
function loop(now){
 if(!active||document.body.classList.contains("ftActive"))return
 if(!paused&&!document.hidden&&video.paused&&now-last>52){clock+=Math.min((now-last)/1000,.1);last=now;if(tab!==5||civPlace<0||now>=atlasDragTime)paint()}
 if(!paused&&!document.hidden&&video.paused)frame=requestAnimationFrame(loop)
}
let frame=0
function wake(){cancelAnimationFrame(frame);paint();if(active&&!paused&&!document.hidden&&video.paused)frame=requestAnimationFrame(loop)}
for(let event of ['pause','play','ended'])video.addEventListener(event,wake)
document.addEventListener('visibilitychange',wake)
new IntersectionObserver(es=>{active=es[0].isIntersecting;wake()}).observe(cv)
new ResizeObserver(()=>paint()).observe(cv)
let drag
cv.onpointerdown=e=>{drag=[e.clientX,yaw,e.clientY];cv.setPointerCapture(e.pointerId)}
cv.onpointermove=e=>{if(tab===5&&civPlace>=0)return;if(drag){yaw=drag[1]+(e.clientX-drag[0])*.012;paint()}}
cv.onpointercancel=()=>drag=null
cv.onpointerup=e=>{
 if(!drag)return
 if(tab===5&&Math.hypot(e.clientY-drag[2],e.clientX-drag[0])<9){
  const r=cv.getBoundingClientRect()
  civHit(e.clientX-r.left,e.clientY-r.top)
 }
 if(tab===0&&!sub&&points.length&&Math.hypot(e.clientY-drag[2],e.clientX-drag[0])<9){
 const rect=cv.getBoundingClientRect(),d=p=>Math.hypot(p[0]+rect.left-e.clientX,p[1]+rect.top-e.clientY)
 const best=points.slice().sort((a,b)=>d(a)-d(b))[0]
 if(d(best)<cv.clientHeight*.17){cityIndex=best[3];show()}
 }
 drag=null
}
cv.onkeydown=e=>{if(['ArrowLeft','ArrowRight','+','-'].includes(e.key)){e.preventDefault();camera({'ArrowLeft':'left','ArrowRight':'right','+':'in','-':'out'}[e.key])}}
function camera(action){
 if(action==='left'||action==='right')yaw+=(action==='right'?1:-1)*.32
 if(action==='in'||action==='out')zoom=tab===5&&civPlace>=0?clip(zoom*(action==='in'?1.22:1/1.22),.64,3.4):clip(zoom+(action==='in'?1:-1)*.12,.67,1.44)
 if(action==='center'){if(tab===5){civCamera(civPlace);show();return}else{zoom=1;yaw=scene.globe?.5:.51}}
 if(action==='pause'){
  paused=!paused;pauseLabel()
  if(paused&&tab===5&&civTimer){clearInterval(civTimer);civTimer=0;show()}
 }
 wake()
}
