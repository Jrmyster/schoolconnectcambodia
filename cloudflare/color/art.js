// Inline decorative linework, sized in CSS so the same art stays sharp at any pixel density.
function ink(w,h,s){return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+s+'</svg>')+'")'}
function repeat(n,fn){return Array.from({length:n},(_,i)=>fn(i)).join('')}
function thread(seed){
 const t=seed%4
 const mark=['M-4 0L0 -4 4 0 0 4Z','M0 -4V4M-4 0H4','M-4 0H4M0 -4V4M-2 -2L2 2M2 -2L-2 2','M-3 -3H3V3H-3Z'][t]
 return ink(62,62,'<g fill="none" stroke="#f2dfff" stroke-opacity=".08"><path d="M0 31L31 0 62 31 31 62Z" stroke-opacity=".042"/><path d="'+mark+'" transform="translate(31 31)"/><circle r="1.3" cx="1" cy="1"/></g>')
}
function artwork(kind,seed,h,b,c){
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const F=n=>Math.round(n*10)/10,pi=Math.PI,S=Math.sin,C=Math.cos
 const color=(v,l=78)=>'hsl('+v+',96%,'+l+'%)'
 const gold='#ffe19b',ice='#eafaff',hi=color(c,71),mid=color(b+14),cool=color(h-42,75),dark=color(h,19)
 const path=(d,k=ice,w=1,opacity=1,fill='none')=>'<path d="'+d+'" stroke="'+k+'" stroke-width="'+w+'" fill="'+fill+'" opacity="'+opacity+'"/>'
 const line=(x,y,u,v,k,w,a)=>path('M'+[x,y]+'L'+[u,v],k,w,a)
 const circle=(x,y,r,k,a=1,stroke='none',sw=1)=>'<circle cx="'+F(x)+'" cy="'+F(y)+'" r="'+r+'" fill="'+k+'" stroke="'+stroke+'" stroke-width="'+sw+'" opacity="'+a+'"/>'
 const group=(t,s,a=1)=>'<g transform="'+t+'" opacity="'+a+'">'+s+'</g>'
 const move=(x,y,s,a=1)=>group('translate('+F(x)+' '+F(y)+')',s,a)
 const rot=(v,s)=>group('rotate('+F(v)+')',s)
 const oval=(rx,ry,k,w,op)=>'<ellipse rx="'+rx+'" ry="'+ry+'" stroke="'+k+'" stroke-width="'+w+'" fill="none" opacity="'+op+'"/>'
 const poly=(n,r,z=0)=>'M'+repeat(n,i=>(i?'L':'')+F(r*C(i*2*pi/n+z))+','+F(r*S(i*2*pi/n+z)))+'Z'
 const url=k=>'url(#'+k+')',pale=url('a'),rose=url('b'),glow=url('g')
 const orb=(x,y,r,t=0)=>circle(x,y,r*2.85,glow,.73)+circle(x,y,r,url('o'+t),1,'#ffffff88',.65)
 const star=(x,y,r)=>move(x,y,group('scale('+r+')',path('M0 -1 Q.06 -.06 1 0 Q.06 .06 0 1 Q-.06 .06 -1 0 Q-.06 -.06 0 -1Z','none',0,1,gold)))
 const curve=(f,n=48)=>'M'+repeat(n+1,i=>{const q=f(i/n);return(i?'L':'')+F(q[0])+','+F(q[1])})
 const grad=(id,start,end,rad=false)=>rad?'<radialGradient id="'+id+'" cx=".32" cy=".26" r=".8"><stop stop-color="white"/><stop offset=".34" stop-color="'+start+'"/><stop offset=".78" stop-color="'+end+'"/><stop offset="1" stop-color="'+dark+'"/></radialGradient>':'<linearGradient id="'+id+'" x2="1" y2="1"><stop stop-color="'+start+'"/><stop offset="1" stop-color="'+end+'"/></linearGradient>'
 let defs='<defs>'+grad('a',gold,hi)+grad('b',mid,cool)+grad('o0',gold,color(c,55),true)+grad('o1',ice,color(h-32,61),true)+grad('o2',mid,color(b+28,55),true)+
 '<radialGradient id="g"><stop stop-color="'+mid+'" stop-opacity=".85"/><stop offset="1" stop-color="'+mid+'" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="fade"><stop stop-color="black"/><stop offset=".28" stop-color="black"/><stop offset=".57" stop-color="white"/></linearGradient><linearGradient id="veil" x1="0" y1="0" x2="0" y2="1"><stop stop-color="black"/><stop offset=".12" stop-color="white"/><stop offset=".78" stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient><mask id="trim"><rect width="720" height="240" fill="url(#veil)"/></mask><mask id="soft"><rect width="720" height="240" fill="url(#fade)"/></mask></defs>'
 const theta=F(-14+28*rnd()),cx=F(471+72*rnd()),cy=F(96+25*rnd())
 let s=circle(cx,cy,197,glow,.55)
 const ribbon=F(32+104*rnd())
 s+=repeat(16,i=>path('M-36 '+(175+i*4)+' C200 '+(ribbon-95+i*7)+' 270 '+(280+i*6)+' 451 '+(146+i*5)+' S620 '+(ribbon+i*6)+' 812 '+(26+i*3),i%5===0?gold:mid,i%5===0?1.3:.75,.24))
 s+=repeat(77,i=>{const x=rnd()*720,y=rnd()*233;return i%12?circle(x,y,F(.37+rnd()*1.43),i%3?ice:gold,F(.18+rnd()*.52)):star(x,y,F(2+3*rnd()))})
 const rays=repeat(48,i=>rot(i*7.5,line(0,-98,0,i%4?-102:-108,ice,1,.53)))
 const dish=circle(0,0,91,'none',.36,ice)+circle(0,0,96,'none',.45,gold)+rays
 const orbit=(a,r=156)=>rot(a,oval(r,r*.27,ice,1.25,.77)+orb(r,0,6,1))
 const leaf=path('M0 0 Q-39 -30 0 -76 Q37 -29 0 0Z',gold,1.45,.88,rose)+path('M0 0V-66M0 -21L-12 -38M0 -34L13 -53',ice,1.2,.9)
 const figure=(x,y,r,k)=>move(x,y,circle(0,-15,r*.57,k)+path('M-'+r+' '+r+' Q-'+r+' -3 0 -3 Q'+r+' -3 '+r+' '+r+'Z',k,1,1,k))
 let a=''
 if(kind==='motion'||kind==='bond'){
  if(kind==='motion'){
   a+=repeat(3,i=>rot(-19+i*29,oval(168+i*25,39+i*7,i===1?gold:ice,i===1?2:1.2,.69)+orb(-168-i*25,0,6+i*3,2-i)))
   a+=repeat(12,i=>{let x=F(rnd()*366-184),y=F(rnd()*165-82),r=F(4+rnd()*9);return line(x-29,y+9,x,y,i%2?mid:ice,1.8,.72)+orb(x,y,r,i%3)})
   a+=orb(-63,24,21,1)+orb(100,-39,16,2)+orb(32,-12,30,0)
  }else{
   let pts=[[0,0,29],[-85,-27,23],[69,-63,19],[92,30,17],[-16,63,13],[-143,16,13],[153,0,10]]
   a+=orbit(-17,182)+[[0,1],[0,2],[0,3],[0,4],[1,5],[3,6]].map(([i,j])=>line(...pts[i].slice(0,2),...pts[j].slice(0,2),ice,6,.8)).join('')+pts.map(([x,y,r],i)=>orb(x,y,r,i%3)).join('')
  }
 }else if(kind==='carbon'){
  a=rot(-14,repeat(8,i=>{let x=(i%4-1.5)*82+(i<4?-20:21),y=i<4?-35:36;return move(x,y,path(poly(6,47,pi/6),i%2?ice:gold,2,.82)+circle(0,0,26,'none',.42,gold,1.3)+orb(0,-47,8,i%3))}))
 }else if(['peaks','sound','wave','pulse','tide'].includes(kind)){
  a=dish+repeat(12,j=>{let f=t=>{let x=t*420-210,y
   if(kind==='pulse')y=27*Math.sin(14*t)*Math.exp(-((t-.33)**2)*200)-82*Math.exp(-((t-.5)**2)*1300)+52*Math.exp(-((t-.54)**2)*1300)-25*Math.exp(-((t-.7)**2)*370)
   else if(kind==='peaks')y=38-104*Math.exp(-((t-.36)**2)*830)-60*Math.exp(-((t-.61)**2)*170)-86*Math.exp(-((t-.73)**2)*660)
   else y=54*S(4*pi*t+j*.13)*Math.pow(S(pi*t),.65)
   return [x,y+j*3-17]}
   return path(curve(f,104),j%4?rose:gold,j%4?1.3:2,j%4?.59:.95)})
  if(kind==='sound')a+=repeat(35,i=>line((i-17)*9,66,(i-17)*9,67-35*Math.abs(S(i*1.96)),ice,3,.36))
 }else if(kind==='dna'){
  const phase=rnd()*3,pt=(i,d)=>[(i-22)*9,42*S(i*.30+phase+d*pi)]
  a=rot(-14,repeat(45,i=>line(...pt(i,0),...pt(i,1),i%3===0?gold:ice,2,.67))+[0,1].map(d=>path(curve(t=>pt(44*t,d),74),d?gold:cool,4)+repeat(23,i=>orb(...pt(i*2,d),4,d))).join(''))
 }else if(kind==='chip'||kind==='city'){
  a=repeat(18,i=>{let y=(i%9-4)*13,z=i<9?-1:1,l=F(135+60*rnd());return path('M'+z*46+' '+y+'h'+z*28+'l'+z*33+' '+F(y*.43)+'H'+z*l,i%3===0?gold:cool,1.8,.86)+orb(z*l,y*1.43,4,i%3)})
  if(kind==='chip')a+=rot(-7,repeat(3,i=>path(poly(4,91-23*i,pi/4),i===0?gold:ice,2,.95,i===1?rose:dark))+repeat(4,i=>rot(90*i,repeat(7,j=>line((j-3)*13,-64,(j-3)*13,-77,gold,4))))+path('M-11 -11L-23 0 -11 11 M11 -11L23 0 11 11 M5 -16L-5 16',gold,3))
  else a+=repeat(12,i=>{let k=i-6,r=F(45+rnd()*94);return move(k*21,68,path('M0 0v-'+r+'h17V0Z',ice,1,.94,dark)+repeat(5,j=>line(4,6-r+j*7,12,6-r+j*7,j%3?cool:gold,2)))})
 }else if(kind==='prism'){
  a=path('M-225 38L-36 0',ice,5)+path(poly(3,84,-pi/2),ice,2,.87,rose)+path('M-36 0L39 5',ice,4)
  a+=['#ff626e','#ffa348','#fff887','#7cffaf','#7adfff','#967dfa','#fd91ff'].map((k,i)=>line(39,5+i*1.4,225,-35+i*19,k,5,.95)).join('')
 }else if(kind==='sprig'){
  a=rot(20,path('M0 99Q8 -26 0 -42',gold,4)+move(0,-28,rot(-5,leaf))+repeat(6,i=>move(3,12+Math.floor(i/2)*32,rot(i%2?58:-58,group('scale(1.1)',leaf)))))
 }else if(kind==='graph'){
  a=repeat(13,i=>line(i*20-120,-84,i*20-120,84,ice,1,.2))+repeat(9,i=>line(-120,i*20-80,120,i*20-80,ice,1,.2))
  a+=line(-146,0,146,0,ice,1.7)+line(0,-90,0,90,ice,1.7)+path(curve(t=>[(t-.5)*280,69*S(2*pi*t)]),gold,3)+path('M-78 -80Q0 205 78 -80',cool,3)+orb(0,0,6,0)
 }else if(kind==='abacus'){
  a=rot(-4,path('M-110 -76H110V76H-110Z',gold,6,.92,dark)+repeat(5,i=>move(0,i*28-56,line(-107,0,107,0,ice,2)+repeat(8,j=>orb(j*21+(j<(i*3+1)%7?-91:-54),0,10,i%3)))))
 }else if(kind==='network'){
  let prev=[]
  a=repeat(5,i=>{let n=[2,4,5,3,2][i],pts=Array.from({length:n},(_,j)=>[(i-2)*71,(j-(n-1)/2)*35])
   let net=pts.map(([x,y])=>prev.map(q=>line(...q,x,y,cool,1.6,.78)).join('')).join('')
   prev=pts;return net+pts.map(([x,y])=>orb(x,y,i===2?11:9,i%3)).join('')})
 }else if(kind==='pen'){
  a=dish+rot(42,path('M-19 -64V60L0 99L19 60V-64Q0 -103 -19 -64Z',gold,2,.97,pale)+path('M-18 -46H18M-18 60H18M0 -45V60',dark,3)+path('M-7 84L0 99L7 84Z',dark,1,1,dark))
 }else if(kind==='balance'){
  a=dish+path('M0 -76V69M-47 72H47 M-110 -44H110',gold,5)+[-1,1].map(q=>move(q*99,-44,path('M0 0L-47 90H47Z',ice,1.8)+path('M-47 90Q0 151 47 90Z',gold,2,1,rose))).join('')+orb(0,-44,12,0)
 }else if(kind==='film'){
  a=rot(-12,path('M-132 -42H132V72H-132Z',ice,2,1,dark)+path('M-132 -42L124 -93L129 -69L-132 -19Z',ice,2,1,dark)+repeat(7,j=>line(-108+j*36,-46-j*7,-121+j*36,-25-j*7,ice,11))+path('M-16 -4L27 21L-16 46Z',gold,2,1,pale))
 }else if(kind==='camera'){
  a=dish+path('M-116 -48H-54L-39 -71H43L58 -48H115V66H-116Z',gold,3,1,dark)+circle(0,5,54,rose)+circle(0,5,41,dark)+circle(0,5,30,'none',1,ice,3)+orb(14,-9,11,1)+circle(86,-28,7,gold)

 }else if(kind==='solids'||kind==='tools'){
  a=dish+repeat(3,i=>move((i-1)*101,i===1?-16:24,group('scale('+(i===1?1:.59)+')',path('M0 -65L58 -32 0 0 -58 -32Z',ice,2,.94,rose)+path('M0 0L58 -32V31L0 66Z',ice,2,.94,dark)+path('M0 0L-58 -32V31L0 66Z',ice,2,.94,pale)+path('M0 -65V0M-58 31L0 0 58 31',ice,1,.6))))
 }else if(kind==='gears'){
  const gear=repeat(12,i=>rot(i*30,path('M-9 -50V-65H9V-50',gold,4,.9)))+circle(0,0,48,'none',1,gold,5)+circle(0,0,28,'none',1,cool,6)+circle(0,0,11,ice)
  a=dish+move(-42,-16,rot(theta,gear))+move(62,22,group('scale(.81)',rot(-theta+17,gear)))
 }else if(kind==='orbit'||kind==='stars'){
  a=rot(-19,circle(0,0,82,glow)+circle(0,0,71,'none',.55,ice,1)+orb(0,0,64,2)+oval(162,18,gold,3,.95)+oval(142,14,cool,1.8,.67)+oval(180,24,ice,1,.63)+orb(-146,-10,9,1)+orb(97,20,12,0))+star(166,-52,12)
  if(kind==='stars')a+=path('M-260 31L-186 -18 -154 -55 -110 -53 -83 -85',gold,1.3,.84)+[[-260,31],[-186,-18],[-154,-55],[-110,-53],[-83,-85]].map(([x,y])=>star(x,y,6)).join('')
 }else if(['ridge','weather','fields','temple'].includes(kind)){
  a=circle(21,-18,78,glow)+circle(21,-18,56,pale)+circle(21,-18,66,'none',.6,gold)+repeat(15,i=>line(-136,i*4,154,i*4,mid,1.2,.48))
  a+=repeat(3,j=>path(curve(t=>[t*648-378,36+29*j-48*Math.abs(S(t*7+j*.8))-9*C(t*28+j*.88)-7*S(t*46)],55)+'L270 134H-378Z',j===1?ice:gold,1.1,.89,color(h+j*18,36-j*8)))
  if(kind==='fields')a+=repeat(8,i=>path('M-210 '+(99+i*4)+'Q-85 '+(20+i*9)+' 5 '+(61+i*4)+'T215 '+(37+i*8),i%2?gold:cool,2,.82))
  if(kind==='temple')a+=repeat(5,i=>move((i-2)*43,66,group('scale('+(1.16-Math.abs(i-2)*.18)+')',path('M-28 0V-46L-18 -59H-23L-14 -76H-18L-10 -93H-14L0 -126L14 -93H10L18 -76H14L23 -59H18L28 -46V0Z',gold,1.6,1,dark)+path('M-6 -2V-32Q0 -43 6 -32V-2 M-19 -45H19M-14 -63H14',gold,2))))
  if(kind==='weather')a+=move(-66,-16,circle(0,0,27,ice)+circle(-28,5,20,ice)+circle(29,7,17,ice)+repeat(5,i=>line(i*16-42,37,i*16-52,54,cool,3)))
 }else if(kind==='book'||kind==='arch'){
  a=dish
  if(kind==='book')a+=repeat(2,i=>group('scale('+(i?1:-1)+' 1)',repeat(4,j=>path('M0 58Q37 '+(28-6*j)+' 105 '+(48-8*j)+'V'+(-28-j*9)+'Q40 '+(-42-j*11)+' 0 -25Z',j===0?gold:ice,1.7,1,j===3?rose:dark))+repeat(5,j=>path('M16 '+(j*12-25)+'q28 -21 72 -9',dark,2,.65))))+star(0,-65,13)
  else a+=repeat(5,i=>{const x=91-i*14;return path('M-'+x+' 77V0A'+x+' '+x+' 0 0 1 '+x+' 0V77',i%2?mid:gold,2,.85)})+orb(0,0,20)
 }else if(kind==='people'){
  a=dish+path(poly(6,79),gold,1.4,.85)+repeat(6,i=>{let x=79*C(pi*i/3),y=79*S(pi*i/3);return line(x,y,0,0,ice,1,.5)+circle(x,y,18,dark,1,ice)+figure(x,y+4,9,ice)})+circle(0,0,35,dark,1,hi,2)+figure(0,4,20,gold)
 }else{
  a=dish+repeat(10,i=>rot(i*36,leaf))+repeat(8,i=>rot(22+i*45,group('scale(.65)',leaf)))+orb(0,0,19)
 }
 return ink(720,240,defs+'<g mask="url(#trim)"><g mask="url(#soft)" stroke-linejoin="round" stroke-linecap="round">'+s+move(cx,cy,rot(['fields','temple','weather','ridge','city','book','arch'].includes(kind)?0:theta,a))+'</g></g>')
}
