// Orthographic 3D dioramas with independent yaw, pitch and scale. Render
// opaque faces back to front, then anchor tappable labels in screen space.
let civHits=[],civTilt=.75,civNight=false,civStart=0,civPlace=-1,civDetail=-1
function civCamera(i){
 civPlace=i;civDetail=-1
 yaw=i<0?0:.38;zoom=1;civTilt=i<0?.76:.55
}
function paintCambodia(g,w,h,s){
 const place=civPlace,map=place<0,D=civNight,small=w<460,ca=cos(yaw),sa=sin(yaw),pitch=civTilt,lift=Math.sqrt(1-pitch*pitch)
 const range=map?15.8:16.8,U=zoom*Math.min(w/range,h/(map?11.65:11.8))
 const y0=h*(map?.5:.55),cx=w/2,N=s.builds.length,last=s.builds.at(-1),eco=s.econ,V=s.score
 const daylight=D?'#ffd27b':'#fff2af',roof=D?'#cd5251':'#e76438',gold='#ffca52',glass=D?'#224689':'#299fc4',wall=D?'#537aa0':'#ffe1a1'
 const sea=D?'#174d78':'#24aebc',green=D?'#287063':'#5db954',slate=D?'#344265':'#516a75'
 const grad=(a,b,y=0,Y=h)=>{let fill=g.createLinearGradient(0,y,0,Y);fill.addColorStop(0,a);fill.addColorStop(1,b);return fill}
 const P=(x,y,z)=>[cx+U*(x*ca-z*sa),y0+U*(pitch*(z*ca+x*sa)-y*lift)]
 const poly=(points,col,stroke,weight=1)=>{
  g.beginPath();for(let i=0;i<points.length;i++){let p=points[i];i?g.lineTo(...p):g.moveTo(...p)}
  g.closePath();if(col){g.fillStyle=col;g.fill()}
  if(stroke){g.strokeStyle=stroke;g.lineWidth=weight;g.stroke()}
 }
 function line(points,col,size=1,dash=[]){
  g.strokeStyle=col;g.lineWidth=size;g.setLineDash(dash);g.beginPath()
  for(let i=0;i<points.length;i++)i?g.lineTo(...points[i]):g.moveTo(...points[i])
  g.stroke();if(dash.length)g.setLineDash([])
 }
 function oval(x,y,a,b,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.abs(a),Math.abs(b),0,0,T);g.fill()}
 function halo(x,y,r,c){
  const fill=g.createRadialGradient(x,y,0,x,y,r)
  fill.addColorStop(0,c);fill.addColorStop(1,c.slice(0,7)+'00')
  oval(x,y,r,r,fill)
 }
 const beam=(a,b,c,r=.042)=>line([P(...a),P(...b)],c,Math.max(.65,r*U))
 const dot=(x,y,z,size,c)=>oval(...P(x,y,z),U*size,U*size,c)
 const plot=(x,y,z,a,b)=>[P(x-a/2,y,z-b/2),P(x+a/2,y,z-b/2),P(x+a/2,y,z+b/2),P(x-a/2,y,z+b/2)]
 const floor=(x,y,z,a,b,c)=>poly(plot(x,y,z,a,b),c)
 const baseShadow=(x,z,a,b,y=0)=>oval(...P(x+.1,y,z+.04),U*a,U*b*pitch,'#02364955')
 function faces(base,top,c){
  for(let i=0;i<4;i++){
   let j=(i+1)%4
   if([ -ca,sa,ca,-sa ][i]<.0001)continue
   const side=[base[i],base[j],top[j],top[i]]
   poly(side,c);poly(side,['#273b6b4a','#15245558','#ae552a13','#0d254124'][i])
  }
 }
 function box(x,y,z,a,H,b,c,top=c){
  const low=plot(x,y,z,a,b),high=plot(x,y+H,z,a,b)
  faces(low,high,c);poly(high,top)
 }
 function hip(x,y,z,a,H,b,c,ratio=.2){
  const low=plot(x,y,z,a,b),high=plot(x,y+H,z,a*ratio,b*ratio)
  faces(low,high,c);poly(high,c)
 }
 function tree(x,z,r,palm=false){
  baseShadow(x,z,r*.5,r*.3)
  beam([x,0,z],[x,r*.84,z],'#89603e',r*.105)
  if(palm){
   for(let i=0;i<6;i++){
    const u=i*T/6,dx=cos(u)*r,dz=sin(u)*r
    poly([P(x,r*.86,z),P(x+dx*.29+dz*.17,r*1.09,z+dz*.29-dx*.17),P(x+dx*.67,r*.72,z+dz*.67),P(x+dx*.26-dz*.15,r,z+dz*.26+dx*.15)],i%2?'#80c746':'#2f9352')
   }
  }else{
   hip(x,.18*r,z,r*.71,r*.81,r*.71,D?'#176358':'#208550',.22)
   hip(x,.55*r,z,r*.56,r*.6,r*.56,D?'#299168':'#76be42',.12)
  }
 }
 function khmer(x,z,r,angkor=false){
  box(x,0,z,1.91*r,.17*r,1.05*r,'#b77746',wall)
  if(angkor){
   for(let i of [-2,2,-1,1,0]){
    let b=x+i*.37*r,m=(1.53-Math.abs(i)*.3)*r
    for(let k=0;k<5;k++)hip(b,.17*r+k*m/5,z,(.52-k*.06)*r,m*.21,(.62-k*.06)*r,k%2?'#c1895f':'#f3be7a',.65)
    dot(b,m+.2*r,z,.065*r,gold)
   }
  }else{
   box(x,.17*r,z,1.44*r,.6*r,.87*r,'#ab4535')
   for(let j of [-1,1])for(let i=-3;i<=3;i++)box(x+i*.235*r,.17*r,z+j*.45*r,.071*r,.62*r,.071*r,wall)
   for(let k=0;k<3;k++){
    let a=(1.98-k*.38)*r,b=(1.25-k*.24)*r,y=(.74+k*.21)*r
    box(x,y,z,a,.065*r,b,gold)
    hip(x,y+.05*r,z,a,.29*r,b,k===1?'#ba4436':roof,.57)
    for(let i of [-1,1])for(let j of [-1,1])beam([x+i*a*.41,y,z+j*b*.4],[x+i*a*.52,y+.23*r,z+j*b*.52],gold,.052*r)
   }
   hip(x,1.3*r,z,.4*r,.67*r,.4*r,gold,.04)
  }
 }
 function tower(x,z,r,H,c=glass){
  const n=Math.max(2,Math.round(H/(.4*r)))
  baseShadow(x,z,r*.62,r*.42)
  for(let i=0;i<n;i++){
   const y=i*H/n
   box(x,y,z,1.035*r,.084*r,.89*r,D?'#4876a6':'#d7ede6')
   box(x,y+.084*r,z,r,H/n-.084*r,r*.83,D&&i%2===0?'#ffc75e':c)
  }
  box(x,H,z,r*.65,.18*r,r*.58,wall)
  beam([x,H,z],[x,H+.54*r,z],wall,.04*r);dot(x,H+.54*r,z,.063*r,gold)
 }
 function wind(x,z,r){
  beam([x,0,z],[x,1.55*r,z],'#dfefe3',.091*r)
  for(let i=0;i<3;i++){
   const a=clock*(1.2+eco[3]/250)+i*T/3
   beam([x,r*1.55,z],[x+.63*r*cos(a),r*(1.55+.63*sin(a)),z],'#faffeb',.082*r)
  }
  dot(x,1.55*r,z,.093*r,gold)
 }
 function boat(x,z,r){
  box(x,.05,z,1.32*r,r*.14,.41*r,'#8e4728','#ecad38')
  box(x,.19*r,z,.64*r,.2*r,.34*r,wall,roof)
  box(x,.4*r,z,.83*r,.05*r,.4*r,roof)
  for(let i of [-1,1])beam([x-.6*r,.02,z],[x-1.23*r,.02,z+i*.24*r],'#d6fffabb',.05*r)
 }
 const seed=i=>{let a=sin(i*21.8+3)*5548;return a-Math.floor(a)}
 const queue=[],marks=[]
 const add=(x,z,fn,extra=0)=>queue.push([x*sa+z*ca+extra,fn])
 const flush=()=>{queue.sort((a,b)=>a[0]-b[0]);for(const [,f] of queue)f();queue.length=0}
 const pin=(x,y,z,name,id,hot,side)=>marks.push({pt:P(x,y,z),name,id,hot,side})
 civHits=[]
 g.save();g.lineJoin='round';g.lineCap='round'
 g.fillStyle=grad(D?'#080f31':'#073347',D?'#123052':'#076773');g.fillRect(0,0,w,h)
 halo(w*.46,h*.46,Math.max(w,h)*.54,D?'#286ea555':'#45e3b752')
 for(let i=0;i<95;i++)oval(seed(i)*w,seed(i+801)*h,seed(i+92)*1.35,.82,D?'#fcffc495':'#aaffff4d')
 for(let i=-26;i<=26;i+=1.75){
  beam([i,-1,-34],[i,-1,34],'#72b9cd21',.022)
  beam([-34,-1,i],[34,-1,i],'#72b9cd21',.022)
 }
 const selected=last!=null?civDest[Math.floor(last/3)]:0
 if(map){
  const at=([lon,lat])=>[(lon-104.94)*2.58,(12.47-lat)*2.65]
  const screen=(p,e=0)=>{const [x,z]=at(p);return P(x,e,z)}
  const [countries,lake,streams]=khAtlas,land=countries[2].map(at),shape=Y=>land.map(([x,z])=>P(x,Y,z))
  g.shadowColor='#001329cc';g.shadowBlur=18;g.shadowOffsetY=10
  poly(shape(-.6),'#00324c');g.shadowBlur=0;g.shadowOffsetY=0
  for(let i=15;i>0;i--)poly(shape(-.043*i),i>12?'#08465a':i===12?'#48e0d2':i<4?'#bfa65a':'#8e7047')
  poly(shape(0),grad(D?'#245873':'#76af62',D?'#185060':'#d2cb59'),'#f1dda1',1.3)
  g.save();g.clip()
  for(let i=0;i<410;i++){
   let x=seed(i)*14-7,z=seed(i+614)*12-6
   floor(x,.01,z,.2+seed(i+76)*.38,.17+seed(i+19)*.36,D?'#3e9e9345':['#3e944e73','#e6cc4277','#82c74883','#eaf88460'][i%4])
  }
  for(let i=0;i<165;i++){
   let x=seed(i+485)*14-7,z=seed(i+514)*11-5.5
   if(z< -3||x>3||x< -2.9&&z>0){
    const H=.25+seed(i+97)*.87
    hip(x,0,z,H,H*.72,H,D?'#286161':i%3?'#278856':'#57aa50',.14)
   }else if((i%5)&&V[7]>i%81)tree(x,z,.29+seed(i+922)*.34)
  }
  poly(lake.map(p=>screen(p)),D?'#126293':'#109ac2','#99efe3',.9)
  for(let river of streams)line(river.map(p=>screen(p)),D?'#259bc9':'#078dbf',Math.max(1.6,U*.115))
  g.restore()
  for(let a of countries.slice(0,2))poly(a.map(p=>screen(p)),green)
  const xy=civSites.map(at)
  for(const [i,j] of [[0,3],[0,4],[3,1],[1,2],[0,5],[2,5],[2,3]]){
   const [x,z]=xy[i],[X,Z]=xy[j]
   const depth=clip((eco[0]-95)/60,0,1),path=f=>P(x+(X-x)*f,4*f*(1-f)*(.27+depth*.65),z+(Z-z)*f)
   let vs=Array.from({length:23},(_,n)=>path(n/22))
   line(vs,'#153e5980',3.2);line(vs,eco[0]>108?'#fff587':'#fbeac9',1.5,[4,3])
   for(let k=0;k<1+Math.floor(depth*3);k++)oval(...path((clock*(.13+depth*.1)+i*.4+k*.29)%1),2.7,2.7,'#ffffad')
  }
  for(let i of [2,1,3,4,5,0]){
   const [x,z]=xy[i],count=s.builds.filter(k=>civDest[Math.floor(k/3)]===i).length
   const height=.48+.005*s.local[i]+count*.23+.003*(eco[3]-100)
   const hot=i===selected,pt=P(x,0,z)
   halo(...pt,U*(.92+count*.2),hot?'#ffd638ec':'#35ffeecc')
   oval(...pt,.63*U,.38*U,'#15565299')
   if(hot)line(Array.from({length:37},(_,a)=>P(x+.79*cos(a*T/36),.02,z+.79*sin(a*T/36))),'#fff48c',2.1)
   add(x,z,()=>{
    if(i===0){tower(x-.36,z,.41,height*1.6);tower(x+.03,z,.37,height*2,'#429dc0');tower(x+.42,z+.1,.38,height*1.26,'#5dc7ce')}
    if(i===1){for(let k=0;k<3;k++){box(x-.33+k*.32,0,z,.3,height*.64,.4,wall);hip(x-.33+k*.32,height*.64,z,.36,.24,.48,roof)}}
    if(i===2)khmer(x,z,.71,true)
    if(i===3)khmer(x,z,.54)
    if(i===4){tower(x+.25,z,.41,height*.92);for(let j of [-1,1]){beam([x+j*.36,0,z],[x+j*.36,height,z],gold,.088);beam([x+j*.36,height,z],[x+j*.36-.5,height,z],gold,.06)}}
    if(i===5){box(x,0,z,.68,height*.76,.51,wall);box(x,height*.76,z,.72,.09,.57,roof);wind(x+.4,z,.7)}
    for(let n=0;n<count;n++)tower(x-.48+n*.52,z+.38,.3,.39+height*.32,'#ab6275')
   })
   pin(x,.42,z,places[i][0],i,hot,[-1,-1,1,-1,-1,1][i])
  }
  flush()
 }else{
  drawTown()
 }
 drawPins()
 g.restore()

 function drawPins(){
  const used=[],font=small?11:13,ht=small?25:29
  g.font='750 '+font+'px Kh,Jak,system-ui';g.textAlign='center';g.textBaseline='middle'
  for(const {pt:[X,Y],name,id,hot,side} of marks.sort((a,b)=>b.hot-a.hot)){
   const W=Math.min(g.measureText(name).width+17,w*.46)
   let best=null
   for(const sign of [side,-side])for(const dy of [-.73,.73,-1.5,1.55,-2.4,2.4,0,-3.4,3.4]){
    const x=clip(X+sign*(W*.5+U*.76),W/2+4,w-W/2-4)
    const y=clip(Y+dy*(ht+5),ht*.55+3,h-ht*.55-3)
    let cost=Math.hypot(X-x,Y-y)+Math.abs(dy)*2+(sign===side?0:8)
    for(const a of used)if(Math.abs(a.x-x)<(a.W+W)/2+4&&Math.abs(a.y-y)<ht+5)cost+=1000
    for(const {pt} of marks)if(Math.abs(pt[0]-x)<W/2+6&&Math.abs(pt[1]-y)<ht/2+3)cost+=90
    if(!best||cost<best.cost)best={x,y,cost}
   }
   const {x,y}=best;used.push({x,y,W})
   const c=hot?'#ffdf7e':'#a1fff0'
   line([[X,Y],[x,y]],'#172a32ca',2.7);line([[X,Y],[x,y]],c,1.45)
   oval(X,Y,5,5,'#103042');oval(X,Y,3.4,3.4,c)
   g.beginPath();g.roundRect(x-W/2,y-ht/2,W,ht,8)
   g.fillStyle=hot?'#ffdf80':'#062537f5';g.fill()
   g.strokeStyle=c;g.lineWidth=.96;g.stroke()
   g.fillStyle=hot?'#242c26':'#fcffee';g.fillText(name,x,y+.6,W-11)
   civHits.push({x,y,W,id,X,Y,ht})
  }
 }
 function drawTown(){
  const built=s.builds.filter(k=>civDest[Math.floor(k/3)]===place)
  const A=eco[0],local=s.local[place],tech=eco[3],parks=V[7],first=built[0],second=built[1]
  const arrival=paused||!video.paused?1:clip((performance.now()-civStart)/520,0,1)
  const water=place===4||place===3,bank=water?2.05:2.44
  const base=D?'#327668':place===1?'#9dc643':'#79c26a'
  box(0,-.87,0,13.6,.7,9.6,'#855943','#c99a62')
  box(0,-.72,0,13.62,.08,9.62,'#0bd8cb')
  box(0,-.19,0,13.6,.17,9.6,'#1b897c',sea)
  box(0,-.06,(-4.8+bank)/2,13.6,.06,bank+4.8,base)
  for(let k=0;k<64;k++){
   const x=(seed(k)*13+clock*.14)%13-6.5,z=bank+.1+seed(k+119)*(4.65-bank)
   beam([x,0,z],[x+seed(k+201)*.28,0,z],D?'#479cca':'#9befed',.033)
  }
  for(let i=0;i<(place===4?4:2);i++){
   let x=(i*6.9+clock*(.65+i*.175))%12.2-6.1,z=bank+.57+i%2*1.08
   add(x,z,()=>boat(x,z,i===0?.93:.62))
  }
  for(let i of [-1,1])floor(0,0,i*.56,13.6,.115,wall)
  floor(0,0,0,13.6,1.01,slate);floor(0,.01,-1.85,.84,5.9,slate)
  for(let i=-6;i<=6;i++)floor(i,.012,0,.44,.037,'#ffe592')
  for(let i=-4;i<0;i++)floor(0,.02,i,.04,.41,'#ffe592')
  for(let x of [-3.43,3.43])floor(x,0,-2.38,.39,4.7,slate)
  for(let i=-5;i<=5;i++){
   let x=i*1.17,z=-4.26
   if(i===0)continue
   if((place===0||place===4)&&i%3!==0||A>=116&&i%2===0||N>=7&&i%3===0){
    add(x,z,()=>tower(x,z,.73,Math.min(3.65,.74+seed(i+10)*1.76+(A-95)*.018),i%2?glass:'#459f92'))
   }else add(x,z,()=>tree(x,z,.65+seed(i+14)*.83,i%3===0))
  }
  // A bridge, road traffic and cargo traffic vary with economic activity.
  if(!water){
   for(let i of [-1,1]){box(0,0,3.39+i*.94,.7,.46,.14,wall)}
   box(0,.36,3.37,.9,.12,2.86,slate)
   for(let i of [-1,1]){
    beam([i*.42,.48,2.01],[i*.42,.48,4.7],gold,.04)
    for(let j of [-1,1]){
     beam([i*.39,.46,3.38+j*.52],[i*.39,1.23,3.38+j*.52],wall,.09)
     for(let k=0;k<5;k++)beam([i*.39,1.22,3.38+j*.52],[i*.39,.49,3.38+j*(.14+k*.28)],gold,.022)
    }
   }
  }
  const makeHouse=(x,z,scale,red=roof)=>{
   baseShadow(x,z,.84*scale,.54*scale)
   for(let i of [-1,1])for(let j of [-1,1])box(x+i*.5*scale,.01,z+j*.32*scale,.082*scale,.49*scale,.082*scale,wall)
   box(x,.43*scale,z,1.28*scale,.57*scale,.84*scale,wall)
   for(let i of [-1,1])box(x+i*.36*scale,.59*scale,z,.22*scale,.23*scale,.85*scale,D?daylight:glass)
   hip(x,1*scale,z,1.59*scale,.49*scale,1.11*scale,red,.33)
  }
  function field(x,z){
   const full=V[4]>56||built.includes(7)
   for(let i=-3;i<=3;i++){
    box(x+i*.35,.02,z,.34,.04,1.98,i%2?'#3c9560':full?'#ebc744':'#c9924b')
    for(let j=-2;j<=2;j++)hip(x+i*.35,.08,z+j*.38,.25,full?.38:.16,.26,full?'#e6df48':'#aa8631')
   }
  }
  function cross(x,y,z){
   box(x,y,z,.75,.06,.2,'#f54947');box(x,y,z,.21,.064,.69,'#f54947')
  }
  function crane(x,z){
   for(let j of [-1,1])beam([x+j*.32,0,z],[x+j*.14,1.95,z],gold,.12)
   box(x+.19,1.87,z,1.8,.13,.19,gold)
   box(x-.44,1.56,z,.39,.33,.4,roof)
   let y=1.1+.35*sin(clock)
   beam([x+.83,1.92,z],[x+.83,y,z],'#153541')
   box(x+.83,y-.21,z,.57,.23,.33,'#c85932')
  }
  function project(x,z,id){
   const k=civKinds[id],newest=id===last,focused=id===civDetail
   let H=1.82
   const go=newest&&arrival<1
   if(go){g.save();const [a,b]=P(x,0,z);g.translate(a,b);g.scale(.82+.18*arrival,.63+arrival*.37);g.translate(-a,-b)}
   floor(x,.01,z,2.52,2.31,focused||newest?'#ffc34d':'#55dfad')
   floor(x,.02,z,2.39,2.17,D?'#4a6879':'#cad88a')
   baseShadow(x,z,1.28,.86)
   if(['market','coop'].includes(k)){
    for(let i of [-1,1]){
     box(x+i*.55,.04,z,.9,.6,1.08,wall)
     for(let j=-2;j<=2;j++)hip(x+i*.55+j*.21,.63,z,.217,.49,1.42,j%2?'#f8eac9':k==='market'?roof:'#25a78d',.73)
    }
    H=1.27
   }else if(['silo','tank','store'].includes(k)){
    for(let i of [-1,0,1]){
     const X=x+i*.69,a=k==='tank'?.89:0
     box(X,.07,z,.22,a+.12,.23,wall);box(X,a+.07,z,.61,1.04,.81,k==='tank'?glass:wall)
     hip(X,a+1.11,z,.72,.32,.96,k==='store'?gold:roof)
    }H=k==='tank'?2.47:1.57
   }else if(['park','garden','marsh','canal'].includes(k)){
    floor(x,.04,z,2.29,2.04,green)
    if(k==='canal')field(x,z)
    if(k!=='garden')floor(x,.11,z,k==='marsh'?1.68:.57,2.11,sea)
    for(let i of [-1,1])for(let j of [-1,1])tree(x+i*.83,z+j*.68,k==='park'?1.09:.76,k==='marsh')
    if(k==='garden')for(let j=-2;j<=2;j++)box(x,.05,z+j*.26,1.33,.15,.15,j%2?'#72ba47':gold)
    H=1.16
   }else if(['dish','scope','gauge'].includes(k)){
    const dx=sin(clock*.59)*.42
    box(x,0,z,1.45,.31,1.37,wall)
    beam([x,.28,z],[x,1.43,z],slate,.28)
    if(k==='dish'){
     dot(x+dx,1.57,z,.62,'#d4f4f4')
     dot(x+dx,1.64,z,.47,glass)
     beam([x+dx,1.64,z],[x+dx*2.4,2.34,z],wall,.08);dot(x+dx*2.4,2.34,z,.11,gold)
    }else if(k==='scope'){
     beam([x-.32,1.32,z],[x+.68,2.1+dx,z],glass,.58)
     dot(x+.68,2.1+dx,z,.31,wall);dot(x+.68,2.1+dx,z,.22,'#153c64')
    }else{floor(x,.36,z,1.72,1.57,sea);beam([x,1,z],[x,2.4,z],gold,.09);dot(x,2.4,z,.15,'#6cf7ff')}
    H=2.56
   }else if(['bot','plant','reuse','workshop','truck','pier'].includes(k)){
    box(x,.05,z,1.64,.76,1.48,k==='reuse'?'#57ac81':wall,slate)
    for(let j=-1;j<=1;j++)box(x+j*.46,.27,z,.35,.45,1.5,glass)
    if(k==='bot'||k==='workshop'){
     for(let i of [-1,1]){
      beam([x+i*.61,.86,z],[x+i*.46,1.72,z],gold,.21)
      dot(x+i*.46,1.72,z,.16,slate)
      beam([x+i*.46,1.72,z],[x+i*.18,1.31+.25*cos(clock*2+i),z],roof,.17)
     }
    }else if(k==='pier')crane(x-.3,z)
    else for(let j=-1;j<=1;j++)box(x+j*.45,.83,z,.34,k==='truck'?.34:.89,.74,[glass,gold,roof][j+1])
   }else if(['home','shelter'].includes(k)){
    for(let i of [-1,1])makeHouse(x+i*.55,z,.73,k==='home'?roof:glass)
    H=1.32
   }else{
    const n=['college','office','lab','research'].includes(k)?3:2
    for(let j=0;j<n;j++){
     box(x,.03+j*.5,z,1.78,.46,1.43,j%2?'#83bcb2':wall)
     for(let i=-2;i<=2;i++)box(x+i*.31,.18+j*.5,z,.22,.22,1.46,D?daylight:glass)
    }
    H=n*.5+.49
    if(['court','school','hall','college'].includes(k))hip(x,.03+n*.5,z,2.08,.55,1.64,k==='school'?glass:roof,.47)
    else if(k==='solar')for(let i=-1;i<=1;i++)box(x+i*.52,1.04,z,.47,.13,1.14,'#156acf','#3175dc')
    else if(k==='clinic'||k==='hub')cross(x,n*.5+.04,z)
    else dot(x,n*.5+.08,z,.41,k==='research'?'#a587ff':gold)
   }
   if(go)g.restore()
   pin(x,H,z,projects[id][0],id,newest||focused,x<0?-1:1)
  }
  const landmark=()=>{
   if(place===0){tower(-1.79,-2.5,.93,2.8+.025*(A-100));tower(-.94,-2.68,.68,1.91,'#5f98ab')}
   if(place===1)field(-1.72,-2.47)
   if(place===2)khmer(-1.76,-2.5,1.3,true)
   if(place===3){makeHouse(-2.26,-2.75,.83);makeHouse(-1.18,-2.04,.87)}
   if(place===4)crane(-2,-2.39)
   if(place===5){box(-1.77,0,-2.45,2.02,1.1,1.4,wall);cross(-1.77,1.13,-2.45)}
  }
  add(-1.76,-2.4,landmark)
  add(1.76,-2.45,()=>{if(place===3||place===1)field(1.79,-2.5);else khmer(1.81,-2.48,1.1)})
  for(let i of [-1,1]){
   const x=i*4.84,z=-2.35,k=i<0?first:second
   add(x,z,()=>{
    if(k!==undefined)project(x,z,k)
    else if(place===1||place===5&&i>0)field(x,z)
    else if(place===4){for(let j=-2;j<=2;j++)box(x+j*.43,0,z,.39,.34+j%2*.1,1.79,j%2?gold:roof)}
    else{makeHouse(x-.51,z,.72);makeHouse(x+.55,z+.25,.69,glass);tree(x+.03,z-.62,1.21,true)}
   })
  }
  for(let i of [-1,1])for(let j=1;j<=5;j++){
   const x=i*(j*1.14),z=1.46
   add(x,z,()=>{
    if(j===5&&tech>112)wind(x,z,.75)
    else if(j===3||j===4&&parks>52)tree(x,z,j===3?1.17:.87,true)
    else if(j===4||j===2&&local>58)makeHouse(x,z,.64,eco[2]>105?glass:roof)
    else if(j===1){box(x,.05,z,.8,.16,.24,wall);dot(x,.39,z,.14,gold)}
    else tree(x,z,.84)
   })
  }
  for(let i=0;i<clip(Math.round((A-70)/9),2,9);i++){
   const side=i%2?1:-1,x=side*((i*2.67+clock*(.75+eco[0]*.006))%12.3-6.15),z=side*.25
   add(x,z,()=>{
    box(x,.03,z,.81,.21,.37,[roof,gold,'#8e89d5','#20bda9'][i%4])
    box(x-side*.07,.24,z,.42,.16,.35,glass,wall)
    dot(x+side*.35,.18,z,.063,daylight)
    for(let j of [-1,1])dot(x+j*.24,.095,z+ca*.2,.096,'#112434')
   })
  }
  // Residents walk the two sides of the street. A fixed resident marker
  // also stays accessible when the work index falls.
  add(1.36,.79,()=>{
   box(1.36,.34,.79,.21,.29,.19,'#fee058')
   for(let i of [-1,1])beam([1.36,.34,.79],[1.36+.07*i,0,.79],'#263d5f',.087)
   dot(1.36,.72,.79,.124,'#d5945e')
   dot(1.36,.79,.79,.117,'#273347')
  })
  for(let i=0;i<Math.round(eco[1]/8);i++){
   const x=((i*1.08+clock*.34*(i%2?1:-1))%12.6+12.6)%12.6-6.3,z=i%2?.8:-.8
   add(x,z,()=>{
    const r=.49+.1*(i%2),color=['#ffab46','#f0e5c6','#18cfe7','#e44d70'][i%4]
    baseShadow(x,z,.12,.106)
    for(let j of [-1,1]){
     beam([x,0.42*r,z],[x+.13*j*sin(i+clock*6),.04,z+j*.058],slate,.079)
     beam([x,.68*r,z],[x-.11*j*sin(i+clock*6),.39*r,z+j*.12],color,.067)
    }
    box(x,.35*r,z,.18,.39*r,.16,color);dot(x,.88*r,z,.106,'#ecab73')
    dot(x,1*r,z,.094,'#3d2e2c')
   })
  }
  flush()
  pin(1.36,.55,.79,places[place][1].split(' · ')[0],-2,civDetail===-2,1)
  if(tech>=108)for(let i=0;i<Math.min(4,Math.floor((tech-100)/8));i++){
   const x=4.4*sin(clock*.4+i*2),z=cos(clock*.57+i)*1.4,y=2.67+.32*sin(clock*1.1+i)
   baseShadow(x,z,.35,.15);box(x,y,z,.4,.18,.38,wall)
   for(let j of [-1,1]){beam([x,y+.11,z],[x+j*.38,y+.29,z],slate,.062);oval(...P(x+j*.38,y+.3,z),.21*U,.045*U,daylight)}
  }
  if(D)for(let i=-5;i<=5;i++)halo(...P(i,.18,.48),U*.37,'#ffca585c')
 }
}

