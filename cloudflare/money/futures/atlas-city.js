// City blocks are illustrative. Low-lying land, river shape, land use and
// the skyline vary by community. The national map uses sampled elevations.
const districtSites=[[-5,.48],[7,.48],[1,-5]]
function atlasCity(place,s,night,plans,wet){
 const mesh=atlasMesh(night),{prism:B,flat:F,cone:C,beam:L,quad:Q,tri:Tn}=mesh
 const [wealth,jobs,income,tech]=s.econ,local=s.local[place],future=s.builds.length
 const capital=place===0,rice=place===1,ancient=place===2,lake=place===3,port=place===4,river=place===5
 const marks=[],turbines=[],lamps=[]
 const dry=.47,riverWidth=[7.3,4.2,3.9,11.8,40,9.5][place],back=4.6+riverWidth
 let state=18277+place*999
 function rnd(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296}
 const choice=a=>a[Math.floor(rnd()*a.length)]
 const rock=0x816143,leaf=0x438553,clay=0xd8623b,tile=0x9d392c,cream=0xffedbf,bronze=0xbc7d44,gold=0xffc441,wood=0xad6841,glass=0x3587a4,iron=0x445670,teal=0x168e8e
 const light=night?0xffc15b:0xfef9dc
 const shore=x=>4.5+Math.max(0,Math.abs(x)-10)*.11*sin(x*.41+place)+(lake||river?1.2*sin(x*.34):port?.55*cos(x*.75):.24*sin(x*.52))
 const far=x=>back+sin(x*.19+place)*1.2+sin(x*.7)*.41
 function height(x,z){
  const edge=shore(x),bank=Math.max(edge-z,z-far(x)),dist=Math.max(0,Math.abs(x)-17,-z-14,z-back-2)
  let land=dry+clip(dist/8,0,1)*(.5+.34*sin(z*.78)*cos(x*.6)+.42*cos(x*.2+z*.37))
  if(bank<1.2)land=Math.min(land,bank*.67+.025)
  const hills=Math.max(0,.41+.19*sin(x*.49+z*.12)+.24*cos(z*.42-x*.1)+.09*sin(x*.91)*cos(z*.86)+.07*sin(x*2+z*.65))
  if(bank>0)land+=Math.pow(clip(dist/13,0,1),1.5)*hills*[2.5,6,6,5,11,8][place]+Math.max(0,dist-7)*.081
  if(port||river||lake){
   for(const [X,Z,r,H] of port?[[12,20,4.5,3.3],[-17,23,7,4],[2,29,8,5]]:river?[[9,10.45,3.6,1.17],[-18,10.64,4,1.4]]:[[-11,13.1,3.8,1.35],[12,13.3,3.65,1.4]]){
    const d=Math.hypot(x-X,(z-Z)*1.55)
    if(d<r*1.3)land=Math.max(land,H*(1-d/r)+.18*hills)
   }
  }
  return land
 }
 const edge=52
 const ground=(x,z,y)=>{
  const nd=.5+.31*cos(x*.32+z*.56)+.19*sin(x*.78-z*.22)
  if(y<.35)return atMix(port?0xfbe3aa:0xc5b16c,0xa8c459,y*.77)
  if(y>1.2)return atMix(0x246549,0x829b51,nd*.74)
  if(rice)return atMix(0xa6bd43,0xe6c65a,nd)
  if(lake)return atMix(0x368953,0x9ec94b,nd)
  return atMix(0x469660,0xaec952,nd)
 }
 // Denser terrain sampling near the water and larger facets at the horizon.
 const axis=[]
 for(let i=-edge;i<=edge;i+=Math.abs(i)<22?.625:1.35)axis.push(i)
 let upper=[]
 for(let j=0;j<axis.length;j++){
  let row=[]
  for(let i=0;i<axis.length;i++){
   let x=axis[i]+(rnd()-.5)*.28,z=axis[j]+(rnd()-.5)*.28,y=height(x,z)
   const p=[x,y,z];row.push(p)
   if(i&&j){
    const c=atMix(ground(x,z,y),rnd()<.5?0x76b16e:0xe7ce77,.045*rnd())
    Tn(upper[i-1],row[i-1],p,c)
    Tn(upper[i-1],p,upper[i],c)
   }
  }
  upper=row
 }
 function tree(x,z,y=height(x,z),r=1,palm=false){
  if(y<.12)return
  const tall=r*(.72+rnd()*.36)
  if(palm){
   const x1=x+r*.12
   L([x,y-.15,z],[x1,y+tall,z],r*.044,wood)
   for(let j=0;j<7;j++){
    const a=j*T/7+z,dx=cos(a)*r,dz=sin(a)*r
    const tip=[x1+dx*.66,y+tall-.17*r,z+dz*.66],u=[x1,y+tall,z],mid=[x1+.29*dx,y+tall+.18*r,z+.29*dz]
    for(let k of [-1,1]){
     const v=[mid[0]+k*.13*dz,mid[1]-.11*r,mid[2]-k*.13*dx]
     const c=j%2?0x3d9947:0x73bc39
     Tn(u,v,mid,c);Tn(mid,v,tip,c)
    }
   }
  }else{
   const c=choice([0x188458,0x469540,0x68aa39,0x287847,0x93be39,0x35864b])
   C(x,y-.15,z,r*.064,tall*.67,.04,rock,4)
   C(x,y+tall*.31,z,r*.21,tall*.43,r*.44,c,5)
   C(x,y+tall*.735,z,r*.44,tall*.42,r*.17,atMix(c,0xbed751,.17),5)
  }
 }
 function terrace(x,z,y,w,d){
  for(let k=0;k<4;k++)B(x,y+k*.115,z,w-.25*k,.115,d-.24*k,k%2?bronze:0xc79e65,cream)
 }
 function pagoda(x,z,y,r){
  terrace(x,z,y,4.3*r,3.21*r);y+=.46
  B(x,y,z,r*2.79,r*1.16,r*1.85,tile)
  for(let i=-3;i<=3;i++)for(let k of [-1,1]){
   let a=x+i*.48*r
   B(a,y,z+k*r*1.03,.115*r,r*1.18,.13*r,cream,cream,1,1,1)
   B(a,y+.82*r,z+k*r*1.03,.18*r,.11*r,.17*r,gold)
   if(i<3)B(a+r*.24,y,z+k*r*.93,.22*r,.84*r,.04*r,i===0?gold:0x366276,gold,1,1,1)
  }
  for(let i=0;i<3;i++){
   const Y=y+r*(1.09+i*.39),a=r*(3.8-i*.55),b=r*(2.7-i*.47)
   B(x,Y,z,a,.092*r,b,gold,gold,1,1,1)
   B(x,Y+.08*r,z,a,.6*r,b,i%2?0xb32d27:clay,clay,.71,.135)
   for(let side of [-1,1])for(let f of [-1,1]){
    const A=[x+side*a*.49,Y+.09*r,z+f*b*.49]
    L(A,[x+side*a*.35,Y+.7*r,z+f*b*.07],.046*r,gold,1)
    L(A,[x+side*a*.546,Y+.39*r,z+f*b*.57],.046*r,gold,1)
   }
  }
  for(let i=-1;i<=1;i++){
   let X=x+i*.8*r
   for(let j=0;j<3;j++)C(X,y+(2.36+j*.11)*r,z,r*(.24-j*.04),r*.15,r*(.17-j*.04),gold)
   C(X,y+2.68*r,z,r*.124,i?.39*r:.98*r,0,gold,8,1)
  }
 }
 function stone(x,z,y,r){
  const c=0xcd9760,p=0x7c5946
  terrace(x,z,y,4.63*r,3.52*r)
  for(const i of [-1,1]){
   B(x,y+.48,z+i*1.17*r,4.06*r,.61*r,.49*r,c)
   B(x,y+.48,z+i*1.17*r,4.17*r,.73*r,.61*r,p,c,.99,.7)
   for(let k=-6;k<=6;k++)B(x+k*.29*r,y+.46,z+i*1.48*r,.11*r,.56*r,.16*r,c)
  }
  for(const [dx,dz,h] of [[-1.38,-.87,2.39],[1.38,-.87,2.39],[0,0,3.98],[-1.38,.9,2.61],[1.38,.9,2.61]]){
   const X=x+dx*r,Z=z+dz*r
   B(X,y+.4,Z,r*.92,.75*r,r*.89,c)
   B(X,y+.4,Z,r*.34,.51*r,r*.91,p)
   for(let i=0;i<8;i++){
    const rad=(.64-.064*i)*r,Y=y+1.04*r+i*(h-.8)*r/8
    C(X,Y,Z,rad,(h-.8)*r/8+.02,rad*.68,i%2?c:0x996343,8)
    if(i<6)for(let k=0;k<4;k++)C(X+rad*.87*cos(.78+k*PI/2),Y,Z+rad*.87*sin(.78+k*PI/2),rad*.25,r*.38,0,c,4)
   }
   C(X,y+(h+.2)*r,Z,r*.16,r*.31,0,c)
  }
 }
 function house(x,z,y,r,stilt=false,col=null){
  const a=r*(1+rnd()*.25),H=stilt?.92*r:.09*r
  const c=col||choice([clay,0x337e93,0xb74b32,0xef8542,0xc13b2a,0x4c9d9a,0x698da6])
  if(stilt)for(let i of [-1,1])for(let k of [-1,1])B(x+i*a*.389,y-1,z+k*r*.36,.073*r,H+1,.073*r,wood)
  B(x,y+H-.06,z,1.06*a,.12*r,1.07*r,bronze)
  B(x,y+H,z,a,r*.68,r*.91,choice([cream,0xe2bf86,0xc77742,0xffda85,0xfbeadd]))
  for(let i of [-1,1])B(x+i*a*.24,y+H+.21*r,z,.24*a,r*.32,r*.926,rnd()>.31&&night?light:0x315970,glass,1,1,1)
  B(x,y+H+.019,z,.21*a,r*.48,.933*r,wood)
  if(stilt){
   for(let j=0;j<5;j++)B(x,y+.2*j*H,z+.49*r+j*.08*r,.34*r,.19*H,.14*r,bronze)
  }
  B(x,y+H+r*.64,z,a*1.19,.46*r,r*1.13,c,c,.95,.055)
  B(x,y+H+1.09*r,z,a*1.19,.052*r,r*.09,atMix(c,cream,.3))
  if(rnd()>.4&&tech>120)Q([x-.32*a,y+H+.75*r,z+.45*r],[x+.32*a,y+H+.75*r,z+.45*r],[x+.32*a,y+H+1.05*r,z+.12*r],[x-.32*a,y+H+1.05*r,z+.12*r],0x2963a4)
 }
 function tower(x,z,y,r,h){
  const c=choice([0x3d99ae,0x60b6bc,0x296089,0x598eb0,0x307e9a,0x55ad9a]),trim=choice([cream,0xb4dbe1,0x819cac])
  const n=Math.max(3,Math.floor(h/.47))
  if(h>2.7&&Math.round(x*2)%3===0){
   C(x,y,z,r*.77,.4,r*.76,cream,10)
   for(let i=0;i<n;i++){
    const R=r*(.588-.15*i/n),Y=y+.4+i*h/n
    C(x,Y,z,R,h/n+.004,R*.983,night&&i%4===1?light:c,10,night&&i%4===1?1:0)
    C(x,Y,z,R+.05,.084,R+.05,trim,10)
   }
   C(x,y+h+.4,z,r*.48,.24,r*.37,gold,10,1)
   return
  }
  B(x,y,z,r*1.18,.37,r*1.08,slate,trim)
  for(let i=0;i<n;i++){
   const Y=y+.32+i*h/n,a=r*(i>n*.77?.84:1),H=h/n
   B(x,Y,z,a,H,a*.88,c)
   B(x,Y,z,a*1.02,.094,a*.906,trim)
   for(let k of [-1,0,1]){
    let glassC=rnd()>.47&&night?(k?light:0xf6944d):atMix(c,0xc5f8ff,(i/n)*.38)
    B(x+k*a*.285,Y+.135,z,a*.21,H-.185,a*.894,glassC,glassC,1,1,1)
   }
  }
  B(x,y+.32+h,z,r*.8,.13,r*.72,trim)
  B(x,y+.45+h,z,r*.47,.21,r*.47,slate)
  if(h>3.2){L([x,y+.5+h,z],[x,y+1.16+h,z],.028,cream);C(x,y+h+1.12,z,.054,.109,.04,0xff704f,5,1)}
 }
 const slate=0x445463
 function field(x,z,y,a,b){
  F(x,y+.02,z,a,b,0x9b9547)
  for(let i=-1;i<=1;i++)for(let j of [-1,1]){
   let c=choice([0xaccc39,0xeebb31,0x7cbb37,0xdadb42,0x98bf27,0xbac442])
   if(wet&&i===1)c=0x45aeac
   F(x+i*a/3,y+.03,z+j*b*.25,a/3-.06,b/2-.07,c)
   for(let k=-2;k<3;k++)F(x+i*a/3+k*a/16,y+.04,z+j*b*.25,.045,b/2-.08,atMix(c,0x406219,.36))
  }
 }
 function grove(x,z,y,w=4.3,b=3.56){
  F(x,y+.025,z,w,b,0x71b641)
  for(let j=0;j<15;j++)tree(x+(rnd()-.5)*w,z+(rnd()-.5)*b,y,.6+rnd()*.97,j%5===0)
 }
 function crane(x,z,y,h){
  for(let i of [-1,1])L([x+i*.56,y,z],[x+i*.17,y+h,z],.11,gold)
  B(x,y+h,z+.6,.23,.17,3.3,gold)
  B(x,y+h-.34,z-.35,.48,.46,.74,clay,cream)
  L([x,y+h+.64,z],[x,y+h+.1,z+2.16],.048,iron)
  L([x,y+h+.7,z],[x,y+h-.06,z],.09,gold)
  L([x,y+h,z+1.81],[x,y+.8,z+1.81],.026,iron)
  B(x,y+.65,z+1.81,.76,.31,.51,glass)
 }
 function mill(x,z,y,r){
  C(x,y,z,.14*r,2.7*r,.069*r,cream)
  turbines.push([x,y+2.67*r,z+.09,r])
 }
 function panels(x,z,y){
  for(let i=-1;i<=1;i++)for(let j=-2;j<=2;j++){
   const X=x+j*.78,Z=z+i*.91
   B(X,y,Z,.08,.57,.08,slate)
   Q([X-.36,y+.41,Z+.41],[X+.36,y+.41,Z+.41],[X+.36,y+.75,Z-.41],[X-.36,y+.75,Z-.41],0x2355a1)
   L([X-.36,y+.58,Z],[X+.36,y+.58,Z],.02,0x9fc2ef)
  }
 }
 function homes(x,z,y,stilt=false){
  for(let i=-1;i<=1;i++)for(let j of [-1,1])house(x+i*1.54,z+j*.95,y,.91+rnd()*.14,stilt)
  for(let i of [-1,1])tree(x+i*1.23,z,y,1.07,true)
 }
 function depot(x,z,y){
  for(let i=-1;i<=1;i++){
   const X=x+i*1.38
   B(X,y,z,1.21,1.01,2.68,cream)
   B(X,y+1.01,z,1.38,.53,2.87,glass,glass,.072,1)
   B(X,y,z,1,.77,2.71,slate)
  }
 }
 function bazaar(x,z,y){
  for(let j of [-1,1])for(let i=-2;i<=2;i++){
   let X=x+i*.88,Z=z+j*.83
   B(X,y,Z,.78,.51,.92,wood)
   for(let a of [-1,1])B(X+a*.29,y+.5,Z,.046,.48,.76,cream)
   for(let k=-1;k<=1;k++)B(X+.29*k,y+.95,Z,.295,.28,1.22,k===0?cream:j<0?teal:clay,cream,.99,.07)
  }
 }
 function depotTanks(x,z,y,c){
  for(let i of [-1,0,1]){
   let X=x+i*1.29
   C(X,y,z,.57,1.72,.57,c,10);C(X,y+1.72,z,.61,.42,.08,cream,10)
   for(let n=0;n<3;n++)C(X,y+.16+n*.63,z,.59,.07,.59,bronze,10)
  }
 }

 function campus(x,z,y,kind){
  const h=['lab','research','college','office'].includes(kind)?2.35:1.32
  for(let i=-1;i<=1;i++){
   const X=x+i*1.22,Z=z+(i?.28:0)
   B(X,y,Z,1.21,h,1.95,cream)
   for(let j=.22;j<h-.18;j+=.47)B(X,y+j,Z,1.04,.26,1.99,night?light:glass,glass,1,1,1)
   B(X,y+h,Z,1.36,.37,2.14,kind==='school'?teal:clay,clay,.75,.18)
  }
  if(kind==='clinic'||kind==='hub'){
   B(x,y+1,z+1.08,.76,.94,.12,cream)
   B(x,y+1.39,z+1.15,.57,.16,.06,0xe83529)
   B(x,y+1.19,z+1.15,.17,.56,.06,0xe83529)
  }
  if(kind==='school'||kind==='college')for(let i of [-1,1])tree(x+i*1.9,z+1.36,y,1.42,true)
  if(kind==='scope'||kind==='dish'||kind==='research'){
   C(x,y+h+.1,z,.82,.57,.61,0xb8edf5)
   L([x,y+h+.47,z],[x+.68,y+h+1.49,z+.4],.26,slate)
   C(x+.68,y+h+1.39,z+.4,.3,.21,.3,0x70dcdf)
  }
 }
 function build(k,x,z,y){
  switch(k){
   case 'market':case 'coop':bazaar(x,z,y);break
   case 'garden':case 'park':grove(x,z,y);F(x,y+.06,z,3.6,.41,cream);break
   case 'marsh':case 'canal':case 'gauge':{
    field(x,z,y,4.8,3.5)
    F(x,y+.1,z,k==='marsh'?2.9:.74,3.8,0x24b4cc)
    for(let i of [-1,1])tree(x+i*1.76,z,y,1.57,true)
    if(k==='gauge')mill(x,z,y,.96)
    break
   }
   case 'silo':case 'tank':case 'store':depotTanks(x,z,y,k==='tank'?glass:k==='silo'?wall:wood);break
   case 'solar':panels(x,z,y);mill(x-1.77,z-1.31,y,.87);break
   case 'plant':case 'bot':case 'reuse':case 'workshop':case 'truck':{
    depot(x,z,y)
    for(let i of [-1,1]){
     const X=x+i*1.25
     if(k==='bot'||k==='workshop'){
      L([X,y+1.45,z],[X+i*.38,y+2.51,z],.2,gold)
      L([X+i*.38,y+2.51,z],[X-i*.68,y+2.84,z],.16,clay)
      C(X-i*.68,y+2.6,z,.14,.31,.11,slate)
     }else C(X,y+1.2,z,.22,k==='truck'?.54:1.53,.155,k==='reuse'?teal:clay)
    }break
   }
   case 'pier':crane(x,z,y,2.82);break
   case 'home':case 'shelter':homes(x,z,y,k==='shelter');break
   case 'court':case 'hall':pagoda(x,z,y,.83);break
   default:campus(x,z,y,k)
  }
 }
 const wall=0xeadbc2
 const relevant=s.builds.filter(k=>civDest[Math.floor(k/3)]===place)
 // Neighbourhoods keep their land use as students add projects.
 function block(i,j){
  state=70672+14477*i+345935*j+74329*place
  let x=1+i*6,z=j===0?.48:-5+(j+1)*6,y=dry
  const front=j===0,bankZ=front?3.86:4.8
  F(x,y+.008,z,5.06,bankZ,choice([0xa1bf6b,0xd7c596,0xa6bb77,0x76a955]))
  if(front&&i===0){
   if(ancient)stone(x,z,y,1)
   else if(port){crane(x-1,z,y,3.21);crane(x+1,z,y,2.78)}
   else if(lake)homes(x,z,y,true)
   else if(river)campus(x,z,y,'clinic')
   else if(rice)bazaar(x,z,y)
   else pagoda(x,z,y,1.11)
   return
  }
  const row=front&&(i===-1||i===1)?(i===-1?0:1):j===-1&&i===0?2:-1
  if(row>=0){
   const project=row===2?undefined:relevant[row]
   if(sub===4){
    // Empty development sites keep the policy simulation independent.
    F(x,y+.031,z,4.89,3.53,0x9eba69)
    const active=plans&(1<<row),tint=active?gold:0x77ffe2
    for(let side of [-1,1]){
     F(x+side*2.38,y+.047,z,.105,3.55,tint,1)
     F(x,y+.048,z+side*1.747,4.85,.102,tint,1)
     for(let d of [-1,1])B(x+side*2.38,y+.04,z+d*1.74,.14,.45,.14,tint,tint,1,1,1)
    }
    if(active)build(surveyKinds[place][row],x,z,y+.05)
    else{
     F(x,y+.08,z,.157,1.11,cream,1)
     F(x,y+.08,z,1.12,.157,cream,1)
    }
    return
   }
   if(project!==undefined){
    build(civKinds[project],x,z,y)
    marks.push([x,y+2.2,z,projects[project][0],project,true,i]);return
   }
  }
  if(j===-1&&i===0){
   if(capital){
    tower(x-1,z,y,1.86,4.61+.022*(wealth-100));tower(x+1.05,z-.23,y,1.47,3.5)
    B(x,y+2.44,z,1.5,.33,.64,0x348cae,cream)
   }
   else if(ancient)grove(x,z,y)
   else if(rice)depotTanks(x,z,y,wall)
   else pagoda(x,z,y,.95)
   return
  }
  if(front&&port&&i<1){
   for(let k=-2;k<=2;k++)for(let a of [-1,1])B(x+k*.82,y+.02,z+a*.87,.76,.54+.43*rnd(),1.54,choice([clay,glass,teal,cream,gold]));return
  }
  if(showConcepts&&innovationBlock(mesh,i,j,x,y,z,place,clip((tech-100)/70,0,1)))return
  if(capital&&i===-2&&j===-1){grove(x,z,y);bazaar(x,z,y);return}
  if(capital&&i===1&&j===-1){
   terrace(x,z,y,4.25,3.45)
   C(x,y+.43,z,1.58,.63,1.45,0xe1aa46,12)
   for(let k=0;k<7;k++)C(x,y+1.05+k*.18,z,1.42-.19*k,.18,1.25-.19*k,k%2?0xd67e2f:gold,12,1)
   for(let k=0;k<4;k++)B(x+1.4*sin(k*PI/2),y+.44,z+1.01*cos(k*PI/2),k%2?1.68:1.13,.63,k%2?1.23:1.45,cream,gold)
   return
  }
  if(ancient&&j===-2&&i>-2&&i<2){
   F(x,y+.019,z,4.9,4.52,0x227f85)
   F(x,y+.043,z,4.25,3.43,0x518647)
   if(i===0)stone(x,z,y+.049,.88)
   else grove(x,z,y+.047,4.04,3.27)
   return
  }
  if(port&&j===-1&&i===-1){depot(x,z,y);return}
  if(lake&&j===-1&&i===1){field(x,z,y,4.81,4.6);return}
  if(river&&j===-2&&i===0){field(x,z,y,4.81,4.6);return}
  if((capital&&j<0||port&&j===-2&&i>0||future>4&&j===-2&&i===-1)&&Math.abs(i)<3){
   for(let k of [-1,1])for(let a of [-1,1]){
    let h=.95+rnd()*(capital&&a<0?4.4:2.47)+(wealth-100)*.018
    if(j===-1)h*=.8
    if(capital&&j===-2&&k===1&&a===-1)h+=1.57
    tower(x+1.18*k,z+1.15*a,y,1.13+rnd()*.74,h)
   }
  }else if(rice&&(i<0||j===-2)||lake&&j===-2||river&&Math.abs(i)===2)field(x,z,y,4.97,bankZ-.08)
  else if(i===-2&&j===-1&&!port)pagoda(x,z,y,.93)
  else if((river||ancient)&&i===1&&j===-1||i===-3&&j===-2)grove(x,z,y)
  else if(tech>112&&i===2&&j===-1)build('solar',x,z,y)
  else if(tech>134&&j===-2&&i===1)campus(x,z,y,'research')
  else if(i===2&&front&&income>104){tower(x-1,z,y,1.57,2.9);tower(x+1,z,y,1.48,2.48)}
  else homes(x,z,y,lake||river&&front)
 }
 for(let j=-2;j<=0;j++)for(let i=-3;i<=2;i++)block(i,j)
 state=88882+place*761
 const road=0x505d69
 for(let z of [-14,-8,-2,3]){
  F(-1,.52,z,36,1.16,0xcac7a9);F(-1,.54,z,36,.84,road)
  for(let i=-18;i<17;i++)F(i,.55,z,.43,.033,0xfdeaaa)
 }
 for(let i=-3;i<=3;i++){
  const x=6*i-2
  F(x,.53,-5.5,1.12,18,0xc7c6ac);F(x,.55,-5.5,.83,18,road)
  for(let j=-14;j<=3;j++)F(x,.56,j,.029,.39,cream)
  for(let z of [-8,-2,3])for(let k=-2;k<=2;k++){
   F(x+.6,.565,z+.137*k,.2,.064,cream)
   F(x+.137*k,.565,z-.6,.067,.2,cream)
  }
 }
 for(let z of [-8,-2,3])for(let x=-17;x<=16;x+=1.55){
  if(Math.abs(((x+32)%6)-3)>2.45)continue
  if(z===3&&(port&&x<4||showConcepts&&Math.abs(x+.7)<3.68))continue
  if(z===3||rnd()>.3)tree(x,z+.72,.49,z===3?1.1+rnd()*.83:.72+rnd()*.63,z===3||rnd()>.58)
  if(Math.floor(x)%3===0){
   L([x,.51,z-.47],[x,1.27,z-.47],.032,iron)
   B(x,1.23,z-.47,.11,.17,.11,light,light,1,1,1)
   lamps.push([x,1.3,z-.47])
  }
 }
 // Wooded ridges, island groves and the opposite bank.
 for(let i=0;i<1050;i++){
  let x=rnd()*64-32,z=rnd()*54-30,y=height(x,z)
  if(x>=-20&&x<=17&&z>-15&&z<5.85||y<.23||Math.abs(x+8)<1&&z<back+5||z>back&&z<back+5&&Math.abs(x)<15)continue
  let r=.55+rnd()*1.32
  if(i%4===0||y<.91)tree(x,z,y,r,y<.91)
  else C(x,y-.38,z,r*.59,r*1.29,r*.24,choice([0x247147,0x448741,0x1d7657,0x5a9941]),5)
 }
 // Follow the terrain into the outer districts. Each contour road connects
 // to a secondary town with homes, a public building and cultivated plots.
 for(let side of [-1,1]){
  const route=n=>{
   let x=side*(16+n*.625),z=-8+Math.sin(n*.235)*.107*n
   return [x,height(x,z)+.12,z]
  }
  for(let i=0;i<30;i++){
   const [x,y,z]=route(i),[a,b,c]=route(i+1)
   Q([x,y,z-.38],[x,y,z+.38],[a,b,c+.38],[a,b,c-.38],road)
   if(i%2===0)L([x,y+.03,z],[a,b+.03,c],.026,cream)
  }
  for(let k=0;k<5;k++){
   const [x,,z]=route(k*3+9)
   for(let dir of [-1,1]){
    const Z=z+dir*2,Y=height(x,Z)
    B(x,Y-1.33,Z,1.85,1.49,1.86,rock,0xcbb974)
    if(!k&&dir===1)mill(x,Z,Y+.16,.87)
    else house(x,Z,Y+.16,1.01)
   }
  }
 }
 state=789+place*803
 if(!port){
  for(let i=-3;i<=3;i++){
   let x=i*4.38,z=back+3.18,y=height(x,z)
   if((rice||ancient)&&i%2===0){field(x,z,y+.23,4.21,3.3);continue}
   for(let k=-1;k<=1;k++){
    const a=x+k*1.37
    if(capital&&i%2===0&&wealth>100)tower(a,z,.46,1.1,1.14+rnd()*1.42)
    else house(a,z,Math.max(.47,height(a,z)-.05),.92,lake||river)
    tree(a+.29,z-1.56,.38,.85+1.03*rnd(),true)
   }
  }
 }
 if(capital||rice||ancient){
  const x=ancient?10:-8,z0=3.51,z1=back+2.3
  for(let i=0;i<24;i++){
   const z=z0+(z1-z0)*(i+.5)/24,y=.54+1.045*sin((i+.5)*PI/24)
   B(x,y-.14,z,1.11,.14,(z1-z0)/24+.06,cream,slate)
   for(let k of [-1,1])B(x+k*.52,y,z,.071,.13,(z1-z0)/24+.027,gold)
  }
  for(let d of [.28,.72]){
   const z=z0+(z1-z0)*d
   for(let k of [-1,1]){
    B(x+k*.56,-.17,z,.15,3.98,.21,wall)
    for(let n=-3;n<=3;n++){
     let f=d+.067*n
     L([x+k*.56,3.5,z],[x+k*.5,.59+1.045*sin(f*PI),z0+(z1-z0)*f],.024,gold)
    }
   }
   B(x,3.39,z,1.21,.13,.16,cream)
  }
 }
 if(port||river||lake){
  for(let i of [-1,1]){
   let x=i*6.8
   B(x,.28,5.4,1.62,.21,4.14,wood,port?slate:0xc39154)
   for(let k of [-1,1])B(x+k*.68,-.2,7,.13,1.03,.14,wood)
   if(port)crane(x,6.1,.51,2.68)
   else if(lake)house(x,6.42,.1,1.18,true)
  }
  if(lake)for(let i=-3;i<=3;i++)house(i*1.57,5.76,.07,.91,true)
 }
 if(tech>117||port)for(let i=0;i<4;i++)mill(-12+3.82*i,-15,.48,1.08)
 marks.push([2.81,1.1,2.28,places[place][1].split(' · ')[0],-2,false,1])
 if(showConcepts){
  if(railCities.includes(place))transit(mesh,35.8,2.58,-8)
  F(0,.579,3.556,33,.292,0x168371)
  for(let i=-16;i<=16;i++)F(i,.585,3.668,.52,.026,seaLight,1)
 }
 const data=mesh.data()
 return {mesh:data,sun:atlasSun(data),turbines,lamps,marks,water:port?0x007fa7:lake?0x267f82:0x158995,back,bank:shore}
}

