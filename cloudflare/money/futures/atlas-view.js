let atlasUnits=28,atlasRain=false,atlasWide=false,atlasReq=0
const atlasPointers=new Map()
function cityScene(g,w,h,s,pin){
 const place=civPlace,night=civNight,plan=sub===4?getPlan(place):0
 const key=[place,night,showConcepts,sub===4,s.builds.join('.'),s.local.join('.'),plan,atlasRain].join('/')
 if(!atlasCache||key!==atlasCache.key)atlasCache={key,world:atlasCity(place,s,night,plan,atlasRain)}
 const cache=atlasCache,world=cache.world
 const moving=performance.now()<atlasDragTime
 const scale=moving?Math.min(.68,640/w,536/h):Math.min(w<510?2:1.55,1536/w,1120/h)
 const W=Math.floor(w*scale),H=Math.floor(h*scale),u=atlasUnits=zoom*Math.max(Math.min(w/30,h/13),h/25)
 const angle=yaw,tilt=civTilt,ca=cos(angle),sa=sin(angle),lift=Math.sqrt(1-tilt*tilt)
 const proj=(x,y,z)=>[w*.5+u*((x-atlasX)*ca-(z-atlasZ)*sa),h*.51+u*(((x-atlasX)*sa+(z-atlasZ)*ca)*tilt-y*lift)]
 const slice=[W,H,u,atlasX,atlasZ,yaw,civTilt].join('/')
 if(cache.slice!==slice){
  cache.img=atlasImage(world,W,H,u*scale,[atlasX,atlasZ],angle,tilt,night)
  cache.slice=slice
 }
 const dyn=atlasMesh(night),{prism:B,beam:L,cone:C}=dyn
 const tm=clock
 for(let [x,y,z,r] of world.turbines){
  for(let k=0;k<3;k++){
   const a=tm*1.67+T*k/3+x
   L([x,y,z],[x+1.11*r*cos(a),y+1.11*r*sin(a),z],.078,0xf9f6df)
  }
  C(x,y-.12,z,.143,.24,.143,0xff9940,7)
 }
 const tints=[0xe76c37,0xfcd665,0x2cafa9,0xffffff,0xac5063,0x78c0f5]
 const glow=[]
 const cars=Math.round(s.econ[0]*.235)
 for(let i=0;i<cars;i++){
  const lane=i%8,side=i%2?1:-1,z=[3,-2,-8,-14][(lane>>1)]+side*.2
  const perLane=Math.ceil((cars-lane)/8),spacing=33/perLane
  const x=side*((16.5+Math.floor(i/8)*spacing+lane*3.81+tm*(1.6+i%4*.26))%33-16.5)
  if(showConcepts&&(lane===0||i%3===0||s.econ[3]>=125&&i%3===1)){
   machine(dyn,0,x,.557,z,.372,tm,false,false,side)
   if(night)glow.push([x+.53*side,.69,z])
   continue
  }
  let size=i%4===0?1.23:.8
  B(x,.61,z,size,.18,.349,tints[i%6])
  B(x-.063*side,.79,z,size*.69,.15,.307,0x245378,tints[i%6])
  for(let j of [-1,1])B(x+j*size*.33,.56,z,.114,.118,.373,0x1a2934)
  B(x+.5*side*size,.65,z,.028,.066,.288,0xfffabc,0xfffabc,1,1,1)
  if(night)glow.push([x+.53*side*size,.69,z])
 }
 function pedestrian(x,z,i){
  const direction=sin(clock*6+i)*.07
  for(let k of [-1,1]){
   L([x,.74,z],[x+direction*k,.52,z+.024*k],.033,0x253549)
   L([x,.886,z+k*.061],[x-direction*k,.74,z+k*.082],.035,0xbf8657)
  }
  B(x,.717,z,.114,.2,.124,tints[i%6]);C(x,.911,z,.071,.123,.075,0xca834c)
  C(x,1.01,z,i%3?.078:.134,.082,.046,i%3?0x392c35:0xfbc561)
 }
 for(let i=0;i<Math.round(s.econ[1]*.33);i++){
  let x=(i*7.45+clock*(i%2?1:-1)*.47+3200)%32-16
  pedestrian(x,(i%3?3:-2)+(i%2?.47:-.48),i)
 }
 pedestrian(2.81,2.28,4)
 for(let i=0;i<(place===4?8:4);i++){
  const x=(i*9.12+clock*(.69+i%3*.41))%37-18.5
  let z=place===4?9+(i%4)*1.78:place===3?8.3+i%2*1.27:place===5?6.5+i%2*.79+.33*sin(x*.34):place===0?6.23+i%3*1.48:5.69+i%2*.96
  if(showConcepts&&i%2===0){
   if(place===0)z=6.18+i*.694
   machine(dyn,4,x,.073+.027*sin(tm*2+i),z,.59,tm,i===0)
  }else if(place===4&&(i%2)){
   B(x,.06,z,3.7,.3,.86,0x374559,0xc7c9b1)
   B(x-1.29,.39,z,.59,.73,.68,0xfcf7df)
   for(let j=0;j<4;j++)B(x-.55+j*.609,.37,z,.56,.48,.74,tints[(i+j)%6])
  }else{
   B(x,.055,z,1.66,.13,.414,0xa44031,0xffb341)
   B(x-.13,.19,z,.93,.22,.36,0x316079)
   B(x-.13,.41,z,1.006,.068,.447,tints[i%6])
  }
  for(let j of [-1,1])L([x-.72,.02,z+.13*j],[x-1.66,.02,z+.31*j],.035,0xb4f4db)
 }
 if(showConcepts)movingCity(dyn,place,s,tm)
 else if(s.econ[3]>=108)for(let i=0;i<Math.min(6,(s.econ[3]-107)/9);i++){
  const x=10*sin(tm*.26+i*3),z=cos(tm*.4+i)*4,y=3.86+sin(i+tm*.84)*.44
  B(x,y,z,.36,.2,.37,0x1d7883,0xeeeedd)
  for(let j of [-1,1])for(let k of [-1,1]){
   L([x,y,z],[x+.31*j,y+.17,z+.29*k],.034,0x263447)
   C(x+.31*j,y+.17,z+.29*k,.18,.039,.18,0xffcd57,6)
  }
 }
 cache.img.render(dyn.data())
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality=moving?'low':'medium';g.drawImage(cache.img.tmp,0,0,w,h)
 const waves=cache.img.waves
 g.fillStyle=night?'#9de5ff5f':'#e5ffef96'
 for(let j=0;j<waves.length;j+=2){
  const a=sin(j*5+tm*2.32)
  if(a>.04)g.fillRect(waves[j]/scale,waves[j+1]/scale,a*u*.19,.64)
 }
 if(night)for(const [x,y,z] of [...world.lamps,...glow]){
  const [a,b]=proj(x,y,z),r=u*.44
  const v=g.createRadialGradient(a,b,0,a,b,r);v.addColorStop(0,'#ffd75a9a');v.addColorStop(1,'#ffb80000')
  g.fillStyle=v;g.fillRect(a-r,b-r,2*r,2*r)
 }
 if(atlasRain){
  g.fillStyle='#18447825';g.fillRect(0,0,w,h)
  g.strokeStyle='#cdefff70';g.lineWidth=1;g.beginPath()
  for(let i=0;i<w*h/2450;i++){
   let x=(i*79+tm*42)%w,y=(i*193+tm*348)%h
   g.moveTo(x,y);g.lineTo(x+3.5,y+13)
  }g.stroke()
 }
 // Gentle vignette and haze at the edge of the viewport.
 const v=g.createRadialGradient(w/2,h*.53,Math.min(w,h)*.24,w/2,h*.53,Math.hypot(w,h)*.56)
 v.addColorStop(0,'#02273400');v.addColorStop(1,'#03234155')
 g.fillStyle=v;g.fillRect(0,0,w,h)
 const anchors=sub===4?districtSites.map(([x,z],i)=>[x,1.46,z,((plan>>i)&1?'✓ ':'')+survey[place][3+i],-10-i,!!(plan&1<<i),i===1?1:-1]):world.marks
 for(const [x,y,z,name,id,hot,side] of anchors){
  const point=proj(x,y,z)
  if(point[0]>7&&point[0]<w-7&&point[1]>6&&point[1]<h-6)pin(point,name,id,hot||civDetail===id,side)
 }
 drawOverview(g,w,h,u,ca,sa,tilt,cache)
}
function atlasPan(dx,dz){
 atlasX=clip(atlasX-(cos(yaw)*dx+sin(yaw)*dz/civTilt)/atlasUnits,-26,26)
 atlasZ=clip(atlasZ-(-sin(yaw)*dx+cos(yaw)*dz/civTilt)/atlasUnits,-17,16)
}
let atlasStill
function atlasDrawSoon(){
 atlasDragTime=performance.now()+140
 if(!atlasReq)atlasReq=requestAnimationFrame(()=>{if(tab===5)paint();atlasReq=0})
 clearTimeout(atlasStill);atlasStill=setTimeout(()=>{atlasDragTime=-1;wake()},165)
}
function atlasExpand(on){
 atlasWide=on
 root.classList.toggle('atlasWide',on)
 document.body.classList.toggle('sccCityOpen',on)
 if(on){$('.fxStage').scrollTop=0;cv.focus({preventScroll:true})}
 else if(tab===5)$('.fxStage').scrollIntoView({block:'start',behavior:'instant'})
}
function atlasControls(){
 const pointers=atlasPointers
 let touched=false,lastPair=0
 const distance=()=>{let [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 cv.addEventListener('pointerdown',e=>{
  if(tab!==5||civPlace<0)return
  if(!pointers.size)touched=false
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(pointers.size===2){lastPair=distance();touched=true}
 })
 cv.addEventListener('pointermove',e=>{
  if(tab!==5||civPlace<0||!pointers.has(e.pointerId))return
  const v=pointers.get(e.pointerId),dx=e.clientX-v.x,dy=e.clientY-v.y
  v.x=e.clientX;v.y=e.clientY
  if(pointers.size===2){
   const d=distance();if(lastPair>8)zoom=clip(zoom*d/lastPair,.64,3.4);lastPair=d
  }else if(atlasMove||e.shiftKey)atlasPan(dx,dy)
  else{yaw+=dx*.007;if(atlasWide||e.pointerType==='mouse')civTilt=clip(civTilt-dy*.002,.38,.92)}
  if((dx||dy)&&drag)atlasDrawSoon()
 })
 cv.addEventListener('pointerup',e=>{pointers.delete(e.pointerId);if(touched)drag=null},true)
 cv.addEventListener('pointercancel',()=>pointers.clear())
 cv.addEventListener('lostpointercapture',e=>pointers.delete(e.pointerId))
 cv.addEventListener('wheel',e=>{
  if(tab!==5||civPlace<0||(!atlasWide&&document.activeElement!==cv)||e.ctrlKey)return
  if(!atlasWide&&!e.shiftKey)return
  e.preventDefault();zoom=clip(zoom*Math.exp(-e.deltaY*.0014),.64,3.4);atlasDrawSoon()
 },{passive:false})
 cv.addEventListener('keydown',e=>{
  if(tab!==5||civPlace<0)return
  const direction={w:[0,70],a:[70,0],s:[0,-70],d:[-70,0]}[e.key.toLowerCase()]
  if(direction){e.preventDefault();atlasPan(...direction);wake()}
 })
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&atlasWide&&!document.body.classList.contains('ftActive')){atlasExpand(false);show()}})
}


