// Orthographic 3D dioramas with independent yaw, pitch and scale. Render
// opaque faces back to front, then anchor tappable labels in screen space.
let civHits=[],civTilt=.75,civNight=false,civStart=0,civPlace=-1,civDetail=-1
function civCamera(i){
 civPlace=i;civDetail=-1
 atlasStop=0;atlasX=0;atlasZ=0;atlasMove=false;atlasPointers.clear()
 yaw=i<0?0:.23;zoom=1;civTilt=i<0?.76:.59
}
function paintCambodia(g,w,h,s){
 const place=civPlace,map=place<0,D=civNight,small=w<460,ca=cos(yaw),sa=sin(yaw),pitch=civTilt,lift=Math.sqrt(1-pitch*pitch)
 const range=map?15.8:16.8,U=zoom*Math.min(w/range,h/(map?11.65:11.8))
 const y0=h*.5,cx=w/2,last=s.builds.at(-1),eco=s.econ
 const roof=D?'#cd5251':'#e76438',gold='#ffca52',glass=D?'#224689':'#299fc4',wall=D?'#537aa0':'#ffe1a1'
 const green=D?'#287063':'#5db954'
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
 const seed=i=>{let a=sin(i*21.8+3)*5548;return a-Math.floor(a)}
 const queue=[],marks=[]
 const add=(x,z,fn,extra=0)=>queue.push([x*sa+z*ca+extra,fn])
 const flush=()=>{queue.sort((a,b)=>a[0]-b[0]);for(const [,f] of queue)f();queue.length=0}
 const pin=(x,y,z,name,id,hot,side)=>marks.push({pt:P(x,y,z),name,id,hot,side})
 civHits=[]
 g.save();g.lineJoin='round';g.lineCap='round'
 if(map){
 g.fillStyle=grad(D?'#080f31':'#073347',D?'#123052':'#076773');g.fillRect(0,0,w,h)
 halo(w*.46,h*.46,Math.max(w,h)*.54,D?'#286ea555':'#45e3b752')
 for(let i=0;i<95;i++)oval(seed(i)*w,seed(i+801)*h,seed(i+92)*1.35,.82,D?'#fcffc495':'#aaffff4d')
 for(let i=-26;i<=26;i+=1.75){
  beam([i,-1,-34],[i,-1,34],'#72b9cd21',.022)
  beam([-34,-1,i],[34,-1,i],'#72b9cd21',.022)
 }
 const selected=last!=null?civDest[Math.floor(last/3)]:0
  const at=([lon,lat])=>[(lon-104.94)*2.58,(12.47-lat)*2.65]
  const screen=(p,e=0)=>{const [x,z]=at(p);return P(x,e,z)}
  const [countries,lake,streams]=khAtlas,land=countries[2].map(at),shape=Y=>land.map(([x,z])=>P(x,Y,z))
  g.shadowColor='#001329cc';g.shadowBlur=18;g.shadowOffsetY=10
  poly(shape(-.6),'#00324c');g.shadowBlur=0;g.shadowOffsetY=0
  for(let i=15;i>0;i--)poly(shape(-.043*i),i>12?'#08465a':i===12?'#48e0d2':i<4?'#bfa65a':'#8e7047')
  poly(shape(0),grad(D?'#245873':'#76af62',D?'#185060':'#d2cb59'),'#f1dda1',1.3)
  g.save();g.clip()
  nationalRelief(g,w,h,U)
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
  cityScene(g,w,h,s,(pt,name,id,hot,side)=>marks.push({pt,name,id,hot,side}))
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
    const x=clip(X+sign*(W*.5+(map?U:atlasUnits)*.76),W/2+4,w-W/2-4)
    const y=clip(Y+dy*(ht+5),ht*.55+3,h-ht*.55-3)
    let cost=Math.hypot(X-x,Y-y)+Math.abs(dy)*2+(sign===side?0:8)
    for(const a of used)if(Math.abs(a.x-x)<(a.W+W)/2+4&&Math.abs(a.y-y)<ht+5)cost+=1000
    for(const {pt} of marks)if(Math.abs(pt[0]-x)<W/2+6&&Math.abs(pt[1]-y)<ht/2+3)cost+=90
    if(!map&&atlasInset&&x+W/2+3>atlasInset.X&&y+ht/2+3>atlasInset.Y)cost+=1100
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
}
