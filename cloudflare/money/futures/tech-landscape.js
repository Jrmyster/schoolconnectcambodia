// The concept layer is a visual scenario. It never mutates policy or budget data.
let showConcepts=true
const railCities=[0,2,4],wildCities=[2,5],farmCities=[1,3]
function innovationBlock(mesh,i,j,x,y,z,place,progress){
 const {prism:B,flat:F,cone:C}=mesh
 if(i===-1&&j===-1&&(place===0||place===4)){
  B(x,y,z,4.63,.19,4.49,ink,0x447381,.97,.97)
  machine(mesh,8,x+.29,y+.19,z,.93,0)
  for(let k of [-1,1]){
   B(x+2.06,y+.21,z+k*1.37,.112,1,.112,porcelain)
   C(x+2.06,y+1.21,z+k*1.37,.086,.138,.069,seaLight,6,1)
  }
  return true
 }
 if(i===1&&j===-1){
  B(x,y,z,4.62,.16,4.62,ink,0x567b72)
  machine(mesh,10,x-.83,y+.16,z-.66,1.17+.18*progress,0)
  machine(mesh,10,x+1.24,y+.16,z+.72,.826,1)
  for(let k=-2;k<3;k++)B(x-.55+.49*k,y+.16,z+1.51,.41,.25,1.14,0x655939,k%2?0xb1d647:0x5bbd46)
  return true
 }
 if(j===-2&&(i===-1||i===-2)&&wildCities.includes(place)){
  F(x,y+.022,z,5,4.86,0x73ae53)
  for(let a of [-1,1])for(let n=-2;n<3;n++){
   const X=x+n*.85,Z=z+a*(1.69+.28*sin(n*3.7+x))
   C(X,y,Z,.071,.62,.05,0x854d23);C(X,y+.38,Z,.52,.96,.25,n%2?0x067f5a:0x65b549)
  }
  F(x,y+.063,z,5.155,1.57,0xc9b568)
  return true
 }
 return false
}
function transit(m,length,y,z){
 const {prism:B}=m
 B(0,y-.18,z,length,.18,.82,0x315068,0x97b3c0)
 for(let k of [-1,1])B(0,y-.13,z+k*.401,length,.069,.048,seaLight,seaLight,1,1,1)
 for(let i=-length/2+1;i<length/2;i+=3){
  B(i,0,z,.138,y-.15,.135,porcelain)
  B(i,y-.46,z,.17,.312,.192,porcelain,porcelain,1,3.6)
 }
}
function crossing(m,x,y,z,u,scale,engaged,detail=false){
 const {flat:F,prism:B,cone:C}=m
 // The drone signals road traffic. The elephants follow an open corridor.
 const walk=engaged?(detail?Math.min(u*.175,1):u*.087%1):0
 const gate=engaged?coral:seaLight
 for(let s of [-1,1]){
  B(x,y,z+s*.97*scale,.097*scale,1.17*scale,.097*scale,ink)
  C(x,y+1.17*scale,z+s*.97*scale,.158*scale,.171*scale,.153*scale,gate,7,1)
  if(engaged)B(x,y+.56*scale,z+s*1.47*scale,.077*scale,.086*scale,1.05*scale,coral,coral,1,1,1)
 }
 for(let j=-5;j<=5;j++)for(let side of [-1,1]){
  const guide=engaged&&Math.abs(j+2.9-walk*8.88-1.6)<1.32
  F(x+j*.572*scale,y+.048,z+side*.76*scale,(guide?.423:.248)*scale,(guide?.15:.084)*scale,guide?0xfffee1:engaged?seaLight:0xf4be5c,1)
 }
 const X=x+(walk*5.07-1.66)*scale
 const pace=engaged&&(!detail||walk<1)?u*1.61:0
 machine(m,7,X,y+.042,z-.2*scale,scale*.7,pace,false,detail)
 machine(m,7,X-1.5*scale,y+.042,z+.196*scale,scale*.425,pace*1.32,false,detail)
 const dx=x+1.44*scale,dy=y+(2.62+.09*sin(u*2))*scale,dz=z-1.31*scale
 machine(m,1,dx,dy,dz,scale*.7,u,engaged,detail,1,true)
 if(engaged)for(let j=0;j<4;j++){
  const t=(j*.25+u*.63)%1,r=.046*scale
  C(dx-1.44*scale*t,dy-.35*scale-(dy-y-1.64*scale)*t,dz+.34*scale*t,r,r*2,r,seaLight,6,1)
 }
}
function movingCity(m,place,s,tm){
 const pace=clip((s.econ[3]-90)/72,0,1),{flat:F,prism:B}=m
 const roadX=(tm*1.33%32)-16
 // A separated riverfront cycle track, shuttles in the other lanes.
 for(let i=0;i<3;i++)machine(m,5,((roadX+16+i*10.67+15)%32)-16,.59,3.565,.294,tm*1.52,i===1)
 for(let i=0;i<2;i++)machine(m,2,-3.51+i*6+.64*sin(tm*.88),.51,2.36,.465,tm,i===1)
 for(let i=0;i<2+Math.floor(pace*3);i++){
  const a=tm*(.29+i*.012)+i*2.18+.24,x=sin(a)*(8.6+i),z=.76+2.3*cos(a)
  const y=4.83+.46*sin(a*3+1)+i*.34
  machine(m,1,x,y,z,.733,tm+i,i===1)
 }
 if(railCities.includes(place))for(let j=0;j<2;j++)machine(m,9,(tm*3.4+20+j*20)%40-20,2.59,-8,1.08,tm)
 if(farmCities.includes(place))for(let i=0;i<2;i++){
  let a=tm*.511+i*PI,x=-5-6*i+1.15*sin(a)
  machine(m,6,x,.57,-11+.59*(i?1:-1),.716,tm,true,false,cos(a)<0?-1:1)
 }
 if(wildCities.includes(place))crossing(m,-8,.59,-11,tm,1.05,true)
 if(place===3||place===0||place===5||place===4){
  const z=place===3?11.77:place===4?17.29:place===5?10.05:10.48
  for(let j=-1;j<=1;j++){
   const x=1.3+j*3.31,Z=z+.12*sin(j)
   machine(m,3,x,.068+.056*sin(tm*1.32+j)+(atlasRain?.151:0),Z,place===0?.71:.857,tm,atlasRain)
   if(j<1)B(x+1.66,.172,Z,1.17,.102,.57,0x956938)
  }
 }
}
function technologyRoutes(i){
 // Keep the historical markers, town centres and all project plots accessible.
 const a=[[t('Sky train','រថភ្លើងអាកាស'),0,-10.36,1.88,.09,.824],[t('Robot farm','កសិដ្ឋានរ៉ូបូត'),-5,-11.4,2.38,-.41,.65],[t('Wildlife crossing','ផ្លូវសត្វព្រៃឆ្លងកាត់'),-8,-12.05,2.32,.14,.56],[t('Floating homes','ផ្ទះបណ្ដែតទឹក'),1,10.56,2.24,-.27,.58],[t('Fusion study','សិក្សាបន្សំនុយក្លេអ៊ែរ'),-5,-6,2.72,.28,.62],[t('River crossing','ផ្លូវឆ្លងកាត់ទន្លេ'),1,7,1.68,.14,.57]]
 const list=[a[0],a[1],a[2],a[3],a[4],a[2]]
 const r=[list[i],[t('Garden towers','អគារសួន'),7,-6.51,2.08,.39,.56],[t('Smart street','ផ្លូវឆ្លាតវៃ'),-.44,2.44,3.27,.165,.822]]
 if(i===0)r.push(a[4])
 if(i===3)r.push(a[1])
 if(i===0||i===5)r.push([a[3][0],1,9.34,2.28,-.29,.53])
 if(i===4||i===2)r.push(a[0])
 return r
}

