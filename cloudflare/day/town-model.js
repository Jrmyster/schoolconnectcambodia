// Co-ordinates in model units. Each project and subject owns a distinct site.
const townSites=[
 [-12,-3.35],[-9,-3.35],[-12,-7.5],[-9,-7.5],[-6,4.65],[-3,4.65],
 [3,-7.5],[6,-7.5],[-3,-3.35],[0,-3.35],[9,8.45],[12,8.45],
 [7.5,1.25],[-3,8.45],[-12,8.45],[-12,4.65],[9,-7.5],[3,-3.35],
 [-9,8.45],[12,-7.5],[3,4.65],[6,4.65],[6,-3.35],[9,-3.35],
 [0,4.65],[12,-3.35],[6,8.45],[-9,4.65],
 [-6,8.45],[-14,-7.5],[0,8.45],[0,-7.5],[9,4.65],[3,8.45]]
function townModel(state,simple){
 const out=[]
 let data,seed=82
 const {sin,cos,PI}=Math,tau=PI*2,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const batch=(id=-1,motion=null)=>{data=[];out.push({id,data,motion})}
 const rgb=new Map()
 function tri(a,b,c,col,k=0){
  if(!rgb.has(col))rgb.set(col,[1,3,5].map(j=>parseInt(col.slice(j,j+2),16)/255))
  const [r,g,b1]=rgb.get(col),x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2]
  let nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u
  const n=Math.hypot(nx,ny,nz)||1
  const f=k>=2?1:.76+.29*Math.max(0,(ny-.56*nx+.38*nz)/n)+.06*Math.abs(ny/n)
  for(const pt of [a,b,c])data.push(...pt,r*f,g*f,b1*(f*.83+.17),k)
 }
 function quad(a,b,c,d,col,k=0){tri(a,b,c,col,k);tri(c,d,a,col,k)}
 const cream='#fff1c5',gold='#ffb83f',red='#d1452d',teal='#177b85',glass='#197292',navy='#204460',mint='#60e4cc',white='#f5fcf7',wood='#93553c',grass='#86c957',leaf='#23936c',slate='#496074',sun='#fff38b',lake='#139eb9'
 function block(x,y,z,w,h,d,col,k=0,topW=w,topD=d){
  const ring=(W,Y,D)=>[[x-W/2,Y,z-D/2],[x-W/2,Y,z+D/2],[x+W/2,Y,z+D/2],[x+W/2,Y,z-D/2]]
  const a=ring(w,y,d),b=ring(topW,y+h,topD)
  quad(...b,col,k)
  for(let j=0;j<4;j++){const m=(j+1)%4;quad(a[j],a[m],b[m],b[j],col,k)}
 }
 function tube(x,y,z,r,h,col,rt=r,n=8,k=0){
  const pt=(i,H,R)=>[x+R*cos(i*tau/n),H,z+R*sin(i*tau/n)]
  for(let i=0;i<n;i++){
   const a=pt(i,y,r),b=pt(i+1,y,r),c=pt(i+1,y+h,rt),d=pt(i,y+h,rt)
   quad(b,a,d,c,col,k)
   if(rt)tri([x,y+h,z],c,d,col,k)
  }
 }
 function beam(a,b,r,col,k=0){
  const [x,y,z]=a,[u,v,w]=b
  const dx=u-x,dy=v-y,dz=w-z,len=Math.hypot(dx,dz)
  if(len<.0001){block(x,Math.min(y,v),z,2*r,Math.abs(dy),2*r,col,k);return}
  const l=Math.hypot(len,dy),cx=-dz*r/len,cz=dx*r/len,ox=-dx*dy*r/(l*len),oy=r*len/l,oz=-dz*dy*r/(l*len)
  const ends=([X,Y,Z])=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>[X+cx*i+ox*j,Y+oy*j,Z+cz*i+oz*j])
  const A=ends(a),B=ends(b)
  for(let i=0;i<4;i++){const j=(i+1)%4;quad(A[i],A[j],B[j],B[i],col,k)}
 }
 function tree(x,z,s=1,y=0){
  const c=[leaf,'#52b860','#369e5c','#99c949','#27845b'][Math.floor(rand()*5)]
  block(x,y,z,.085*s,.54*s,.085*s,wood)
  tube(x,y+.34*s,z,.17*s,.32*s,c,.34*s,5)
  tube(x,y+.66*s,z,.34*s,.38*s,c,.09*s,5)
 }
 function palm3(x,z,s=1,y=0){
  tube(x,y,z,.075*s,1.25*s,'#8a5d40',.04*s,5)
  for(let i=0;i<7;i++){
   const a=i*tau/7+.35,dx=cos(a)*s,dz=sin(a)*s
   const A=[x,y+1.24*s,z],B=[x+dx*.33-dz*.12,y+1.4*s,z+dz*.33+dx*.12],C=[x+dx*.75,y+(.99+i%3*.13)*s,z+dz*.75],D=[x+dx*.33+dz*.12,y+1.4*s,z+dz*.33-dx*.12]
   tri(A,B,D,'#95ce40');tri(B,C,D,i%2?leaf:'#59ad43')
  }
 }
 function roof(x,y,z,s,c=red){
  block(x,y,z,s*1.1,.07,s*.86,gold)
  block(x,y+.07,z,s*1.08,s*.34,s*.85,c,0,s*.67,.02)
  block(x,y+s*.34+.065,z,s*.76,.052,.068,gold)
  for(const a of [-1,1])for(const b of [-1,1]){
   beam([x+s*.43*a,y+.09,z+s*.405*b],[x+s*.57*a,y+s*.19,z+s*.44*b],s*.02,gold)
   beam([x+s*.34*a,y+s*.35,z],[x+s*.42*a,y+s*.49,z],s*.023,gold)
  }
 }
 function hall3(x,z,s=1.45,style=0,y=.08){
  const h=s*.47
  block(x,y,z,s,.13,s*.76,cream);block(x,y+.13,z,s*.87,h,s*.66,style===2?'#78d9c9':cream)
  for(let j=-1;j<=1;j++)for(const m of [-1,1]){
   block(x+j*s*.246,y+.17,z+m*s*.333,s*.164,h*.85,.035,navy,1)
   if(!simple)block(x+j*s*.246,y+.17,z+m*s*.36,.023,h*.85,.024,gold)
  }
  for(let j=-1.5;j<=1.5;j++)block(x+j*s*.26,y+.13,z+s*.373,.066,h,.066,white)
  roof(x,y+h+.13,z,s,[red,'#ef772c',teal,'#ab3049'][style])
 }
 function spire(x,z,s=1,y=0){
  for(let j=0;j<4;j++)tube(x,y+j*.22*s,z,(.52-j*.084)*s,.23*s,j%2?gold:cream,(.39-j*.075)*s,8)
  tube(x,y+.87*s,z,.19*s,.85*s,gold,.018,8)
 }
 function highrise(x,z,w,floors,c=glass,y=.08){
  block(x,y,z,w+.15,.18,w+.15,cream)
  for(let j=0;j<floors;j++){
   const f=y+.18+j*.36,r=w*(j>floors*.7?.84:1)
   block(x,f,z,r,.32,r,c,j%4===1?1:0)
   block(x,f+.31,z,r+.09,.055,r+.09,j%4===3?mint:white)
   if(!simple)for(const m of [-1,1])block(x+m*r*.43,f,z,.045,.32,r+.05,cream)
  }
  const h=y+.18+floors*.36
  block(x,h,z,w*.82,.08,w*.82,grass)
  block(x-.15,h+.06,z,w*.35,.25,w*.38,white)
  if(floors>6){block(x-.15,h+.31,z,.04,.46,.04,slate);block(x-.15,h+.77,z,.08,.09,.08,sun,3)}
  tree(x+.24,z+.17,.52,h+.08)
 }
 function panel(x,z,y=.15,s=.8){
  block(x,y,z,.09,.32,.09,slate)
  block(x,y+.32,z,s,.06,s*.73,'#203e98')
  for(let j=-1;j<2;j++)block(x+s*j*.32,y+.386,z,.017,.012,s*.72,'#72cef3')
  block(x,y+.386,z,s,.012,.018,mint)
 }
 const solar=(x,z,y)=>{for(let j=0;j<6;j++)panel(x+(j%3-1)*.78,z+(j<3?-.35:.35),y,.72)}
 function pools(x,z){
  for(const j of [-1,1]){
   tube(x+.58*j,.08,z,.53,.4,white,.53,12)
   tube(x+.58*j,.48,z,.46,.03,lake,.46,12,2)
  }
 }
 function rice(x,z){
  for(let j=-2;j<=2;j++){
   block(x,.08,z+j*.47,2.45,.08,.45,j%2?'#cece48':'#acd946')
   block(x,.16,z+j*.47,2.28,.05,.08,'#769e25')
  }
  hall3(x+.69,z-.69,.76,0,.2)
 }
 function lamp(x,z){
  block(x,.1,z,.045,.89,.045,navy)
  tube(x,.99,z,.11,.18,sun,.13,6,3);tube(x,1.17,z,.17,.12,red,.01,6)
 }
 function dish(x,z,s=1,y=0){
  tube(x,y,z,.36*s,.72*s,white,.32*s,9)
  tube(x,y+.72*s,z,.13*s,.34*s,'#74c8dc',.6*s,12)
  tube(x,y+1.06*s,z,.56*s,.05,navy,.56*s,12)
  beam([x,y+1.06*s,z],[x+.28*s,y+1.42*s,z],.04,white)
  tube(x+.28*s,y+1.42*s,z,.086,.1,gold)
 }
 function workshop(x,z,c=teal){
  block(x,.1,z,2,.8,1.5,cream)
  for(const j of [-1,0,1]){block(x+j*.59,.1,z+.76,.47,.64,.04,c,1);block(x+j*.59,.9,z,.69,.36,1.63,c,0,.06,1.63)}
 }
 function tower(x,z,s){
  for(let j=0;j<5;j++){
   tube(x,.1+j*.64,z,s*.61,.65,teal,s*.83,10,j%2)
   tube(x,.68+j*.64,z,s*.9,.12,white,s*.9,10)
   tube(x,.8+j*.64,z,s*.89,.09,grass,s*.89,10)
  }
  palm3(x,z,.88,3.46)
 }
 function field(x,z){block(x,.015,z,2.64,.09,2.55,'#ffe4ac',0,2.57,2.48)}
 const river=x=>.62+.84*sin(x*.32)
 function bridge(x,main){
  const mid=.65
  block(x,.28,mid,1.08,.17,11.92,slate)
  for(const j of [-1,1]){
   block(x+.54*j,.39,mid,.07,.15,11.92,cream)
   for(const m of [-1,1]){
    const zz=river(x)+m*1.55
    block(x+.48*j,-.55,zz,.13,main?2.74:1.56,.2,cream)
    if(main){
     block(x+.48*j,2.19,zz,.145,.2,.22,gold)
     for(let l=-3;l<=3;l++)if(l)beam([x+.48*j,2.12,zz],[x+.48*j,.5,zz+l*.47],.018,white)
    }
   }
  }
  for(let j=0;j<15;j++)block(x,.462,j*.78-4.9,.045,.01,.36,cream)
 }
 batch()
 block(0,-1.8,0,30,.65,20,'#124956',0,30.65,20.65)
 block(0,-1.15,0,30.66,.09,20.66,'#49d4bd')
 block(0,-1.06,0,30.62,.56,20.62,'#25768c')
 for(let j=0;j<60;j++){
  const x=-15+j*.5,u=x+.5
  const stripe=(a,b,c,d,y,color,k=0)=>quad([x,y,a],[x,y,b],[u,y,d],[u,y,c],color,k)
  stripe(river(x)-2.1,river(x)+2.1,river(u)-2.1,river(u)+2.1,-.38,lake,2)
  for(const m of [-1,1]){
   const a=river(x)+1.62*m,b=river(u)+1.62*m
   const bank=m===1?[10,a,10,b]:[a,-10,b,-10]
   stripe(bank[1],bank[0],bank[3],bank[2],0,j%4<2?'#87c96b':'#8bcd6e')
   quad([x,0,a],[u,0,b],[u,-.51,b-.28*m],[x,-.51,a-.28*m],'#d5ac68')
   const h=m>0?10:-10
   quad([x,0,h],[x,-.52,h],[u,-.52,h],[u,0,h],'#af7855')
   beam([x,.018,a+.17*m],[u,.018,b+.17*m],.095,'#f2d28a')
   if(j%3===0&&Math.abs(Math.abs(x)-7.5)>.55)palm3(x,a+.32*m,.52+rand()*.34)
  }
  if(j===0||j===59)for(const m of [-1,1]){
   const X=j===0?x:u
   block(X,-.51,(m*10+river(X)+m*1.62)/2,.03,.51,Math.abs(m*10-river(X)-m*1.62),'#b07850')
  }
 }
 for(const z of [-5.35,6.55]){
  block(0,0,z,29.95,.06,1.15,'#d9cfaf')
  block(0,.06,z,29.95,.024,.87,slate)
  for(let j=-19;j<=19;j++)block(.76*j,.084,z,.37,.016,.035,cream)
  for(let j=-4;j<=4;j++){
   tree(j*3-1.33,z-.67,.58)
   if(j%2)lamp(j*3+1.32,z+.63)
  }
 }
 bridge(-7.5,true)
 for(const x of [-7.5,1.5,7.5])for(const [z,d] of [[-5.89,7.75],[6.96,5.95]]){
  block(x,0,z,.83,.09,d,slate)
  for(let j=1;j<d;j++)block(x,.094,z-d/2+j,.034,.01,.29,cream)
 }
 // A temple, riverside houses and an existing commercial centre give every learner a starting point.
 field(-6,-3.35);hall3(-6,-3.35,2,0);roof(-6,1.71,-3.35,1.45);spire(-6,-3.35,.64,2.22)
 for(const a of [-1,1])spire(-6+a,-2.39,.53,.08)
 for(const [x,z] of [[-6,-7.5],[-3,-7.5],[12,4.65]]){
  field(x,z)
  highrise(x-.52,z-.36,1.13,x===-3?11:7)
  highrise(x+.7,z+.41,.86,x===-3?7:4,teal)
  tree(x-.65,z+.8,.8)
 }
 for(let j=0;j<42;j++){
  const x=rand()*29-14.5
  if(Math.abs(x-1.5)>.5)tree(x,-9.52,.72+rand()*.99)
 }
 for(let j=0;j<18;j++){const x=rand()*29-14.5;tree(x,9.78,.52+rand()*.52)}
 for(const x of [-14.2,14.2])for(const z of [-8,-3.3,4.8,8.05])if(!(x<0&&z===-8))hall3(x,z,1.04,rand()<.5?0:2)
 for(const [i,[x,z]] of townSites.entries()){
  if(i===12)continue
  block(x,.003,z,2.67,.034,2.54,i<12?'#9ed478':'#9ace69')
  tree(x-1.12,z-1.1,.7);tree(x+1.08,z+.91,.56)
  if(i<12&&!state.goals[i]){
   if(i===2||i===3)rice(x,z)
   else if(i===0||i===1||i===8||i===9)hall3(x,z,1.16,i%2)
   else{hall3(x-.55,z-.4,.9,2);hall3(x+.52,z+.34,.86,1)}
  }else if(i>=12&&i<28&&!state.scores[i-12]){
   if(i%3===0)tree(x,z,.9)
   else block(x,.04,z,1.72,.02,1.15,'#b8dc86')
  }
 }
 function project(i,x,z,n){
  field(x,z)
  if(n<3){
   // Groundwork and scaffolding, one stage per goal.
   block(x,.11,z,1.92,.12,1.68,'#c69868')
   for(const j of [-1,1])for(const l of [-1,1])block(x+j*.91,.21,z+l*.78,.09,n===2?1.15:.3,.09,gold)
   if(n===2){
    block(x,.23,z,1.78,.52,1.5,cream)
    block(x,.76,z,2,.08,1.69,slate)
    for(const m of [-1,1])beam([x-.91,.78,z+m*.78],[x+.91,1.32,z+m*.78],.033,gold)
   }
   return
  }
  switch(i){
   case 0:block(x,.12,z,2.22,.94,1.64,cream);block(x,.36,z+.83,2,.54,.03,glass,1);solar(x,z,1.06);break
   case 1:hall3(x,z,1.82,2);block(x,.89,z+.85,2.47,.1,.7,'#ff9d5b');for(const m of [-1,1])palm3(x+m,z+.5,1.04);break
   case 2:rice(x,z);block(x,.25,z,2.52,.04,.39,lake,2);block(x-.48,.25,z,.26,.04,2.22,lake,2);break
   case 3:pools(x,z);for(const j of [-1,1]){tube(x+.59*j,.51,z,.49,1.2,teal,.49,12);tube(x+.59*j,1.71,z,.5,.25,white,.12,12)}break
   case 4:for(const a of [-1,1]){block(x+a*.85,.12,z,.11,1.15,.12,slate);block(x+a*.58,.21,z,.67,.28,.5,gold)}block(x,1.27,z,2.32,.15,1.15,teal);panel(x,z,1.43,1.33);break
   case 5:for(const l of [-1,0,1])hall3(x+l*.8,z,.76,l+1);for(let k=-2;k<3;k++)block(x+k*.43,.73,z+.47,.43,.12,.76,k%2?red:cream);break
   case 6:highrise(x,z,1.68,4,'#285d97');dish(x,z,.75,2.08);break
   case 7:dish(x,z,1.64,.11);break
   case 8:hall3(x,z,1.86,0);roof(x,1.69,z,1.41);spire(x,z,.85,2.26);break
   case 9:hall3(x,z,1.47,3);for(let j=-1;j<2;j++){tube(x+j*.48,.12,z+.91,.12,.3,'#de744a',.22);tube(x+j*.48,.42,z+.91,.22,.21,gold,.1)}break
   case 10:workshop(x,z,leaf);for(let j=0;j<3;j++)block(x+(j-1)*.55,.12,z+.97,.45,.4,.43,[teal,gold,grass][j]);break
   case 11:workshop(x,z,navy);arm(x,z,1.2);break
  }
  lamp(x+1.13,z-.89)
  palm3(x-1.12,z+.88,.79)
 }
 function arm(x,z,y){
  tube(x,y,z,.35,.23,slate)
  beam([x,y+.21,z],[x-.42,y+1.02,z],.13,gold)
  beam([x-.42,y+1.02,z],[x+.42,y+1.3,z],.11,gold)
  block(x+.42,y+.94,z,.19,.42,.19,navy)
 }
 function subject(i,x,z,n){
  if(i===0)bridge(x,false)
  else{
   field(x,z)
   switch(i){
    case 1:pools(x,z);block(x,.12,z-.83,1.91,.79,.47,white);panel(x,z-.83,.95,1.4);for(let j=0;j<3;j++)tube(x+.64*j-.64,.94,z-.72,.15,.59,[mint,red,gold][j],.09);break
    case 2:for(let j=0;j<8;j++)tree(x+(j%3-1)*.77,z+(Math.floor(j/3)-1)*.8,1.13+j%3*.44,.11);break
    case 3:workshop(x,z,teal);solar(x,z,1.24);arm(x+.77,z+.67,1.3);break
    case 4:workshop(x,z,'#4683c9');arm(x,z,1.23);break
    case 5:highrise(x,z,1.74,5);block(x,2.11,z,1,.89,.46,white);block(x,2.43,z+.25,.64,.19,.05,red);block(x,2.21,z+.25,.21,.63,.05,red);break
    case 6:tube(x,.11,z,1.18,.06,lake,1.18,12,2);for(let j=0;j<7;j++){const u=x+cos(j)*.73,v=z+sin(j)*.73;tube(u,.17,v,.25,.04,leaf);tube(u,.21,v,.06,.16,'#ff83a6',.14)}break
    case 7:dish(x,z,1.4,.15);break
    case 8:hall3(x,z,1.59,2);for(let j=0;j<8;j++)block(x-.8+j*.22,.16,z+1,.17,.49+(j%3)*.09,.27,[teal,red,gold][j%3]);break
    case 9:highrise(x,z,1.62,3);roof(x,1.35,z,1.95);break
    case 10:for(const j of [-1,0,1])spire(x+j*.83,z,j?1:1.55,.11);break
    case 11:hall3(x,z,2.05,1);break
    case 12:hall3(x,z,1.93,3);spire(x,z,.59,1.78);break
    case 13:rice(x,z);block(x,.16,z+.86,2.28,.06,.18,lake,2);dish(x+.65,z-.51,.56,.18);break
    case 14:workshop(x,z,'#ac5d32');break
    case 15:tower(x,z,1.14);break
   }
  }
  if(n>=3)for(const j of [-1,1])palm3(x+1.04*j,z+(i===0?2.12:1),1.1,.12)
  if(n>=6)for(const m of [-1,1])lamp(x+1.11*m,z-(i===0?2.34:1))
 }
 function policy(i,x,z,n){
  if(i===2){field(x,z);block(x,.12,z,n?1.18:2.1,.64,1.2,n?gold:mint);block(x,.78,z,n?1.32:2.27,.14,1.56,teal);for(const a of [-1,1])lamp(x+1.1*a,z+.85);return}
  field(x,z)
  if(i===0){
   if(!n){for(const j of [-1,1]){block(x+.57*j,.1,z,.98,1,1.62,white);block(x+.57*j,.42,z+.83,.75,.53,.05,glass,1);for(const k of [-1,1])panel(x+.57*j,z+k*.39,1.1,.94)}}
   else{solar(x,z,.15);solar(x,z+.55,.86);block(x-1.1,.1,z-.9,.19,1.73,.19,slate);block(x-1.1,1.61,z-.9,.72,.16,.23,gold)}
  }else if(i===1){
   if(!n){tube(x,.11,z,.94,.06,lake,.94,12,2);palm3(x+.7,z+.65,.8)}
   else{for(const j of [-1,0,1]){block(x+.71*j,.11,z,.34,.09,2.21,lake,2);lamp(x+.71*j,z-.87)}}
  }else if(i===3){
   if(!n){for(const j of [-1,1])hall3(x+j*.57,z,.99,2);dish(x,z-.67,.69,.1)}
   else{highrise(x,z,1.49,9);dish(x,z,.92,3.68)}
  }else if(i===4){
   if(!n){hall3(x,z,1.78,1);for(const j of [-1,0,1])spire(x+j*.52,z+.96,.44,.09)}
   else{tower(x,z,.93);spire(x,z,.78,3.5)}
  }else if(i===5){
   if(!n){workshop(x,z,red);for(const j of [-1,1])tube(x+j*.64,.11,z+.98,.25,.42,slate)}
   else{workshop(x,z,teal);arm(x-.57,z,1.21);arm(x+.57,z,1.21)}
  }
 }
 state.goals.forEach((n,i)=>{if(n){batch(i);project(i,...townSites[i],n)}})
 state.scores.forEach((n,i)=>{if(n){batch(12+i);subject(i,...townSites[12+i],n)}})
 state.policy.forEach((n,i)=>{if(n>=0){batch(28+i);policy(i,...townSites[28+i],n)}})
 const signs=[gold,'#ff7059',white,teal,'#ef729f']
 for(let j=0;j<(simple?4:9);j++){
  const dir=j%2?-1:1,v=1.2+j%3*.36,fast=state.policy[2]===1
  const transit=state.policy[2]>=0&&j<3
  batch(transit?30:-1,t=>[dir*((t*v+2.95*j+6)%28-14),0,(j%3===0?-5.35:6.55)+dir*.21])
  const w=transit?(fast?.68:1.34):.55,c=transit?(fast?'#fa73b0':mint):signs[j%5]
  block(0,.14,0,w,.18,.31,c);block(0,.32,0,w*.81,transit?.22:.13,.29,navy,1)
  block(0,transit?.54:.45,0,w*.74,.035,.28,white)
  for(const m of [-1,1])block(w*.31*m,.092,0,.12,.13,.335,navy)
  block(dir*w*.505,.21,0,.03,.06,.24,sun,3)
 }
 for(let j=0;j<3;j++){
  batch(-1,t=>{let x=(j%2?-1:1)*((t*(.79+j*.25)+j*9+3)%28-14);return [x,-.37+sin(t*2+j)*.026,river(x)+(j%2?-.49:.48)]})
  block(0,0,0,1.3,.2,.4,wood,0,1.78,.5);block(0,.2,0,1.12,.26,.36,cream,1)
  block(0,.46,0,1.26,.12,.51,[red,gold,teal][j],0,1.04,.24)
  for(const a of [-1,1])beam([-1*(j%2?-1:1),.016,a*.18],[-1.6*(j%2?-1:1),.016,a*.36],.025,'#acede6')
 }
 if(state.scores[13]||state.goals[7]===3||state.goals[11]===3||state.policy[3]===1){
  batch(-1,t=>[8*sin(t*.36),3.85+.23*sin(t),3*cos(t*.36)])
  block(0,0,0,.48,.18,.35,white);block(0,-.08,0,.22,.09,.2,navy)
  for(const a of [-1,1])for(const b of [-1,1]){
   beam([0,.05,0],[a*.45,.05,b*.35],.035,navy);tube(a*.45,.1,b*.35,.22,.025,mint,.22,8,3)
  }
 }
 return out.filter(b=>b.data.length)
}