// North-up overview. It uses the city mesh itself, including built projects.
// The outline is the main camera's footprint at street level.
let atlasInset=null
function drawOverview(g,w,h,u,co,si,tilt,cache){
 atlasInset=null
 if((w<560&&zoom<1.12&&Math.hypot(atlasX,atlasZ)<3)||h<295)return
 const W=Math.min(w<560?106:185,Math.round(w*.26)),H=Math.round(.68*W),X=w-W-12,Y=h-H-12,f=W/64
 if(!cache.overview){
  cache.overview=atlasImage(cache.world,384,261,6,[0,0],0,1,civNight).tmp
 }
 atlasInset={X,Y,W,H,f}
 g.save()
 g.lineWidth=2;g.strokeStyle='#ecffeb'
 g.beginPath();g.roundRect(X,Y,W,H,9);g.stroke();g.clip()
 g.drawImage(cache.overview,X,Y,W,H)
 g.translate(X+W/2,Y+H/2)
 g.beginPath()
 for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
  const x=i*w*.5/u,z=((j*.5-.01)*h/u+.5*Math.sqrt(1-tilt*tilt))/tilt
  g.lineTo((atlasX+co*x+si*z)*f,(atlasZ-si*x+co*z)*f)
 }
 g.closePath();g.strokeStyle='#fff6c0';g.lineWidth=1.7;g.stroke()
 g.rect(-W/2,-H/2,W,H);g.fillStyle='#00172c77';g.fill('evenodd')
 g.fillStyle='#ffda6d';g.beginPath();g.arc(atlasX*f,atlasZ*f,2.7,0,T);g.fill()
 g.restore()
}
function jumpOverview(x,y){
 if(!atlasInset||civPlace<0)return false
 const {X,Y,W,H,f}=atlasInset
 if(x<X||y<Y||x>X+W||y>Y+H)return false
 atlasX=clip((x-X-W/2)/f,-26,26)
 atlasZ=clip((y-Y-H/2)/f,-17,16)
 if(zoom<1)zoom=1
 wake();return true
}
