// Each model uses local coordinates with +x forward and +y up.
const porcelain=0xf3faf1,ink=0x132c43,oceanGlass=0x12637b,seaLight=0x32ffdd,coral=0xff6041,sunMetal=0xffbe39,iris=0x6951d6
function machine(m,type,x,y,z,size,time,mode=false,detail=false,dir=1,survey=false){
 const {prism:B,cone:C,beam:L,quad:Q,flat:F}=m
 const S=sin(time),U=cos(time),even=[-1,1],led=mode?sunMetal:seaLight
 m.frame(x,y,z,size,dir)
 function sphere(x,y,z,a,h,b,c,lit=0,n=detail?12:7){
  const cuts=detail?7:4
  let prev
  for(let i=0;i<=cuts;i++){
   const angle=PI*(i/cuts-.5),r=cos(angle),Y=y+sin(angle)*h,row=[]
   for(let j=0;j<=n;j++){
    row.push([x+a*r*cos(T*j/n),Y,z+b*r*sin(T*j/n)])
    if(i&&j)Q(prev[j-1],row[j-1],row[j],prev[j],c,lit)
   }
   prev=row
  }
 }
 function wheel(x,y,z,r,w,c=ink,spokes=false){
  const n=detail?20:9,p=(j,R,d)=>[x+R*cos(T*j/n),y+R*sin(T*j/n),z+d]
  for(let j=0;j<n;j++){
   Q(p(j,r,-w),p(j,r,w),p(j+1,r,w),p(j+1,r,-w),c)
   for(let side of even){
    let h=side*w
    Q(p(j,r,h),p(j+1,r,h),p(j+1,r*.8,h),p(j,r*.8,h),c)
    if(!spokes){
     Q(p(j,r*.81,h),p(j+1,r*.81,h),p(j+1,r*.64,h),p(j,r*.64,h),seaLight,1)
     m.tri(p(j,r*.64,h),p(j+1,r*.64,h),[x,y,z+h],oceanGlass)
    }
   }
  }
  if(detail||spokes)for(let j=0;j<6;j++){
   let a=T*j/6-time*3.6
   L([x,y,z],[x+.89*r*cos(a),y+.89*r*sin(a),z],r*.031,porcelain)
  }
 }
 function ring(x,y,z,r,w,c,lit=0,n=24){
  function pt(j,R){let a=T*j/n;return [x+R*cos(a),y,z+R*sin(a)]}
  for(let j=0;j<n;j++)Q(pt(j,r-w),pt(j+1,r-w),pt(j+1,r+w),pt(j,r+w),c,lit)
 }
 function lamp(x,y,z,r,c){C(x,y,z,r,.047,r,c,7,1)}
 function solar(x,y,z,w,d){
  B(x,y,z,w,.055,d,ink,0x2361a9)
  for(let i=-2;i<=2;i++)F(x+w*i/5,y+.058,z,.014,d,0x9ddffc,1)
  for(let i of [-1,0,1])F(x,y+.06,z+i*d*.32,w,.014,0x7cb5eb)
 }
 function eye(x,y,z,c){B(x,y,z,.04,.06,.22,c,c,1,1,1)}
 if(type===0){
  B(0,.18,0,2.44,.27,1.02,ink,porcelain,1.09,1.07)
  B(0,.4,0,2.68,.29,1.09,porcelain,porcelain,.99,.98)
  B(0,.69,0,2.65,.56,1.08,oceanGlass,ink,.79,.91)
  B(0,1.25,0,2.14,.103,.99,porcelain,porcelain,.9,.89)
  if(detail)solar(-.37,1.36,0,.91,.71)
  for(let k of even){
   for(let a of even)wheel(a*.82,.29,k*.537,.29,.069)
   B(0,.51,k*.546,2.48,.076,.026,led,led,1,1,1)
   for(let j of [-1,0,1])B(j*.57,.69,k*.512,.052,.55,.085,ink)
   eye(k*1.34,.51,.29,k>0?led:coral);eye(k*1.34,.51,-.29,k>0?led:coral)
  }
  C(.46,1.355,0,.18,.14,.15,ink,10);lamp(.46,1.49,0,.13,led)
  if(detail&&!mode)for(let i=0;i<3;i++){
   let a=sin(time*3.5+i*.1)*.72
   L([.46,1.52,0],[.46+2.37*cos(a),.03,2.37*sin(a)],.011,seaLight,1)
  }
 }else if(type===1){
  B(0,-.09,0,.74,.245,.55,ink,porcelain,.82,.94)
  B(0,.12,0,.62,.113,.52,porcelain,porcelain,.7,.7)
  eye(.36,-.04,0,seaLight)
  for(let i of even)for(let k of even){
   let X=i*.6,Z=k*.55,a=time*12*i*k
   L([0,.042,0],[X,.14,Z],.068,porcelain)
   C(X,.12,Z,.122,.143,.098,ink,8);lamp(X,.235,Z,.076,i===k?coral:seaLight)
   ring(X,.278,Z,.396,.024,i===k?seaLight:sunMetal,1,detail?20:10)
   for(let q of even)L([X,.28,Z],[X+.38*q*cos(a),.28,Z+.38*q*sin(a)],.037,ink)
  }
  for(let i of even)L([i*.22,-.02,0],[i*.245,-.39,0],.034,ink)
  if(survey){
   sphere(0,-.319,0,.183,.166,.18,ink)
   lamp(-.052,-.476,.042,.092,mode?seaLight:coral)
  }else{
   B(0,-.55,0,.46,.37,.43,sunMetal);B(0,-.56,0,.085,.392,.44,porcelain)
  }
  if(mode&&!survey){
   const d=.8+(time*.75%1)*.81
   ring(0,-d,0,.41*d,.024,seaLight,1)
   for(let i of even)L([0,-.09,0],[.41*d*i,-d,0],.012,seaLight,1)
  }
 }else if(type===2){
  const pace=mode?0:sin(time*3.7),lift=mode?.24+.24*S:0
  for(let k of even){
   let a=k*pace
   const knee=[.102+.14*a,.46+.082*a,k*.14],foot=[.27*a,.115+.13*Math.max(0,k*cos(time*3.7))*(mode?0:1),k*.14]
   L([0,.85,k*.14],knee,.114,ink);L(knee,foot,.093,porcelain)
   B(foot[0]+.045,foot[1]-.105,foot[2],.31,.12,.19,ink)
   C(knee[0],knee[1]-.067,knee[2],.105,.144,.095,sunMetal)
   const elbow=[.09-.12*a,1.04+lift*.44,k*.365],hand=[mode?.51:.18-.28*a,(mode?1:.834)+lift,k*.339]
   L([0,1.4,k*.28],elbow,.082,porcelain);L(elbow,hand,.074,ink)
   C(hand[0],hand[1]-.08,hand[2],.099,.17,.09,seaLight,7,1)
  }
  B(0,.798,0,.34,.2,.47,ink)
  B(0,.97,0,.38,.48,.4,porcelain,porcelain,1.19,1.5)
  C(0,1.435,0,.149,.132,.15,ink)
  B(.053,1.55,0,.49,.43,.57,porcelain,porcelain,.9,.94)
  B(.132,1.63,0,.38,.24,.586,ink,ink,.94,.98)
  for(let k of even)eye(.327,1.72,k*.125,seaLight)
  if(mode){B(.55,.8+lift,0,.46,.45,.59,sunMetal);B(.55,.801+lift,0,.12,.46,.61,coral)}
 }else if(type===3){
  for(let k of even)B(0,-.2,k*.81,2.99,.46,.54,ink,oceanGlass,1.06,1.01)
  B(0,.18,0,3.37,.13,2.56,porcelain)
  B(0,.31,0,3.38,.084,2.57,seaLight,seaLight,1,1,1)
  B(0,.386,0,3.28,.089,2.49,0xbc7842)
  B(-.16,.474,-.12,2.08,1.01,1.64,oceanGlass,ink)
  for(let k=-2;k<=2;k++)B(-.16+.513*k,.49,-.12,.068,1.02,1.68,porcelain)
  for(let a of even)for(let k of even){
   B(-.16+a*1.12,.46,-.12+.88*k,.11,1.06,.112,porcelain)
   B(.59*a,.49,.94,.88,.19,.21,0x69bf55)
   L([-.16+1.26*a,1.54,-.12+k*1.03],[-.16+1.46*a,1.85,-.12+k*1.09],.052,sunMetal)
  }
  B(-.16,1.51,-.12,2.55,.11,2.08,sunMetal)
  B(-.16,1.616,-.12,2.49,.59,2.05,0xbe4428,coral,.82,.19)
  for(let k of even){
   const line=(v,dx)=>[-.16+dx,2.25-.595*v,-.12+k*(.15+.87*v)]
   Q(line(.1,-.93),line(.1,.93),line(.9,.93),line(.9,-.93),0x224f8a)
   for(let j=-3;j<=3;j++)L(line(.09,j*.303),line(.91,j*.303),.011,0x99caf7,1)
  }
  B(1.35,.49,-.62,.35,.64,.61,porcelain)
  for(let j=0;j<4;j++)B(1.35,.58+j*.121,-.3,.23,.058,.027,j<3?led:ink,ink,1,1,1)
  C(1.32,.45,.45,.237,.31,.19,0xdc7648)
  for(let j=0;j<6;j++)L([1.32,.69,.45],[1.32+.21*cos(j),1.12+.12*cos(j*2),.45+.23*sin(j)],.088,0x60be3b)
 }else if(type===4){
  for(let k of even){
   B(0,-.13,k*.52,2.21,.37,.24,ink,porcelain,1.36,1.48)
   B(0,.22,k*.52,3.04,.094,.37,seaLight,seaLight,1,1,1)
   B(0,.31,k*.52,3.11,.114,.38,porcelain)
  }
  B(0,.31,0,2.66,.15,1.33,porcelain)
  B(.04,.46,0,1.86,.58,1.01,oceanGlass,ink,.78,.86)
  for(let k of even)B(k*.34,.46,0,.065,.6,1.025,sunMetal)
  B(.04,1.043,0,1.81,.09,1.17,porcelain)
  solar(-.09,1.13,0,1.37,.92)
  C(.56,1.16,0,.04,.39,.055,ink)
  lamp(.56,1.56,0,.115,coral)
  if(mode||detail)for(let j=0;j<3;j++){
   const a=1.31+j*.35+(time*1.7%1)*.35
   for(let k=-4;k<4;k++)L([a*cos(k*.126),.037,a*sin(k*.126)],[a*cos((k+1)*.126),.037,a*sin((k+1)*.126)],.016,seaLight,1)
  }
 }else if(type===5){
  for(let k of even)wheel(.64*k,.385,0,.379,.044,ink,true)
  const hub=[-.079,.39,0],seat=[-.248,1,0],bar=[.47,1.067,0],rear=[-.64,.385,0]
  for(let [a,b] of [[hub,seat],[seat,bar],[hub,bar],[rear,seat],[rear,hub],[bar,[.64,.385,0]]])L(a,b,.043,mode?seaLight:coral)
  L([.47,1.067,-.22],[.47,1.067,.22],.037,ink)
  B(-.26,.994,0,.31,.082,.163,ink)
  if(mode){B(-.051,.56,0,.24,.24,.21,oceanGlass);B(-.061,.65,0,.18,.081,.22,seaLight,seaLight,1,1,1)}
  for(let k of even){
   let a=time*3.6,foot=[-.079+.177*k*cos(a),.39-.177*k*sin(a),.106*k],knee=[.166+.084*k*cos(a),.77-.125*k*sin(a),.106*k]
   L(hub,foot,.032,ink);L([-.25,1.1,k*.088],knee,.092,ink);L(knee,foot,.066,0xb5764b)
   L([.02,1.5,k*.131],[.47,1.07,.199*k],.055,0xb5764b)
  }
  L([-.25,1.076,0],[.04,1.54,0],.181,0xff8332)
  sphere(.124,1.723,0,.137,.173,.138,0xb77251)
  C(.103,1.794,0,.192,.12,.119,sunMetal)
 }else if(type===6){
  for(let k of even){
   B(0,.07,k*.61,1.62,.42,.267,ink,ink,.82,1)
   for(let j=-1;j<=1;j++)wheel(j*.46,.279,k*.746,.177,.026,0x4b6e78)
  }
  B(0,.48,0,1.47,.55,1.24,0xe19717,sunMetal,.75,.94)
  B(.05,.98,0,1.07,.146,1.04,porcelain)
  solar(-.16,1.131,0,.62,.84)
  C(.35,1.11,0,.045,.49,.045,ink);lamp(.35,1.6,0,.144,led)
  let a=[.56,1,0],b=[1.22,1.25+.26*S,0],d=[1.65,.64+.25*S,0]
  L(a,b,.088,porcelain);L(b,d,.065,ink);C(b[0],b[1]-.1,0,.13,.22,.12,sunMetal)
  B(1.65,d[1],0,.167,.142,1.61,porcelain)
  for(let j=-2;j<=2;j++){
   C(1.65,d[1]-.14,j*.36,.057,.16,.082,oceanGlass)
   if(!mode||j===0||j===2)L([1.65,d[1]-.16,j*.36],[1.65,.11,j*.36],.027,0x3cfdff,1)
  }
 }else if(type===7){
  // Elephant. Alternate footfalls, hinged knees, swinging tail and trunk.
  const beat=time*2.89
  sphere(-.04,1.26,0,1,.668,.58,0x808c9b)
  sphere(.752,1.47,0,.504,.54,.518,0x8797a7)
  for(let k of even){
   sphere(.57,1.42,k*.482,.395,.485,.123,0x596a84)
   sphere(1.114,1.528,k*.294,.05,.047,.051,ink)
   for(let j of even){
    let t=beat+PI*(j*k>0?1:0),dx=.238*sin(t),h=Math.max(0,cos(t))*.193
    let a=j*.56-.085,X=a+dx,Z=k*.31
    L([a,1.22,Z],[a+dx*.39,.57+h,Z],.196,0x768698)
    L([a+dx*.39,.57+h,Z],[X,.121+h,Z],.162,0x6c7c92)
    C(X,h,Z,.174,.18,.159,0x657284)
   }
  }
  let p=[1.047,1.37,0]
  for(let j=1;j<=7;j++){
   const v=j/7,q=[1.12+.37*v+.133*sin(5*v+time*.69)*v,1.42-1.26*v+.28*v**6,.18*v*S]
   L(p,q,.177-.102*v,0x7b8998);p=q
  }
  L([-.92,1.46,0],[-1.17,.69,.154*S],.039,0x465574)
 }else if(type===8){
  // Tokamak cutaway. Presentation colours show the plasma and coil positions.
  C(0,.01,0,1.98,.19,1.93,ink,32)
  C(0,.2,0,1.87,.23,1.76,porcelain,28)
  C(0,.43,0,.42,1.56,.41,ink,12)
  for(let i=0;i<8;i++)C(0,.51+i*.18,0,.45,.112,.45,0xee8049,12)
  for(let k=0;k<32;k++){
   const arc=(n,r,y)=>[r*cos(n*T/32),y,r*sin(n*T/32)]
   let c=mode?oceanGlass:((k+Math.floor(time*12))%8<2?0xfff5ad:0xff50be)
   for(let n=0;n<7;n++){
    const f=(a,b)=>arc(a,1.16+.242*cos(b*T/7),1.157+.259*sin(b*T/7))
    Q(f(k,n),f(k,n+1),f(k+1,n+1),f(k+1,n),c,mode?0:1)
   }
   if(k%2===0&&(k>8||k<1)){
    const pts=[[.559,.52],[1.38,.51],[1.74,.764],[1.8,1.26],[1.58,1.71],[1.16,1.864],[.56,1.764],[.559,.52]]
    for(let j=1;j<pts.length;j++)L(arc(k,...pts[j-1]),arc(k,...pts[j]),.1,j===3?oceanGlass:sunMetal)
   }
  }
  ring(0,.406,0,1.679,.061,mode?ink:seaLight,1)
  for(let i=0;i<3;i++)C(-2.12,0,(i-1)*.82,.35,1.05,.29,porcelain,9)
  if(detail&&!mode)for(let k=0;k<4;k++){
   let a=k*PI/2+time*2.54;sphere(1.16*cos(a),1.17,1.16*sin(a),.178,.304,.178,0xfffffa,1,6)
  }
 }else if(type===9){
  // Elevated electric transit.
  for(let j=-1;j<=1;j++){
   let X=j*1.99
   B(X,.04,0,1.938,.22,.87,ink,ink,1.016,1.05)
   B(X,.26,0,1.969,.156,.926,seaLight,seaLight,1,1,1)
   B(X,.409,0,1.975,.49,.91,oceanGlass,porcelain,j?.88:.99,.923)
   B(X,.88,0,j?1.77:1.96,.148,.86,porcelain,porcelain,.943,.852)
   for(let n of [-1,0,1])B(X+n*.533,.41,0,.056,.49,.934,porcelain)
  }
  for(let k of even)eye(k*2.982,.26,0,k>0?seaLight:coral)
 }else if(type===10){
  // Stepped greenhouse tower and harvesting lift.
  C(0,.01,0,1.18,.29,1.164,ink,12)
  C(0,.29,0,.52,2.99,.44,oceanGlass,10)
  for(let j=0;j<5;j++){
   const r=1.12-j*.066,Y=.29+j*.577
   C(0,Y,0,r,.13,r,porcelain,12)
   C(0,Y+.13,0,r*.956,.067,r*.956,mode?iris:seaLight,12,1)
   for(let k=0;k<12;k++){
    const a=T*k/12
    C(.76*r*cos(a),Y+.208,.76*r*sin(a),.09,.209+.056*sin(j+k),.19,k%3===0?0xc4ed51:0x39af57,5)
   }
  }
  C(0,3.261,0,.838,.177,.624,porcelain,12)
  solar(0,3.443,0,1,.82)
  L([0,.26,1.17],[0,3.43,1.17],.048,ink)
  B(0,1.71+1.24*S,1.201,.482,.341,.284,sunMetal)
 }
 m.frame(0,0,0,1,1)
}
