// Orthographic meshes. Project and shade in school units, cache the static pass.
function riverArt(canvas,scene){
 const ctx=canvas.getContext('2d'),cache=document.createElement('canvas')
 let angle=-.32,tilt=.64,state,shown=false,dirty=true,anim=0,last=0,drag,dead=false,moving=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData
 const TAU=2*Math.PI,{sin,cos}=Math
 let glints=[],paths=[],W,H
 function paint(){
  const g=cache.getContext('2d'),ca=cos(angle),sa=sin(angle),st=sin(tilt),ct=cos(tilt)
  const scale=Math.min(W/(scene?15.1:14.6),H/((scene?10.25:10.8)+Math.abs(sa)*2.3+(tilt-.64)*2))
  let seed=725
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  const P=([x,y,z])=>[W*.5+scale*(ca*x+sa*z),H*(scene?.57:.605)+scale*(st*(ca*z-sa*x)-ct*y)]
  const surface=(pts,c,stroke,w=1)=>{
   g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))
   if(c){g.closePath();g.fillStyle=c;g.fill()}
   if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
  }
  const face=(a,c,b,w=.014)=>surface(a.map(P),c,b,b?scale*w:0)
  const line=(a,c,w)=>face(a,null,c,w)
  const oval=(x,y,z,r,d,c)=>{let a=P([x,y,z]);g.beginPath();g.ellipse(...a,r*scale,d*scale*st,0,0,TAU);g.fillStyle=c;g.fill()}
  const orb=(x,y,z,r,c,h)=>{let [a,b]=P([x,y,z]),s=r*scale;g.beginPath();g.arc(a,b,s,0,TAU);let u=g.createRadialGradient(a-s*.36,b-s*.42,0,a,b,s);u.addColorStop(0,h||c);u.addColorStop(1,c);g.fillStyle=u;g.fill()}
  const box=(x,y,z,w,h,d,top,front,side)=>{
   let a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,t=y+h,e=sa<0?b:a
   face([[e,y,l],[e,y,r],[e,t,r],[e,t,l]],side||front||top)
   face([[a,y,r],[b,y,r],[b,t,r],[a,t,r]],front||top)
   face([[a,t,l],[b,t,l],[b,t,r],[a,t,r]],top)
  }
  const gold='#ffd371',cream='#fff3cc',aqua='#68fff2',ink='#122541',blue='#215285',wood='#864330',leaf='#1b8960'
  g.lineJoin=g.lineCap='round'
  const bg=g.createLinearGradient(0,0,W*.08,H)
  ;['#ffe294','#ffa374','#796396','#295888','#147580','#0b444f','#082c41'].forEach((c,i)=>bg.addColorStop([0,.08,.21,.34,.56,.81,1][i],c))
  g.fillStyle=bg;g.fillRect(0,0,W,H)
  const sun=g.createRadialGradient(.73*W,0,0,.73*W,0,.35*W)
  sun.addColorStop(0,'#fffbd8');sun.addColorStop(.32,'#ffc76a66');sun.addColorStop(1,'#ffd88700')
  g.fillStyle=sun;g.fillRect(0,0,W,H)
  glints=[];paths=[]
  for(let i=0;i<580;i++){
   let x=rand()*W,y=rand()*H,len=(.03+rand()**3*.53)*scale
   const bright=Math.abs(x/W-.73)<(.02+.19*rand())&&y/H<.46
   surface([[x,y],[x+len,y]],null,bright?'#fff6b998':rand()<.5?'#a8ffef2b':'#041d3620',scale*(.009+.034*rand()))
   if((x<W*.13||x>W*.88||y>H*.915)&&i%4===0)glints.push([x,y,len])
  }
  const objects=[]
  const put=(x,z,fn,b=0)=>objects.push([ca*z-sa*x+b,fn])
  function deck(x,z,w,d,y){
   for(let k of [-1,1])for(let m of [-1,1])box(x+k*(w/2-.16),0,z+m*(d/2-.16),.18,y,.18,wood,'#533b34','#332739')
   box(x,y-.26,z,w,.25,d,'#f2bb76','#9d5631','#6c3931')
   box(x,y-.21,z,w+.03,.045,d+.03,gold,'#ffc163','#c88a41')
   const n=Math.round(d*4)
   for(let j=0;j<n;j++)box(x,y-.02,z-d/2+(j+.5)*d/n,w,.03,d/n-.009,['#ffe1a0','#ffd191','#ffdb9a'][j%3],'#995935')
  }
  function tree(x,z,y,h){
   oval(x+.14,y,z,.51,.52,'#19384540')
   line([[x,y,z],[x-.12,y+h*.58,z],[x+.11,y+h,z]],wood,.145)
   line([[x-.04,y,z],[x-.17,y+h*.58,z],[x+.06,y+h,z]],'#efab67',.046)
   for(let i=0;i<11;i++){
    const a=i*2.4,u=cos(a),v=sin(a),r=.78+i%4*.11
    const p=(n,b,k=0)=>[x+.1+n*r*u-k*v,y+h+b,z+n*r*v+k*u]
    face([p(0,0),p(.43,.32,-.19),p(.76,.25,-.14),p(1,-.17),p(.58,.14,.19)],['#006453','#239b59','#40ac5a'][i%3])
    face([p(0,0),p(.47,.34,-.15),p(.76,.25,-.14),p(1,-.17),p(.57,.28)],['#9bd948','#65cb5c','#dbdf5c'][i%3])
   }
   for(let k=-1;k<=1;k++)orb(x+.15*k,y+h-.11,z+.06,.105,'#ad5426',gold)
  }
  function roof(x,y,z,w,d,h){
   const pt=(a,b,s)=>[x+a*w/2,y+b*h,z+s*d/2]
   for(let a of [-1,1])if(a*sa<=0)face([pt(a,0,-1),pt(a,0,1),pt(a,1,0)],'#a6352a',gold,.06)
   face([pt(-1,1,0),pt(1,1,0),pt(1,0,1),pt(-1,0,1)],'#dd4d25','#ffcf62',.055)
   for(let i=1;i<19;i++)line([pt(i/9.5-1,1,0),pt(i/9.5-1,0,1)],i%2?'#ff9354':'#aa3924',.022)
   for(let i of [0,.32,.66])line([pt(-1,i,1-i),pt(1,i,1-i)],'#ffab4e',.025)
   for(let a of [-1,1]){
    line([pt(a*1.06,.36,1.09),pt(a,0,1),pt(a,1,0),pt(a*1.04,1.33,0)],gold,.074)
    orb(...pt(a*1.04,1.34,0),.06,'#fca440',cream)
   }
   line([pt(-1,1,0),pt(1,1,0)],gold,.075)
  }
  function school(x,z,y,w,h,lit){
   box(x,y,z,w,h,1.35,cream,'#ffdf9f','#eb9d5b')
   box(x,y+.06,z,w+.1,.14,1.5,cream,'#ab4726')
   for(let i=-1;i<=1;i++){
    let cx=x+i*w*.312
    box(cx,y+.24,z+.69,w*.22,h-.41,.06,gold,lit?'#095876':'#553740')
    for(let k of [-1,0,1])box(cx+k*w*.062,y+.32,z+.725,w*.05,h-.62,.025,ink,lit?'#61e4e4':'#f69449')
   }
   for(let i of [-.47,-.157,.157,.47]){box(x+i*w,y,z+.83,.11,h,.11,cream,cream,'#ed9561');box(x+i*w,y+.1,z+.83,.18,.2,.18,gold,'#c16b38')}
   roof(x,y+h,z,w+.58,2.16,.96)
   if(w>3){
    roof(x,y+h+.48,z,w*.91,1.52,.91)
    let f=z+1.13
    for(let [k,c] of [[1,gold],[.84,'#b1371e'],[.63,gold],[.47,'#82292e']])face([[x-k,y+h+.04,f],[x,y+h+.04+1.54*k,f],[x+k,y+h+.04,f]],c)
    orb(x,y+h+.35,f,.12,'#f79e23',cream)
    line([[x,y+h+1.56,f],[x,y+h+2.08,f]],gold,.057)
   }
  }
  for(let k=0;k<23;k++){
   let x=(k%2?-1:1)*(5.5+rand()*3.2),z=rand()*12-6
   for(let n=0;n<4;n++){
    const a=x+rand()*.76,b=z+rand()*.6
    oval(a,0,b,.18,.18,'#064555');oval(a,.04,b,.17,.17,n%2?'#65ba74':'#218d73')
    if(n===1)for(let i=-1;i<2;i++)orb(a+.062*i,.1+.08*(1-Math.abs(i)),b,.065,'#df5483','#fff4ee')
   }
  }
  function garden(x,z,h){
   oval(x,0,z,1.23,1.21,'#08264370')
   put(x,z,()=>{
    oval(x,.13,z,1,1,'#be8557');oval(x,.24,z,.99,.99,'#78b737')
    tree(x,z,.27,h)
    for(let i=0;i<7;i++)orb(x+cos(i*2.2)*.62,.36,z+.45+sin(i*2)*.22,.22,leaf,i%2?'#bbdf37':'#60ca57')
   })
  }
  if(!scene){
   oval(0,0,0,5.86,4.5,'#082c4e77')
   deck(0,0,9.25,7.1,.52)
   deck(0,3.98,2.45,.94,.49)
   for(let k of [-1,1]){
    garden(k*5.2,-2.74,2.94)
    for(let i=0;i<11;i++)orb(k*4.37,.68,-2.85+i*.54,.25,'#478e36','#d6e750')
   }
   put(0,-2.58,()=>school(0,-2.58,.54,4.7,1.35,true))
   for(let k of [-1,1])put(k*3.36,-2.52,()=>{
    tree(k*3.56,-2.62,.52,2.45)
    box(k*3.32,.54,-2.05,1.12,.66,.62,ink,blue,'#142745')
    for(let i=0;i<4;i++)box(k*3.32,.66+.13*i,-1.725,.86,.044,.024,aqua,aqua)
   })
   for(let j=0;j<12;j++){
    const x=(j%4-1.5)*1.89,z=-1.19+Math.floor(j/4)*1.54,lit=j<state.served,device=j<state.devices
    oval(x+.13,.56,z+.24,.85,.78,'#692a293c')
    put(x,z,()=>{
     box(x,.55,z,.73,.44,.48,wood,blue)
     box(x,.86,z,.55,.61,.37,cream,lit?'#feffff':'#da7440','#c6c4cc')
     orb(x,1.65,z+.06,.33,'#b65d34','#ffcb82')
     orb(x,1.93,z-.09,.325,'#15132d','#4c3640')
     if(j%3===1)orb(x-.2,2.11,z-.07,.16,ink,'#3d293d')
     line([[x-.062,1.52,z+.389],[x,1.49,z+.389],[x+.062,1.52,z+.389]],wood,.023)
     for(let k of [-1,1]){
      orb(x+k*.124,1.62,z+.365,.035,ink)
      line([[x+k*.24,1.32,z],[x+k*.39,1.14,z+.35],[x+k*.25,1.11,z+.58]],lit?cream:'#db7b41',.146)
      box(x+k*.56,.54,z+.6,.09,.51,.28,wood,wood)
     }
     box(x,.98,z+.58,1.46,.12,.69,'#ffe4ad',wood,'#794136')
     if(device){
      box(x,1.1,z+.64,.84,.48,.08,ink,ink,blue)
      box(x,1.15,z+.69,.72,.37,.02,ink,lit?aqua:'#f4a932')
      if(lit){g.shadowColor=aqua;g.shadowBlur=scale*.15}
      if(lit)face([[x-.085,1.21,z+.715],[x+.12,1.33,z+.715],[x-.085,1.45,z+.715]],'#096b6e')
      else for(let a of [-1,1])box(x+.065*a,1.24,z+.71,.052,.2,.02,ink)
     g.shadowBlur=0
     }else box(x,1.105,z+.6,.54,.04,.34,cream,wood)
    })
   }
  }else{
   const origin=[0,2.85,-2.52]
   garden(-4.28,-2.44,2.24);garden(4.35,-2.6,2.5)
   put(0,-2.4,()=>{
    deck(0,-2.4,3.8,2.4,.6)
    for(let i=0;i<4;i++){
     const h=.62+i*.51
     box(0,h,-2.4,2.1,.47,1.44,'#b1e4ec','#25466a',ink)
     for(let k=0;k<5;k++)box(-.73+k*.18,h+.16,-1.663,.1,.15,.03,aqua,aqua)
     orb(.72,h+.23,-1.64,.075,'#ff7d38',gold)
    }
    box(0,2.66,-2.4,2.3,.14,1.6,'#7ffff2','#10bfc7')
    line([[0,2.78,-2.4],[0,3.73,-2.4]],ink,.09)
    orb(0,3.7,-2.4,.16,'#ffc72d',cream)
    for(let r of [.44,.76,1.08]){
     let [a,b]=P([0,3.77,-2.4]);g.beginPath();g.arc(a,b,r*scale,-2.36,-.78);g.strokeStyle=aqua;g.lineWidth=.066*scale;g.stroke()
    }
   })
   for(let i=-1;i<=1;i++){
    let x=i*4.38,z=i?1.14:3.34,on=state.served>=(i+2)*4
    oval(x+.28,0,z+.16,2.2,1.83,'#07234666')
    const path=[[0,.24,-1.67],[x,.24,-.63],[x,.24,z]]
    if(!state.offline){line(path,'#083359',.21);line(path,on?aqua:'#dd9956',.092)}
    if(on&&!state.offline)paths.push(path.slice(0,2).map(P))
    put(x,z,()=>{
     deck(x,z,3.44,2.69,.54)
     school(x,z-.28,.57,2.23,1.26,on)
     for(let j=0;j<4;j++)orb(x+(j-1.5)*.5,.72,z+1.05,.17,on?'#00b9a6':'#de5535',on?'#edfff0':gold)
    })
   }
  }
  objects.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]())
  const [bx,by]=P([angle>0?-3.7:3.7,0,4.18])
  g.save();g.translate(bx,by);g.rotate(-.16);g.scale(scale,scale)
  surface([[-1,-.2],[-.67,.31],[.57,.31],[1,-.18],[0,.01]],'#552438')
  surface([[-1,-.2],[-.65,.15],[.59,.16],[1,-.18],[0,-.02]],'#ef6a25','#ffd370',.05)
  surface([[-.49,-.05],[-.47,-.49],[.31,-.49],[.48,-.06]],'#ffcd6f')
  surface([[-.57,-.47],[-.3,-.69],[.37,-.66],[.51,-.44]],'#14506b',aqua,.03)
  g.restore()
 }
 function render(now){
  if(dead||!shown)return
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  const d=Math.min(2,devicePixelRatio||1,1350/w)
  if(dirty){
   W=cache.width=canvas.width=Math.round(w*d);H=cache.height=canvas.height=Math.round(h*d)
   paint();dirty=false
  }
  ctx.drawImage(cache,0,0)
  for(let [a,b,l] of glints){ctx.fillStyle='rgba(207,255,244,'+(.36+.32*sin(now*.002+a))+')';ctx.fillRect(a,b,l,1.4*d)}
  for(let [[a,b],[x,y]] of paths)for(let i=0;i<3;i++){
   const u=(now*.00053+i/3)%1;ctx.beginPath();ctx.arc(a+(x-a)*u,b+(y-b)*u,d*2.5,0,TAU);ctx.fillStyle='#ffffcf';ctx.fill()
  }
 }
 function loop(t){anim=0;if(!shown||dead)return;if(dirty||t-last>50){render(t);last=t}if(moving)anim=requestAnimationFrame(loop)}
 function update(){dirty=true;if(!anim&&shown&&!dead)anim=requestAnimationFrame(loop)}
 const resize=new ResizeObserver(update);resize.observe(canvas)
 const watch=new IntersectionObserver(([entry])=>{shown=entry.isIntersecting;if(shown)update()});watch.observe(canvas)
 const rotate=(n,v=0)=>{angle=Math.max(-.78,Math.min(.78,n));tilt=Math.max(.48,Math.min(.86,tilt+v));update()}
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(!drag)return;rotate(angle+(e.clientX-drag[0])*.009,(e.clientY-drag[1])*.004);drag=[e.clientX,e.clientY]}
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>drag=null
 canvas.onkeydown=e=>{let k=e.key;if(/^Arrow/.test(k)){e.preventDefault();rotate(angle+(k==='ArrowLeft'?-.16:k==='ArrowRight'?.16:0),k==='ArrowUp'?.07:k==='ArrowDown'?-.07:0)}}
 return {show(s){state=s;update()},move(n){if(!n)tilt=.64;rotate(n?angle+n*.3:-.32)},motion(){moving=!moving;update();return moving},get playing(){return moving},dispose(){dead=true;watch.disconnect();resize.disconnect();cancelAnimationFrame(anim)}}
}
