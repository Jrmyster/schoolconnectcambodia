// Production compositor. Run with Node, @napi-rs/canvas and sharp in the art directory.
// --proof writes one still per scene. Otherwise send raw RGBA to the encoder.
const {createCanvas,GlobalFonts,loadImage,Path2D}=require('@napi-rs/canvas')
const fs=require('fs'),sharp=require('sharp'),{once}=require('events')
const rows=JSON.parse(fs.readFileSync('timing.json','utf8'))
const W=1280,H=720,FPS=20,total=rows.at(-1).start+rows.at(-1).length
for(let w of [600,800])GlobalFonts.registerFromPath('Jak'+w+'.ttf','Jak'+w)
const can=createCanvas(W,H),g=can.getContext('2d')
const gold='#ffda81',mint='#72f6da',paper='#fffbeb',rose='#ff967f',pale='#d7e9ff',navy='#091531',T=Math.PI*2
const cap=x=>Math.max(0,Math.min(1,x)),ease=x=>1-(1-cap(x))**3
function txt(s,x,y,size,c=paper,w=800,max=645,align='left'){
 g.font=size+'px Jak'+w;g.fillStyle=c;g.textAlign=align;g.textBaseline='alphabetic'
 g.fillText(s,x,y,max)
}
function box(x,y,w,h,r,c){
 if(w<=0||h<=0)return
 g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
}
function line(x,y,X,Y,w,c){g.lineWidth=w;g.lineCap='round';g.strokeStyle=c;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,T);g.fill()}
function thread(x,y,r,c,a=-Math.PI/2,b=T-Math.PI/2,width=4){
 g.lineWidth=width;g.strokeStyle=c;g.beginPath();g.arc(x,y,r,a,b);g.stroke()
}
function crest(x,y){
 g.save();g.translate(x,y)
 for(let k of [-2,-1,0,1,2]){
  g.save();g.rotate(k*.478)
  g.fillStyle=k===0?gold:k%2?mint:'#ffa671'
  g.fill(new Path2D('M0 6 Q-11 -3 0 -22 Q11 -3 0 6Z'));g.restore()
 }
 line(-11,11,11,11,3,gold)
 g.restore()
}
function enter(t,delay,fn){
 const k=ease((t-delay)*2.31)
 if(!k)return
 g.save();g.globalAlpha*=k;g.translate(0,(1-k)*19);fn();g.restore()
}
function cog(x,y,r,n,angle,tint){
 g.save();g.translate(x,y);g.rotate(angle)
 for(let i=0;i<n;i++){
  g.rotate(T/n)
  box(-r*1.49/n,-1.049*r,r*2.98/n,r*.13,3,tint)
 }
 thread(0,0,r*.923,tint,0,T,.077*r)
 for(let i=0;i<6;i++){
  g.rotate(T/6);line(0,r*.16,0,r*.91,.076*r,tint)
 }
 thread(0,0,r*.746,tint,0,T,2)
 dot(0,0,r*.201,tint);dot(0,0,r*.104,navy);g.restore()
}
const path=require('path')
const names=['A FUTURE CAMBODIA','FROM FARM TO MARKET','THE AUTOMATED WAREHOUSE','WHO GETS THE SAVINGS?','THE PRICE LEVEL','A YEAR OF DEFLATION','BEFORE AUTOMATION','FEWER SHIFTS','YOUR TURN','REAL BUYING POWER','A FIXED PAYMENT','HOUSEHOLDS','FROM SHOPS TO FACTORIES','A FEEDBACK LOOP','WINNERS AND LOSERS','THE TOWN MEETING','THE JOBS QUESTION','SHARED OWNERSHIP','PUBLIC POLICY','TWO POSSIBLE FUTURES','YOUR TOWN']
const themes=[1,0,1,4,7,4,5,1,-1,-1,5,2,2,-1,7,3,6,3,7,-1,3]
const timing=names.map((_,i)=>rows.filter(r=>r.scene===i)),starts=timing.map(s=>s[0].start/10)
const plates=[]
async function prep(){
 const art=await Promise.all(['scenes.webp','../film/art.webp'].map(s=>loadImage(path.join(__dirname,s))))
 for(let j=0;j<8;j++){
  let f=createCanvas(W,H),d=f.getContext('2d')
  d.imageSmoothingQuality='high'
  d.drawImage(art[j>>2],j%2*836+5,(j%4>>1)*470+5,826,460,0,0,W,H)
  if(j===1&&process.argv.includes('--proof'))await sharp(f.toBuffer('image/png')).resize(960,540).webp({quality:83}).toFile('poster.webp')
  let grad=d.createLinearGradient(0,0,W,0),c=['#101b38','#081937','#1c1039','#1a1435','#071d33','#0c1c36','#101537','#181239'][j]
  for(let [k,v] of [[0,'ff'],[.35,'f7'],[.48,'e2'],[.60,'69'],[.80,'00']])grad.addColorStop(k,c+v)
  d.fillStyle=grad;d.fillRect(0,0,W,H)
  let shade=d.createLinearGradient(0,0,0,H)
  for(let [k,v] of [[0,'48'],[.26,'00'],[.64,'00'],[.84,'98'],[1,'fe']])shade.addColorStop(k,'#060c24'+v)
  d.fillStyle=shade;d.fillRect(0,0,W,H);plates.push(f)
 }
 const f=createCanvas(W,H),d=f.getContext('2d'),grad=d.createRadialGradient(845,200,12,900,260,935)
 grad.addColorStop(0,'#205774');grad.addColorStop(.55,'#142650');grad.addColorStop(1,'#0e1031')
 d.fillStyle=grad;d.fillRect(0,0,W,H)
 d.fillStyle='#96ddff0c'
 for(let j=0;j<1280;j+=38)d.fillRect(j,0,1,H)
 for(let j=0;j<720;j+=38)d.fillRect(0,j,W,1)
 plates.push(f)
}
function backdrop(k,s){
 g.drawImage(plates[k<0?8:k],0,0)
 if(k===-1){
  cog(1204,96,177,25,s*.075,'#cd9b5a4a')
  cog(1218,403,128,18,-s*.104,'#73d8b933')
 }else if(k===2||k===5){
  for(let j=0;j<49;j++){
   let x=617+((j*97)%685),y=(j*83+s*(203+j*2))%535
   line(x,y,x-4,y+20,1.25,'#d3eaff59')
  }
 }else for(let j=0;j<19;j++){
  const a=s*.67+j*9.31
  g.globalAlpha=.27+.24*Math.sin(a)
  dot(660+j*33+25*Math.cos(a*.5),535-(s*(7+j%6)+j*281)%498,2+j%3,'#fff1bb')
  g.globalAlpha=1
 }
}
function mid(s,x,y,r,c=paper,w=580){txt(s,x,y,r,c,800,w,'center')}
function price(n){return n.toLocaleString('en-US')}
function pair(s1,s2,c=gold,y=253){
 txt(s1,63,y,65,paper,800,657)
 txt(s2,63,y+81,65,c,800,683)
}
function bar(x,y,w,n,c,amount){
 box(x,y,w,36,12,'#bce3ff26')
 box(x,y,w*n,36,12,c)
 txt(amount,x+w+20,y+32,37,c,800,212)
}
function arrow(x1,y1,x2,y2,c,s){
 g.save();g.translate(x1,y1);g.rotate(Math.atan2(y2-y1,x2-x1))
 let len=Math.hypot(x2-x1,y2-y1)
 line(0,0,len,0,4,c)
 line(len-14,-10,len,0,4,c);line(len-14,10,len,0,4,c)
 dot((s*.62%1)*len,0,5,paper)
 g.restore()
}
function clock(t,s){
 let x=933,y=308,r=cap((starts[9]-s)/4)
 cog(x,y,204,34,s*.11,'#ecb861')
 dot(x,y,182,'#171337');thread(x,y,171,gold,0,T,3)
 thread(x,y,149,'#38416a',0,T,9);thread(x,y,149,mint,-T/4,T*r-T/4,9)
 mid(r===1?'?':Math.ceil(4*r),x,y+54,154,gold,210)
}
function basket(x,y,u,c,ratio=1){
 g.save();g.translate(x,y);g.scale(u,u)
 function draw(c){
  thread(0,0,54,c,T/2,T,10)
  box(-79,-6,158,14,6,c)
  g.beginPath();g.moveTo(-73,12);g.lineTo(73,12);g.lineTo(54,80);g.lineTo(-54,80);g.closePath();g.fillStyle=c;g.fill()
  for(let k=-2;k<=2;k++)line(k*24,24,k*20,65,6,navy)
 }
 draw('#42547a');g.beginPath();g.rect(-79,-82,158*ratio,180);g.clip();draw(c)
 g.restore()
}
function draw(sec,i){
 const t=sec-starts[i],b=sec-(timing[i][1]?.start/10||starts[i])
 const h=(s,c=paper)=>txt(s,65,224,53,c,800,675)
 const msg=(s,y=500,c=pale,sz=34)=>txt(s,68,y,sz,c,600,659)
 const big=(s,y=440,c=gold,sz=52)=>txt(s,65,y,sz,c,800,662)
 const after=(fn,d=0)=>enter(b,d,fn)
 backdrop(themes[i],sec)
 crest(85,61);txt('SCHOOL CONNECT CAMBODIA',121,69,21,gold,800,440)
 if(i>0){
  txt(String(i).padStart(2,'0'),66,139,25,gold)
  line(108,130,145,130,3,gold);txt(names[i],163,139,25,mint,800,568)
 }
 switch(i){
 case 0:
  msg('CAMBODIA   /   A POSSIBLE FUTURE',174,mint,26)
  big('Automation',267,paper,80)
  big('& deflation',360,gold,80)
  after(()=>{msg('Prices fall.',447,pale,41);msg('Wages fall faster.',508,rose,41)})
  break
 case 1:
  pair('One bag of rice.','How much work?')
  after(()=>{
   msg('Drones locate dry soil.',418,mint,36)
   enter(b,1.68,()=>msg('Pumps target the water.',480,paper,36))
   const x=830+80*Math.cos(b),y=424+24*Math.sin(b)
   g.save();g.translate(x,y);g.scale(1,.29);thread(0,0,56,mint,0,T,5)
   thread(0,0,43+(b*27%49),'#cbfff0ae',0,T,3);g.restore()
   for(let j of [-1,1])line(830,157,x+j*59,y,1.9,'#aafff28e')
  })
  break
 case 2:
  h('Machines in motion')
  msg('Cameras guide each pick.',298,mint,35)
  after(()=>{
   big('1 technician',384,gold,48)
   msg('10 packing lines',446,paper,39)
   for(let j=0;j<10;j++){
    const x=70+57*j
    box(x,468,45,47,9,'#486883')
    box(x+3,471,39,41*ease((b-.1*j)*2),6,mint)
    line(x+13,489,x+32,489,5,navy)
   }
  })
  const yy=334+56*Math.cos(t*1.6)
  line(851,yy,1176,yy,4,mint)
  for(let x of [851,1176])line(x,yy-12,x,yy+12,4,mint)
  break
 case 3:
  h('Cheaper per bag')
  msg('Equipment  +  power  +  repairs',296,pale,36)
  msg('Do savings reach the shop?',362,mint,36)
  after(()=>{
   big('Competition',441,gold,45)
   msg('Rivals can cut prices.',502,paper,36)
  })
  break
 case 4:
  h('One falling price?')
  for(let j=0;j<4;j++)enter(t,[.1,5.1,5.9,6.7][j],()=>{
   const x=69+j%2*285,y=256+Math.floor(j/2)*78
   box(x,y,267,65,15,'#213963')
   txt(['Rice','Clothing','Transport','Services'][j],x+14,y+45,32,paper,800,194)
   arrow(x+234,y+16,x+234,y+49,mint,sec)
  })
  after(()=>{big('Deflation',470,gold,48);msg('Prices fall broadly over time.',521,paper,36)})
  break
 case 5:
  h('Same weekly basket')
  msg('A year ago  ·  riel',285,pale,31)
  bar(68,303,369,ease(t*1.45),mint,'200,000')
  after(()=>{
   msg('Now  ·  riel',389,pale,31)
   bar(68,407,369,1-.25*ease(b*.69),gold,'150,000')
   enter(b,4.3,()=>big('25% cheaper',520,gold,47))
  })
  break
 case 6:
 case 7:{
  const now=i===7,c=now?rose:mint
  h(now?'Fewer hours, lower rate':'Dara packs rice')
  msg(now?'Many applicants. Fewer jobs.':'Her old weekly pay',293,pale,37)
  after(()=>{
   msg(now?'25 hours × 8,000 riel':'40 hours × 10,000 riel',369,paper,43)
   enter(b,4.32,()=>big(now?'= 200,000 riel':'= 400,000 riel',449,c,57))
   enter(b,5.25,()=>msg(now?'Weekly wages down 50%':'Two baskets at 200,000 each',514,pale,35))
  })
  break
 }
 case 8:
  clock(t,sec);h('How many baskets?')
  msg('Pay ÷ cost of one basket',301,pale,37)
  big('200,000 ÷ 150,000',398,gold,54)
  msg('Include part of a basket.',480,mint,36)
  break
 case 9:
  h('What pay can buy')
  msg('Before',293,mint,40);msg('Now',446,gold,40)
  for(let j=0;j<2;j++){
   basket(423+196*j,274,.84,mint)
   basket(423+196*j,429,.84,gold,ease((t-(j?3.9:0))*.9)*(j?1/3:1))
  }
  mid('2',919,307,90,mint)
  mid('Prices -25%   /   Pay -50%',921,191,33,pale,516)
  enter(t,4.2,()=>{mid('1',886,463,90,gold);mid('1',950,415,39,gold);line(927,429,973,429,4,gold);mid('3',950,471,39,gold)})
  after(()=>big('A third less buying power',535,rose,43))
  break
 case 10:
  h('The loan stays fixed')
  msg('100,000 riel every week',288,gold,40)
  after(()=>{
   msg('Before',365,pale,31);msg('Now',438,pale,31)
   bar(215,335,299,.25*ease(b),mint,'25%')
   bar(215,408,299,.5*ease(b-2.55),rose,'50%')
   enter(b,3.9,()=>msg('Only 100,000 riel left.',516,rose,40))
  })
  break
 case 11:
  pair('Buy now','or wait?')
  msg('Food is needed today.',409,mint,37)
  after(()=>msg('A motorbike can wait.',478,gold,40))
  break
 case 12:
  h('Unsold motorbikes')
  const chain=['Dealer cuts prices','Fewer orders','Factory cuts shifts','Café loses customers']
  chain.forEach((label,n)=>enter(n<2?t:b,n%2*2.1,()=>{
   const y=288+70*n
   dot(86,y-12,14,n<2?gold:rose)
   if(n!==3)line(86,y+8,86,y+36,3,pale)
   txt(label,124,y,39,n<2?paper:rose,800,545)
  }))
  break
 case 13:
  pair('Two reasons','prices fall',gold,228)
  msg('First, lower costs.',386,mint,40)
  enter(t,5.1,()=>msg('Then, fewer buyers.',447,rose,40))
  after(()=>big('A deflationary spiral?',522,gold,45))
  for(let j=0;j<4;j++){
   const a=j*T/4-T/4
   let x=931+191*Math.cos(a),y=306+157*Math.sin(a)
   thread(931,306,171,'#96c9d4aa',a+.13,a+1.5,4)
   const r=a+sec*.62
   if(Math.min(Math.abs(Math.cos(r)),Math.abs(Math.sin(r)))>.43)dot(931+171*Math.cos(r),306+171*Math.sin(r),7,gold)
   box(x-111,y-32,222,64,21,'#0e1736');mid(['Less pay','Fewer sales','Price cuts','Fewer shifts'][j],x,y+10,30,j===2?gold:paper,191)
  }
  mid('Repeat?',931,318,32,mint,140)
  break
 case 14:
  h('Different outcomes')
  msg('Cash savings',290,mint,36)
  big('Buy more',348,paper,51)
  enter(t,2.7,()=>{
   msg('Fixed debts',416,rose,36);big('Harder to repay',478,paper,51)
  })
  after(()=>msg('Owners still need buyers.',535,gold,34))
  break
 case 15:
  pair('Shorter week.','Same pay?',gold)
  msg('Workers want more time.',408,pale,37)
  after(()=>msg('Can savings cover the gap?',480,mint,37))
  break
 case 16:
  h('Train for repair jobs')
  for(let j=0;j<10;j++)enter(t,j*.08,()=>{box(70+j*56,270,41,58,7,mint);line(80+j*56,287,100+j*56,287,4,navy)})
  msg('10 packing lines',392,pale,38)
  enter(t,2.68,()=>big('1 technician',482,gold,61))
  break
 case 17:
  h('Own the machines')
  msg('A dividend is a share of profit.',297,mint,35)
  enter(t,.75,()=>{
   for(let j=-2;j<=2;j++){
    let x=357+j*120
    line(357,339,x,414,3,'#c8ddfd99')
    const a=(t*.64)%1
    dot(357+(x-357)*a,339+75*a,7,gold)
    dot(x,417,14,paper);box(x-25,436,50,20,10,mint)
   }
   dot(357,339,16,gold)
  })
  after(()=>msg('What if profits vanish?',527,gold,40))
  break
 case 18:
  h('Public choices')
  big('Meals or cash aid',306,mint,49)
  msg('How will we fund them?',361,pale,34)
  after(()=>{big('Lower interest rates',446,gold,46);msg('Lower rates cannot restore every job.',512,paper,33)})
  break
 case 19:
  mid('Same robots. Different outcomes.',640,203,52,paper,1116)
  for(let j=0;j<2;j++){
   enter(j?b:t,0,()=>{
    let x=68+581*j
    g.save();g.beginPath();g.roundRect(x,240,553,222,22);g.clip()
    g.drawImage(plates[j?7:2],618,j?260:170,660,300,x,240,553,222);g.restore()
    mid(j?'Families share gains':'Income stays with a few',x+276,521,37,j?mint:rose,548)
   })
  }
  break
 case 20:
  h('Close the gap')
  msg('Weekly pay',298,pale,37);txt('200,000',382,298,40,mint)
  after(()=>{
   msg('Loan',360,pale,37);txt('100,000',382,360,40,paper)
   msg('Basket',422,pale,37);txt('150,000',382,422,40,paper)
   line(68,449,583,449,3,'#c4d2ec8a')
   big('How much extra?',521,gold,49)
  })
 }
}
async function run(){
 await prep()
 if(process.argv.includes('--proof')){
  starts.forEach((s,i)=>{
   draw((starts[i+1]??total/10)-.39,i)
   fs.writeFileSync('frame'+String(i).padStart(2,'0')+'.jpg',can.toBuffer('image/jpeg',93))
  })
  return
 }
 for(let f=0;f<total*FPS/10;f++){
  const sec=f/FPS
  draw(sec,starts.findLastIndex(s=>s<=sec))
  if(!process.stdout.write(can.data()))await once(process.stdout,'drain')
 }
}
run().catch(e=>{console.error(e);process.exitCode=1})
