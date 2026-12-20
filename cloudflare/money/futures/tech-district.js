// Ten distinct plots preserve the Automation City industry order and picking.
let districtCache=null
function districtMap(s){
 const m=atlasMesh(false),{prism:B,cone:C,flat:F,beam:L}=m
 const f=s.world,advanced=f===1||s.era>=7,land=f===0?0x7abd54:f===3?0x795688:0x409c8b
 const palette=[0x5397ae,0x4aa680,0xdc6842,0x117395,0xe2aa44]
 const future=s.era??7,settings=s.auto||Array(10).fill((s.amount??.5)*100)
 const amt=i=>settings[i]/100
 B(0,0,0,14.2,.34,7.06,ink,land,1.01,1.02)
 B(0,.205,0,14.38,.059,7.24,seaLight,seaLight,1,1,1)
 F(0,.362,0,14.3,.94,0x2a4150)
 for(let i=-7;i<8;i++)F(i,.382,0,.42,.022,porcelain)
 for(let i=-2;i<=3;i++)F(i*2.8-1.4,.35,0,.219,7.09,0xa8c5b4)
 function palm(x,z,h){
  C(x,.37,z,.053,h,.041,0x70452d)
  for(let j=0;j<6;j++){
   let a=T*j/6,mx=cos(a)*.346,mz=sin(a)*.346
   m.tri([x-mz*.26,.37+h,z+mx*.26],[x+mz*.26,.37+h,z-mx*.26],[x+mx,.18+h,z+mz],j%2?0x3caa38:0xa1d835)
  }
 }
 for(let i=0;i<10;i++){
  const x=(i%5-2)*2.8,z=i<5?-1.986:1.986,r=amt(i),Y=.536
  const tint=f===3?iris:f===2&&i%3?0x996a51:palette[i%5]
  const selected=s.focus===i
  B(x,.36,z,2.54,.136,2.68,ink,selected?sunMetal:0x86cfad)
  F(x,.507,z,2.38,2.525,selected?0xffdb78:f===0?0x95bf52:0x517c81)
  if(i===0){
   for(let j=-3;j<=3;j++){
    F(x+j*.324,Y,z,.29,2.17,j%2?0x72a22d:0xbfd849)
    for(let k=-2;k<=2;k++)C(x+j*.324,Y,z+.384*k,.058,.12,.102,0xe2c942,4)
   }
  }else if(i===7){
   if(future>=7&&(tab!==0||sub===1))machine(m,8,x,Y,z,.52,0)
   else{
    for(let j of [-1,1]){C(x+j*.64,Y,z-.46,.071,1.52,.035,porcelain);C(x+j*.64,2.04,z-.46,.104,.119,.094,sunMetal)}
    for(let j=-1;j<=1;j++)B(x+j*.696,Y,z+.47,.64,.182,.62,ink,0x235ec3)
   }
  }else if(i===9){
   for(let j of [-1,1]){
    C(x+.528*j,Y,z,.48,.77+r*.39,.48,oceanGlass,12)
    C(x+.528*j,Y+.77+r*.39,z,.51,.096,.51,seaLight,12,1)
    C(x+.528*j,Y+.86+r*.39,z,.49,.29,.081,porcelain,12)
   }
  }else if(i===3){
   B(x,Y,z,2.04,.144,1.76,ink,0x267695)
   for(let j of [-1,1])for(let k of [-1,1])B(x+j*.86,Y,z+k*.68,.089,.97,.089,porcelain)
   B(x,Y+.966,z,2.073,.096,1.82,seaLight,oceanGlass,1,1,1)
   F(x,Y+1.068,z,.14,.64,porcelain);F(x,Y+1.069,z,.64,.13,porcelain)
  }else if(i===1||i===8){
   for(let j of [-1,1]){
    B(x+.491*j,Y,z-.52,.941,.72,1.04,porcelain)
    B(x+.491*j,Y+.71,z-.52,1.018,.355,1.083,tint,tint,.104,1)
    B(x+.491*j,Y,z-.49,.71,.57,1.087,oceanGlass)
   }
   B(x,Y,z+.64,2.01,.128,.58,ink,0x777f8c)
  }else if(i===6)machine(m,10,x,Y,z,.521+r*.24,0)
  else if(i===4){
   for(let n=0;n<2;n++){
    let y=Y+n*.611
    B(x,y,z,1.82,.61,1.37,0xffd582)
    for(let j=-2;j<=2;j++)B(x+j*.32,y+.124,z,.22,.356,1.4,oceanGlass)
   }
   for(let j=0;j<3;j++)B(x,Y+1.211+j*.236,z,2.23-j*.38,.39,1.96-j*.38,j%2?sunMetal:0xdd5935,sunMetal,.69,.17)
   C(x,Y+1.99,z,.131,.61,0,sunMetal)
  }else{
   const levels=2+Math.round(r*3)+(advanced?1:0)
   for(let k=0;k<levels;k++){
    let y=Y+k*.442,R=1.68-.092*k
    B(x,y,z,R,.097,R,porcelain)
    B(x,y+.097,z,R*.914,.346,R*.914,tint,oceanGlass)
    B(x,y+.334,z,R*.919,.065,R*.919,f===3?0xfb7fff:seaLight,seaLight,1,1,1)
   }
   const roof=Y+levels*.442
   if(i===5){B(x,roof,z,.93,.092,.258,coral);B(x,roof,z,.257,.095,.93,coral)}
   else{L([x-.7,roof,z],[x-.7,roof+.57,z],.076,sunMetal);L([x-.9,roof+.55,z],[x+.84,roof+.55,z],.071,sunMetal)}
  }
  if(i!==0&&i!==7)palm(x-1.036,z+.948,.52+.141*(i%3))
  if(f===3){
   C(x+1,.5,z-.92,.048,2.67,.05,ink);C(x+1,3.17,z-.92,.15,.167,.11,coral,7,1)
  }
  if(selected){
   for(let k of [-1,1])for(let j of [-1,1])C(x+k*1.19,.51,z+j*1.239,.057,.241,.057,0xffbc3b,5,1)
  }
 }
 if(advanced)transit(m,14.06,1.31,-3.91)
 return {mesh:m.data(),sun:atlasSun(m.data(),640,17),water:f===3?0x324477:0x0f7890}
}
function drawDistrict(g,w,h,s){
 const key=[s.focus,s.auto,s.amount,s.world,s.era,tab,sub].join('/')
 if(districtCache?.key!==key)districtCache={key,world:districtMap(s)}
 const A=districtCache,ca=cos(yaw),sa=sin(yaw),pitch=.61,up=Math.sqrt(1-pitch*pitch)
 const u=Math.min(w/17.4,h/11.71)*zoom,sc=Math.min(1.8,1000/w,810/h)
 const hash=[w,h,u,yaw].join('/')
 if(A.hash!==hash){
  A.img=atlasImage(A.world,Math.round(w*sc),Math.round(h*sc),u*sc,[0,0],yaw,pitch,false)
  A.hash=hash
 }
 const project=(x,y,z)=>[w*.5+u*(x*ca-z*sa),h*.51+u*((x*sa+z*ca)*pitch-y*up)]
 const dyn=atlasMesh(false),{beam:L,prism:B,flat:F}=dyn,amt=i=>s.auto?s.auto[i]/100:s.amount??.5
 const time=clock,era=s.era??7,Fut=s.world
 if(amt(0)>.01)machine(dyn,6,-5.71+.45*sin(time*amt(0)*2),.701,-1.94,.409,time*amt(0)*2,true)
 if(era<7||tab===0&&sub!==1)for(let j of [-1,1])for(let k=0;k<3;k++){
  const a=T*k/3+clock*(sub===4&&tab===0&&weather===2?.41:1.94)
  L([j*.64,2.11,1.589],[j*.64+.624*cos(a),2.11+.624*sin(a),1.589],.038,porcelain)
 }
 for(let i of [1,8]){
  const x=i===1?-2.8:2.8,z=(i===1?-1.986:1.986)+.64
  if(amt(i)>0)machine(dyn,2,x-.715,.684,z,.559,time*(1+amt(i)),true)
  for(let a=0;a<3;a++)B(x+((time*amt(i)+a*.47)%1.41)-.42,.686,z,.276,.197,.314,a%2?sunMetal:coral)
 }
 const a=amt(3)
 for(let i=0;i<3;i++){
  const x=(time*(.756+a*.61)+i*4.77)%14.3-7.15
  if(a>0&&i<=a*3)machine(dyn,0,x,.378,-.192,.359,time)
  else B(x,.415,-.192,.77,.28,.243,tintCar(i))
 }
 function tintCar(i){return [coral,porcelain,sunMetal][i]}
 machine(dyn,5,7.16-(time*1.29%14.3),.372,.232,.294,time,true,false,-1)
 if(a>0)machine(dyn,1,2.8+2.26*sin(time*.6),2.43+.72*cos(time*1.2),-1.82+.68*cos(time),.568,time,true)
 if(amt(5)>0)machine(dyn,1,4.4*sin(time*.45)-.83,3.81+.25*sin(time*1.8),2.47,.624,time)
 if(Fut===1||era>=7)machine(dyn,9,4.906*sin(time*.427),1.33,-3.91,.71,time,false,false,cos(time*.427)<0?-1:1)
 for(let j=0;j<3;j++)machine(dyn,3,-5.46+2*j,.016+.033*sin(time+j),4.548,.513,time)
 const boat=6.3*sin(time*.325)
 if(a>0)machine(dyn,4,boat,.027,5.892,.556,time,false,false,cos(time*.325)>0?1:-1)
 for(let i=0;i<3;i++)F(boat+i*.16,.024,6.302,.19,.028,0xc3fff9)
 A.img.render(dyn.data())
 g.drawImage(A.img.tmp,0,0,w,h)
 for(let i=0;i<10;i++){
  let x=(i%5-2)*2.8,z=i<5?-1.986:1.986
  points.push([...project(x,.97,z),0,i])
  if(s.focus!==i)continue
  const [X,Y]=project(x,.92,z)
  g.font='bold 13px Kh,Jak,system-ui';g.textAlign='center';g.textBaseline='middle'
  const name=industry[i][0],d=Math.min(w*.45,g.measureText(name).width+20)
  const b=clip(X,d/2+4,w-d/2-4),v=clip(Y-u*3.39,17,h-17)
  g.beginPath();g.moveTo(X,Y);g.lineTo(b,v);g.strokeStyle='#ffdc71';g.lineWidth=1.7;g.stroke()
  g.beginPath();g.roundRect(b-d/2,v-14,d,28,8);g.fillStyle='#ffe192';g.fill()
  g.fillStyle='#162d38';g.fillText(name,b,v+.5,d-9)
 }
}
