if(shape){
 let altColor=B?coral:aqua,theta=clock*.88
 const xy=(i,n)=>pos(i,n,Math.min(1.14,4.85/n))
 if(N===41){
  // Each double helix represents one sampled copy, not one individual.
  for(let k=0;k<2;k++){
   let n=k?y:x,hue=k?blue:sun
   for(let q=0;q<n;q++){
    const base=[pos(q,n,1.18),k?-.81:.92,.17*cos(theta+q)]
    let prev
    for(let j=0;j<=11;j++){
     const a=theta+j*.55+q,points=[1,-1].map(h=>[base[0]+.24*h*cos(a),base[1]+(j-5.5)*.116,base[2]+.24*h*sin(a)])
     line(...points,j===5?hue:'#d7f5ff',j===5?5:1.6)
     points.forEach((p,h)=>{if(prev)line(prev[h],p,hue,3);ball(p,j===5?.104:.053,hue)})
     prev=points
    }
   }
   note([0,k?-1.86:1.97,0],(k?'y = ':'x = ')+n,hue)
  }
 }else if(shape==='beads'||shape==='bits'||shape==='gas'){
  for(let j=0;j<2;j++){
   const n=j?y:x,k=j?blue:sun
   let u=j?1.5:-1.5
   cube(u,-1,0,2.7,.23,2.7,j?'#407594':'#6a7657')
   for(let i=0;i<n;i++){
    const q=theta*(shape==='gas'?Math.sqrt(x/(B?2*y:y)):1)+i*2.4
    if(shape==='bits')cube(u+pos(i,n,.46),-.19,0,.33,1.35,.67,k)
    else ball([u+.87*cos(q),-.28+.65*sin(q*1.2),.89*sin(q)],.25,k)
   }
   note([u,1.14,0],(j?'y = ':'x = ')+n,k)
  }
  if(available)cable([-1.3,.75,0],[1.3,.75,0],altColor)
 }else if(shape==='water'||shape==='chain'||shape==='dna'){
  if(shape==='dna'){
   let p=[]
   for(let i=0;i<3*x-(B?1:0);i++){
    let t=i*.77+theta*.5,r=pos(i,x*3,Math.min(.75,5.7/(x*3)))
    const pair=[-1,1].map(d=>[r,1.08*d*cos(t),1.08*d*sin(t)])
    line(...pair,i%2?sun:grape,4)
    pair.forEach((a,j)=>{ball(a,.16,j?coral:aqua);if(p[j])line(p[j],a,milk,2.5)})
    p=pair
   }
   note([0,1.93,0],'× '+y)
  }else for(let j=0;j<(shape==='water'?2:y);j++)for(let i=0;i<(j&&shape==='water'?y:x);i++){
   let u=xy(i,j&&shape==='water'?y:x),z=xy(j,shape==='water'?2:y)
   if(shape==='water'){for(let d of [-1,1])ball([u+d*.206,.5-j,z],.21,j?coral:milk)}
   else{let p=[u,i%2?.29:-.29,z];ball(p,.28,blue);if(i)line([xy(i-1,x),-p[1],z],p,sun,3)}
  }
 }else if(shape==='wheel'||shape==='orbit'||shape==='atom'||shape==='pendulum'){
  let R=.52+.4*(shape==='wheel'?y:x),a=shape==='wheel'?x*pi/6:theta*Math.sqrt(y/x**3)
  if(shape==='wheel'||shape==='pendulum'){
   const s=shape==='wheel',q=s?[0,0,0]:[0,1.7,0],angle=s?a:-pi/2+.24*sin(3.1*clock/Math.sqrt(x)),tip=[R*cos(angle),q[1]+R*sin(angle),0]
   if(s)for(let i=0;i<60;i++){const pt=i=>[R*cos(i*pi/30),R*sin(i*pi/30),0];line(pt(i),pt(i+1),blue)}
   line(q,tip,milk,3);ball(q,.13,sun);ball(tip,.24,coral)
   if(available)line(tip,[tip[0],B?-.42:0,0],sun,3)
  }else{
   ring([0,0,0],R,blue)
   if(shape==='atom')for(let i=0;i<x;i++)ball([.25*cos(i*2),.25*sin(i*2),.08*i],.19,coral)
   else ball([0,0,0],.24+.06*y,sun)
   let n=shape==='atom'?y-(B?1:0):1
   for(let i=0;i<n;i++){let b=a+2*pi*i/n;ball([R*cos(b),0,R*sin(b)],.2,aqua)}
  }
 }else if(shape==='beam'){
  let d=.47*x
  cube(0,-.14,0,2*d+.6,.28,.84,aqua)
  for(let u of [-d,d])cube(u,-.85,0,.29,1.15,.78,blue)
  for(let i=0;i<y;i++)cube(N===362||N===53||N===54?0:d,.17+i*.32,0,.59,.31,.65,sun)
  if(available)for(let i=0;i<5;i++)ball([pos(i,5,d/2),-.31,0],.105,coral)
 }else if(shape==='disc'||shape==='coil'||shape==='earth'){
  for(let i=0;i<y;i++){
   let r=.48+x*.37
   for(let j=0;j<4;j++)ring([0,-1+i*.45+j*.08,0],r,shape==='earth'?[blue,leaf,coral,sun,milk][i]:i%2?aqua:blue)
  }
  line([0,1.72,0],[0,-1,0],sun,3);ball([0,-1+2.72*(.5+.5*cos(theta)),0],.14,milk)
 }else if(['arc','wave','hill','flight'].includes(shape)){
  const wave=shape==='wave'
  for(let j=0;j<(wave?3:1);j++){
   const pt=i=>{let t=i/52
    return [(t-.5)*6,wave?sin(t*pi*6/y-theta*x)*.96:shape==='flight'?(y-3)*.5+4*t*(1-t)*x*x/19.62:N===10?y*.49/((B?1.5:2)**(t*x))-.95:(t*t-.42)*x*.68,wave?j-1:0]}
   for(let i=0;i<52;i++)line(pt(i),pt(i+1),j===1?sun:aqua,3)
   ball(pt((clock*.27%1)*52),.16,sun)
   if(available&&!wave)line(pt(0),pt(52),coral)
  }
 }else{
  for(let i=0;i<x;i++)for(let j=0;j<y;j++){
   let u=xy(i,x),z=xy(j,y),k=available&&j===y-1?coral:(i+j)%2?blue:aqua
   cube(u,-.4,z,.86,.38,.86,k)
   if(shape==='field'){line([u,-.21,z],[u,.47,z],leaf,3);ball([u,.52,z],.14,sun)}
  }
 }
 if(L>=2)note([0,-1.22,1.96],L===2?'x + y = '+(x+y):'A ↔ B',sun)
}
