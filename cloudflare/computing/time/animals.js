function animal(i,t,data){
 const a=sin(t*3),b=cos(t*3),sw=sin(t*2),gold='ffb749',ink='1b2032',teal='17cfad',cream='ffe4ac',red='e04b34',dark='6a2929'
 if(i===0){
  pose(0,0,0,1,t*.33)
  mesh(red,116,69,(p,j)=>{let v=(j/68-.5)*(PI-.002),l=2.14+.018*cos(j*3+p*8);return [l*cos(v)*cos(p),l*sin(v),l*cos(v)*sin(p)]},(p,j)=>{
   const v=j*.08,k=abs(sin(8*p+3*sin(v*9+p))+cos(15*v+sin(15*p))+sin(9*v+4*p)*.7+.21*cos(j*7+p*24));return k<.28?'ffdf56':k<.54?'ff701a':k<.98?'ba3024':k<1.55?'78313a':'332439'
  })
  for(let j=0;j<22;j++){let v=j*4.13+t*.47;ell(j%3?'9d5547':gold,3.5*sin(v),1.12*cos(v)+.7*sin(v),3*cos(v),.06+.035*(j%4))}
 }else if(i===1||i===2){
  for(let m=0;m<(i===1?6:3);m++){
   let x=[-1.15,1.14,2.84,-2.75,2.94,-2.64][m],y=[.34,-.32,1.56,1.46,-1.45,-1.66][m]
   pose(x+.24*sin(t+m),y+.21*cos(t+m),.6*sin(m),m<2?1:.49,m*.63)
   if(i===1){
    const co=m%2?'16cebd':'ec6097'
    const u=1.12+.43*tanhSplit(t)
    for(let k of [-1,1]){
     ell(co,.69*k*u,.26*k*u,0,.82,.67,.67,.39)
     for(let j=0;j<21;j++){let p=j*T/21;ell(j%3?'ffdb84':'5a2464',k*u*.69+.62*cos(p),k*.26*u+.31*sin(p),.54*cos(p*3),.061)}
    }
    for(let n=0;n<3;n++)tube('ffb584',Array.from({length:24},(_,j)=>[-1-j*.086,.18*n-.46-.043*j+.2*sin(j*.46-4*t+n),.22*cos(j*.41+n),.034-j*.001]),6)
   }else{
    for(let j=0;j<11;j++){let v=j*.44+t;ell(j===4?gold:j%2?teal:'68e586',.34*j-1.84,.56*sin(v)-.27*j,.4*cos(v),.24,.28,.26)}
   }
  }
  if(i===2){pose();for(let j=0;j<23;j++){let y=(j*5.32+t*.52)%5-2;ell('86ecff',3.3*sin(37*j)+.16*sin(t+j),y,1.75,.057+.025*(j%4))}}
 }else if(i===3){
  pose(0,-.12,0,1,.25*t)
  for(let j=0;j<13;j++){
   let x=1.8-j*.34,q=1.4-j*.057,h=.16+.23*cos(.9*x)+.06*sin(j+t*2)
   ell(j%2?'009888':'28c2bc',x,h,0,.32,.37*q,q)
   ell(j%2?'cb5836':gold,x,h+.23*q,0,.26,.28*q,.34*q)
   for(let k of [-1,1]){
    let u=x+.16*sin(t*5+j);link('c05543',[x,h,0],[u,h-.33,k*q],.076);link(gold,[u,h-.33,k*q],[u-.13,h-.64,k*(q+.25)],.066,.022)
   }
  }
  ell('40c3b5',1.76,.11,0,.89,.72,1.43)
  for(let k of [-1,1]){
   eye(2.12,.59,k*.78,.24,k)
   tube(gold,Array.from({length:16},(_,j)=>[2.2+j*.105,.06+.055*j+.19*sin(t*2+j*.31),k*(.48+.08*j),.065-j*.0037]))
  }
 }else if(i===4){
  pose(-.36,.08+sw*.23,0,1.09,.1*b)
  tube('ffedba',Array.from({length:36},(_,j)=>[-2.95+j*.112,.14-j*.01,0,.024+j*.023]),24,(p,j)=>j%5<2?'bb5241':cream)
  ell('f48938',1.06,-.19,0,.69,.72,.73)
  for(let k of [-1,1])eye(1.28,.01,k*.63,.23,k)
  for(let j=0;j<10;j++){
   let p=j*T/10
   tube(j%2?'f17850':gold,Array.from({length:14},(_,n)=>[1.4+n*.12,.55*cos(p)-.3+.34*sin(n*.47+t*2+p)-n*.041,.59*sin(p)+.18*cos(t*2+n*.28),.102-n*.006]),9)
  }
 }else if(i===5||i===6){
  const co=i===5?'19bfde':'807de0'
  pose(0,.16*sin(t*2),0,1,sw*.2)
  tube(co,[[-2.46,0,a*.45,.19],[-1.62,0,a*.14,.44,.23],[-1,.03,0,.9,.46],[.42,0,0,1.26,.76],[1.34,.03,0,1.09,.67],[2.06,0,0,.78,.52],[2.68,-.21,0,.21,.15],[2.7,-.2,0,.01]],32,(p,j)=>cos(p)<-.56?cream:j===2||j===4?'185085':co)
  for(let k of [-1,1]){
   tube('ff9641',[[-2.12,0,.4*a,.25,.08],[-2.82,k*.66,.7*a,.49,.14],[-3.41,k*1.35,.92*a,.04]])
   tube(gold,[[.87,-.17,k*.44,.26],[.32,-.46,k*1,.38,.14],[-.34,-.67+b*.33,k*1.62,.03]])
   eye(1.69,.24,k*.52,.223,k)
   for(let j=0;j<9;j++)ell('87f7d6',-.87+(j%5)*.36,.21+floor(j/5)*.26,k*(.514+(j%5)*.042),.074)
  }
  tube(red,[[-1.5,.57,0,.04],[-.87,1.09,0,.4,.09],[.13,1.27,0,.43,.1],[.48,1,0,.02]])
  ell(ink,2.54,-.29,0,.17,.046,.27);ell(cream,2.13,-.5,0,.53,.14,.39,.27)
 }else if(i<=14){
  const dino=i===9,sau=i===10,horn=i===11,fur=i>=12,tree=i>=13,tusk=i===8
  const co=['409076','d38356','e86b3a','149e9d','d37b3e','bd663e','995438','714644'][i-7],skin=fur?'ffd098':cream
  let v=t*3.35,y=(i===7?-.94:sau?-.24:horn?-.64:dino?-.13:tree?-.03:-.79)+.045*cos(v*2)
  shadow(0,-2,0,3.53)
  const len=tree?.95:sau?1.55:1.71
  ell(co,0,y,0,len,tree?.99:sau||horn?.96:.73,.71,tree?.68:dino?.16:0)
  if(!tree)ell(skin,.2,y-.31,0,len*.84,.48,.61)
  if(i!==14)tube(co,Array.from({length:18},(_,j)=>[-.53-j*(fur?.167:.196),y+.04*j+(fur?1.12*sin(j*.31-1.42)+.95:0)+.1*sin(t+j*.34),sin(t*2+j*.13)*j*.047,max(.025,(fur?.13:.56)*(1-j*.055))]))
  if(!fur&&!horn)for(let j=0;j<8;j++)ell(i===7?gold:'266472',j*.32-1.32,y+.48+.2*sin(j*.43),0,.16,.21,.51)
  for(let k of [-1,1])for(let f of [-1,1]){
   let o=f*k,u=sin(v)*o,h=max(0,cos(v)*o),x=f*(tree?.47:sau?.93:1),z=k*(i===7?.69:.47)
   let start=[x,y-.09,z],mid=[x+.29*u-.22*f,mix(y,-1.92,.52)+.14*h,z*1.16],foot=[x+.45*u,-1.87+.27*h,z*1.34]
   if(i===7){mid[2]=k*1.52;foot[2]=k*1.7}
   if(tree&&f===1){start=[.43,y+.41,z];mid=[.69+u*.32,y-.42,z*1.34];foot=[.92+u*.53,-1.8+h*.41,z*1.25]}
   if(dino&&f===1){mid=[1.42,y-.53,z];foot=[1.84,y-.54+.12*u,z]}
   if(dino&&f===-1){start[0]=-.58;mid[0]=.04+u*.22;foot[0]=-.56+.61*u}
   const r=sau||horn?.36:i===7||dino&&f===1?.13:tree?.19:.27
   link(co,start,mid,r*1.22,r);link(co,mid,foot,r,r*.74)
   ell(fur?dark:co,foot[0]+.09,foot[1],foot[2],r*1.22,r*.61,r*.97)
   for(let j=-1;j<2;j++)ell(skin,foot[0]+r*1.29,foot[1]-.05,foot[2]+j*r*.53,r*.38,.066,.061)
  }
  let x=sau?2.64:tree?1.01:2.02,h=y+(sau?2.12+.17*sw:dino?1.38:tree?1.14:tusk?-.11:.23)+.07*a
  tube(co,[[.42,y,0,.64],[1.28,mix(y,h,.29),0,sau?.54:.5],[mix(x,1,.59),mix(y,h,.72),0,.37],[x,h,0,.29]],18)
  let r=sau?.45:tree||horn?.81:.61
  ell(co,x,h,0,r*1.14,r,r)
  ell(fur?skin:co,x+.71*r,h-.14,0,.89*r,.55*r,.72*r)
  ell(skin,x+.71*r,h-.45*r,0,.81*r,.31*r,.69*r)
  if(fur){ell(ink,x+1.51*r,h-.12,0,.18,.118,.2);if(tree)ell(skin,x+.44*r,h,0,.67,.68,.69)}
  if(tusk){ell(skin,x+.51,h-.17,0,.61,.43,.56);ell('634050',x+1.03,h-.13,0,.19,.26,.37)}
  if(horn){ell('b64530',x-.38,h+.58,0,.21,1.13,1.26,.42);tube(cream,[[x+.95,h,0,.16],[x+1.21,h+.61,0,.01]])}
  if(horn)for(let q=-4;q<=4;q++)ell(gold,x-.64,h+.61+.96*cos(q*.31),1.09*sin(q*.31),.17,.17,.17)
  if(dino)ell('97503a',x+.63,h-.22,0,.42,.115,.369)
  if(i===7)for(let v=0;v<10;v++)ell('fbd066',v*.26-1.21,y+.31*sin(v*.89),.6,.06)
  for(let k of [-1,1]){
   if(horn)tube(cream,[[x+.14,h+.49,k*.38,.24],[x+.63,h+1,k*.46,.15],[x+1.17,h+1.45,k*.54,.008]])
   if(fur){ell(co,x-.38,h+.51,k*.54,.29,.3,.16);ell('ef8674',x-.34,h+.51,k*.64,.184,.2,.09)}
   if(tusk)tube(cream,[[x+.71,h-.19,k*.4,.13],[x+.72,h-.67,k*.44,.018]])
   eye(x+r*.61,h+.149,k*r*.83,r*(tree?.234:.22),k)
  }
 }else if(i<=20){
  const group=i===19?2:i===20?3:1
  for(let j=0;j<group;j++)person(i===19?17+j:i,t+j*1.8,(j-(group-1)/2)*2.04,j,group)
 }else moths(t,data)
}
function tanhSplit(t){return Math.tanh(3*(t%5-2))}
function person(i,t,x,j,group){
 const early=i===15,heavy=i===17,now=i===20,archaic=i===16
 const skin=early?'985b39':heavy?'df9360':now?['9e5135','e49c67','be734c'][j]:'b76944'
 const hair=heavy?'713524':'301b26',shirt=now?['008c91','ec6e47','317bd3'][j]:heavy?'814534':early?'58302a':archaic?'89412e':'a33c34'
 const trouser=now?'28335a':early?'57302b':heavy?'573322':'603535'
 const scale=group>1?.88:1,v=t*3.35,u=.061*cos(v*2),hip=(early?-.54:heavy?-.24:-.09)+u,shoulder=hip+(early?1.48:1.52),lean=early?.34:heavy?.18:.06,wide=heavy?.49:early?.35:.394
 const gear=heavy||now?shirt:skin
 shadow(x,-2.18,0,1.1)
 pose(x,-2.16*(1-scale),0,scale,group===1?-.47:j===0?-.38:j===1?-1.95:-1.23)
 for(let k of [-1,1]){
  let swing=-k*sin(v),lift=max(0,k*cos(v)),p=[0,hip,k*.224],f=[swing*.654,-1.98+.36*lift,k*.225]
  const mid=[(p[0]+f[0])*.5+.17+.38*lift,(p[1]+f[1])*.5+.15*lift,k*.23]
  link(trouser,p,mid,wide*.55,.158);link(heavy||now?trouser:skin,mid,f,.162,.092)
  ell(heavy||now?trouser:skin,mix(mid[0],f[0],.33)-.055,mix(mid[1],f[1],.33),f[2],.148,.26,.14,swing*.23)
  ell(heavy||now?hair:skin,f[0]+.116,f[1]-.065,f[2],.265,.112,.135,-.42*lift)
  const arm=early?1.83:heavy?1.31:1.52,d=-swing*(early?.42:.61)
  const top=[lean,shoulder-.08,k*(wide+.07)],elbow=[lean+d*.58-.12,shoulder-arm*.51+.13*abs(d),k*(wide+.18)],hand=[lean+d+.16,shoulder-arm+.47*abs(d),k*(wide+.21)]
  link(shirt,top,elbow,wide*.41,.122);link(gear,elbow,hand,.134,.079)
  ell(skin,...hand,.109,.175,.095,d*.45)
  ell(skin,hand[0]+.08,hand[1]+.025,hand[2],.056,.088,.068)
 }
 ell(trouser,0,hip,0,.36,.31,.47)
 tube(shirt,[[0,hip-.07,0,.39,.51],[.018,hip+.33,0,.32,.39],[lean*.6,hip+.72,0,.312,wide+.02],[lean,shoulder-.27,0,.38,wide+.125],[lean,shoulder,0,.28,wide+.05],[lean,shoulder+.12,0,.169,.19]],24)
 if(!early)tube(now?'ffbc47':'e1883e',[[lean*.2,hip+.14,0,.4,.509],[lean*.22,hip+.23,0,.39,.49]],18)
 link(skin,[lean,shoulder,0],[lean+.12,shoulder+.32,0],.2)
 let a=lean+(early?.32:heavy?.22:.155),b=shoulder+.50,r=early?.35:.372
 ell(skin,a,b,0,r,early?.365:.424,.336)
 ell(skin,a+.155,b-.114,0,.245,.29,.274)
 ell(skin,a+(early?.36:.23),b-.205,0,early?.208:.15,.162,.22)
 ell(skin,a+.4,b-.074,0,heavy?.135:.092,.116,.087,-.36)
 ell(hair,a-.091,b+.144,0,.37,.34,.365,.29)
 ell(hair,a-.226,b-.028,0,.192,.318,.34)
 if(heavy||archaic)ell(hair,a+.192,b-.341,0,.233,.128,.26,.1)
 if(now&&j===1)ell(hair,a-.34,b+.12,0,.23,.254,.215)
 if(!early){
  tube(now?'ffdc89':heavy?'d58a55':'f3ac58',[[lean,shoulder-.081,0,.31,wide+.07],[lean+.022,shoulder+.044,0,.255,wide]] ,24)
  for(let k=0;k<4;k++)ell('ffcf87',lean+.326-.01*k,shoulder-.28-k*.13,0,.039)
 }
 for(let k of [-1,1]){
  ell(skin,a-.04,b-.026,k*.326,.074,.105,.055)
  ell('fff3d4',a+.342,b+.004,k*.152,.035,.04,.055)
  ell('241623',a+.365,b+.006,k*.161,.023,.033,.036)
  ell(hair,a+.315,b+.077,k*.174,.066,early||heavy?.047:.026,.107)
 }
 ell('622a29',a+(early?.55:.377),b-.238,0,.018,.019,.101)
}
function moths(t,{pale,gen,mode}){
 for(let i=0;i<12;i++){
 let light=lightWing(i,pale,gen),co=light?'ffe4aa':'284161',accent=light?'a9501b':'5fe4cd'
 let x=i%4*2.13-3.18,y=1.63-floor(i/4)*1.63
 pose(x+.09*sin(i+t),y+.09*sin(2*t+i),.24*sin(i*16+t),.725,.17*cos(t+i))
 for(let k of [-1,1]){
  let p=.4+.37*sin(5*t+i),s=k*cos(p),h=sin(p)
  
  for(let a of [-1,1]){
   const Y=a===1?.43:-.54,len=a===1?1.19:.84
   mesh(co,16,11,(v,j)=>{let d=j*.1*len,r=.39*sin(j*.31)**.6+.016;return [d*s,Y*d+.04+r*cos(v),d*h+.075*sin(v)]},(v,j)=>j===8||j===3?accent:co)
   ell(accent,.61*len*s,Y*.66,.61*len*h+.076,.126,.124,.045);ell(light?'fff2b1':'f7b137',.61*len*s,Y*.66,.61*len*h+.112,.065)
  }
  link('402537',[0,.23,.03],[.17*k,.61,.06],.018)
 }
 ell('46213a',0,0,0,.117,.48,.12);ell('2b162e',0,.34,.016,.126)
 }
}
