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
const start=Array.from({length:18},(_,i)=>rows.find(a=>a.scene===i).start/10)
const scenes=[1,0,0,1,0,2,2,2,2,2,1,3,3,4,4,3,1,4]
const names=['THE QUESTION','THE WORKSHOP','PAID HOURS','BUYING POWER','THE CUTTER','SHORTER SHIFT','YOUR TURN','THE ANSWER','THE DIFFERENCE','THE CYCLE','SHARE THE GAINS','LEARN A NEW SKILL','THREE FUTURES','THE EVIDENCE','FORMAL EMPLOYMENT','ACCESS TO WORK','THE ROLE OF MONEY','TRY IT YOURSELF']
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
function shirt(x,y,scale,c,num){
 g.save();g.translate(x,y);g.scale(scale,scale)
 const shape=new Path2D('M-17 -35 Q0 -24 17 -35 L40 -23 L32 -4 L22 -9 L22 31 Q0 35 -22 31 L-22 -9 L-32 -4 L-40 -23 Z')
 g.fillStyle=c;g.fill(shape)
 g.fillStyle='#10255688';g.fill(new Path2D('M-18 -35 L0 -27 L18 -35 L11 -18 L0 -25 L-11 -18Z'))
 for(let k of [-1,1])line(31*k,-10,36*k,-21,3,'#ffffff77')
 if(num)txt(String(num),0,16,30,navy,800,40,'center')
 g.restore()
}
function rack(n,c,t,x=110,y=429,step=88,s=1){
 for(let i=0;i<n;i++){
  const a=ease((t-i*.125)*3)
  if(a<=0)continue
  g.save();g.globalAlpha*=a;shirt(x+step*i,y+23*(1-a),s,c,i+1);g.restore()
 }
}
function enter(t,delay,fn){
 const k=ease((t-delay)*2.31)
 if(!k)return
 g.save();g.globalAlpha*=k;g.translate(0,(1-k)*19);fn();g.restore()
}
function value(a,b,x,y,c,w=274){
 txt(a,x,y,29,pale,600,w);txt(b,x,y+67,60,c,800,w)
}
function ruler(x,y,n,t){
 for(let i=0;i<8;i++){
  box(x+i*72,y,62,67,11,'#d5deff30')
  let a=ease((t-i*.092)*3)
  if(a>0&&i<n)box(x+i*72,y+67*(1-a),62,67*a,11,mint)
  if(i<n)txt(i+1,x+i*72+31,y+45,28,i<n&&a>.62?navy:paper,800,51,'center')
 }
}
const plates=[]
async function scenery(){
 const full=fs.existsSync('hero.png')&&fs.existsSync('sheet.png')
 const photos=await Promise.all((full?['hero.png','sheet.png']:['atelier.webp','art.webp']).map(a=>loadImage(a)))
 for(let k=0;k<5;k++){
  const bg=createCanvas(W,H),d=bg.getContext('2d')
  d.imageSmoothingQuality='high'
  if(k===0)d.drawImage(photos[0],0,0,W,H)
  else d.drawImage(photos[1],(k-1)%2*836+4,Math.floor((k-1)/2)*471+5,828,460,0,0,W,H)
  const col=['#0c163a','#10133c','#1d103a','#0b1c39','#10133e'][k]
  let grad=d.createLinearGradient(0,0,1080,0)
  for(let [p,o] of [[0,'ff'],[.32,'f9'],[.53,'e6'],[.68,'8a'],[.9,'00']])grad.addColorStop(p,col+o)
  d.fillStyle=grad;d.fillRect(0,0,W,H)
  grad=d.createLinearGradient(0,0,0,H)
  for(let [p,o] of [[0,'4d'],[.22,'00'],[.58,'00'],[.79,'92'],[1,'fa']])grad.addColorStop(p,'#070e28'+o)
  d.fillStyle=grad;d.fillRect(0,0,W,H)
  plates.push(bg)
 }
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
function dial(i,t,sec){
 const x=931,y=319,answer=i===7
 const bg=g.createRadialGradient(x,y,20,x,y,961)
 bg.addColorStop(0,'#235877');bg.addColorStop(.53,'#19204a');bg.addColorStop(1,'#0b1133')
 g.fillStyle=bg;g.fillRect(0,0,W,H)
 g.save();g.globalAlpha=.08
 for(let j=0;j<W;j+=37)line(j,0,j,H,1,pale)
 for(let j=0;j<H;j+=37)line(0,j,W,j,1,pale)
 g.globalAlpha=.4
 cog(1192,76,143,22,-sec*.18,'#ecad55')
 cog(1200,570,137,21,-sec*.19,'#44d7d6')
 g.restore()
 cog(x,y,217,36,sec*.11,'#eaaf5f')
 dot(x,y,191,'#281840');thread(x,y,182,gold,0,T,2)
 for(let k=0;k<60;k++){
  const a=k*T/60
  line(x+169*Math.cos(a),y+169*Math.sin(a),x+158*Math.cos(a),y+158*Math.sin(a),k%5?1:5,k%5?pale:gold)
 }
 const r=cap((start[7]-sec)/4)
 thread(x,y,149,'#123560',-T/4,T*.75,9)
 thread(x,y,149,mint,-T/4,T*(answer?1:r)-T/4,10)
 if(answer){
  for(let k=0;k<4;k++)enter(t,k*.19,()=>shirt(x-55+k%2*110,y-52+Math.floor(k/2)*102,1.22,mint,k+1))
 }else txt(r===1?'?':Math.ceil(r*4),x,y+55,153,gold,800,200,'center')
}

function draw(sec,i){
 const t=sec-start[i],bg=scenes[i],second=rows.filter(a=>a.scene===i)[1]
 const b=second?t-second.start/10+start[i]:0
 g.drawImage(plates[bg],0,0)
 // Droplets in the rainy market. Dust motes drift in the light of the workroom.
 if(bg===2)for(let j=0;j<38;j++){
  let x=740+((j*73.61)%160),y=95+(j*83+sec*(165+j*2))%333
  line(x,y,x-1,y+13,1.2,'#c9eaff66')
 }
 else for(let j=0;j<24;j++){
  const a=sec*.58+j*9.31,px=653+j*23+21*Math.cos(a*.48),py=560-(sec*(6+j%6)+j*281)%520
  g.globalAlpha=.28+.256*Math.sin(a);dot(px,py,2+j%3,'#ffe68b');g.globalAlpha=1
 }
 if(i===4){
  // Cutting light and growing seam on the fabric.
  const x=762,y=461
  let glow=g.createRadialGradient(x,y,0,x,y,23+6*Math.sin(t*4))
  glow.addColorStop(0,'#fffff2');glow.addColorStop(.22,'#7afaffaa');glow.addColorStop(1,'#35c7ff00')
  box(x-34,y-34,68,68,0,glow)
  g.setLineDash([5,7]);g.lineDashOffset=-t*28;line(x,y,x+111,481,2,mint);g.setLineDash([]);g.lineDashOffset=0
 }
 if(i===6||i===7)dial(i,t,sec)
 crest(89,65);txt('SCHOOL CONNECT CAMBODIA',128,72,21,gold,800,436)
 if(i){
  txt(String(i).padStart(2,'0'),69,146,25,gold)
  line(111,136,154,136,3,'#eabd76')
  txt(names[i],173,146,25,mint,800,568)
 }
 const heading=(s,c=paper)=>txt(s,66,231,57,c,800,655)
 const sub=(s,y=504,col=pale)=>txt(s,69,y,33,col,600,655)
 const sceneText=(xs,y=235,sz=62,step=77)=>xs.forEach((v,k)=>txt(v,66,y+k*step,sz,k===xs.length-1?gold:paper,800,672))
 switch(i){
 case 0:
  txt('AUTOMATION & WAGES',69,196,28,mint)
  txt('Cheaper shirts.',65,294,78,paper,800,627)
  enter(t,.48,()=>{txt('Who can',65,388,79,gold);txt('afford them?',65,479,79,gold)})
  break
 case 1:
  sceneText(['Meet Dara.','She cuts fabric.'],251,66,86)
  enter(t,1,()=>sub('Phnom Penh, Cambodia',430,mint))
  enter(b,0,()=>sub('A fictional story with sample prices',497))
  break
 case 2:
  heading('A full shift')
  ruler(69,272,8,t)
  txt('8 hours × 7,500 riel',69,411,48,paper)
  enter(b,0,()=>txt('= 60,000 riel a day',69,498,54,gold))
  break
 case 3:
  heading('Before the machine')
  sub('Daily pay ÷ price per shirt',301,mint)
  txt('60,000 ÷ 10,000',69,383,53)
  enter(b,0,()=>txt('= 6',536,383,59,gold))
  rack(6,mint,b,113,469,99,1.12)
  break
 case 4:
  heading('The same fabric')
  sub('Cutting time',307)
  for(let j=0;j<2;j++){
   txt(j?'Machine':'By hand',69,373+j*59,31,j?mint:paper)
   box(241,345+j*59,366,26,13,'#c3dcff30')
   box(241,345+j*59,366*(j?.5:1)*ease((t-j*.84)*.94),26,13,j?mint:gold)
  }
  enter(b,.12,()=>sub('Costs remain for cloth, power and repairs.',510))
  break
 case 5:
  heading('Same pay per hour')
  ruler(69,263,4,t)
  sub('4 hours × 7,500 riel',387)
  enter(b,0,()=>value('Daily pay','30,000',69,448,rose))
  enter(b,2.35,()=>value('Shirt price','7,500',393,448,mint))
  break
 case 6:{
  heading('How many shirts?')
  txt('30,000 ÷ 7,500 = ?',68,332,58,gold)
  sub('Work it out before the reveal.',438)
  break}
 case 7:
  heading('Four shirts',gold)
  txt('30,000 ÷ 7,500 = 4',69,332,52)
  enter(t,.89,()=>txt('4 × 7,500 = 30,000',69,438,47,mint))
  break
 case 8:
  heading('Which fell faster?')
  for(let j=0;j<2;j++){
   const a=ease((t-j*1.46)*1.1)
   txt(j?'Daily pay':'Price',69,310+j*81,31,j?rose:mint)
   box(244,283+j*81,290,30,10,'#c3dcff40')
   box(244,283+j*81,290*(1-a*(j?.5:.25)),30,10,j?rose:mint)
   enter(t,j*1.46+.36,()=>txt(j?'−50%':'−25%',559,312+j*81,37,j?rose:mint))
  }
  enter(b,.35,()=>txt('6 to 4 shirts',69,493,46))
  enter(b,2.1,()=>txt('Down one third',381,493,42,gold,800,327))
  break
 case 9:
  heading('A possible loop')
  for(let j=0;j<3;j++)enter(t,[0,2.3,3.83][j],()=>{
   const y=278+82*j;dot(96,y+17,26,j===0?rose:j===1?gold:mint)
   txt(j+1,96,y+27,27,navy,800,41,'center')
   txt(['Less income','Fewer sales','Fewer orders'][j],153,y+30,39)
   if(j<2)line(96,y+46,96,y+70,3,pale)
  })
  enter(b,0,()=>{
   const loop=new Path2D('M460 457 H561 Q600 457 600 419 V335 Q600 295 561 295 H460')
   g.strokeStyle=gold;g.lineWidth=5;g.stroke(loop)
   line(460,295,482,279,5,gold);line(460,295,482,311,5,gold)
   dot(600,419-t%1.8/1.8*82,8,mint)
   txt('Fewer shifts?',428,385,28,gold,800,154)
  })
  break
 case 10:
  heading('What would fill the gap?')
  txt('6 × 7,500 = 45,000',69,317,49)
  enter(b,0,()=>txt('45,000 − 30,000',69,400,47,pale))
  enter(b,1.25,()=>txt('15,000 riel extra',69,496,57,gold))
  break
 case 11:
  heading('Keep all eight hours')
  sub('Dara learns to run the cutter.',305)
  enter(b,0,()=>txt('60,000 ÷ 7,500 = 8',69,394,51,gold))
  rack(8,mint,b+.14,101,472,75,.84)
  break
 case 12:
  heading('One shirt costs 7,500 riel')
  for(let j=0;j<3;j++)enter(t,j*.37,()=>{
   const y=303+j*87,c=[rose,gold,mint][j],n=[4,6,8][j]
   txt(['Cut hours','Share gains','Keep pay'][j],69,y+11,32,c)
   for(let a=0;a<n;a++)shirt(293+a*49,y,.549,c)
   txt(n,700,y+13,38,c)
  })
  break
 case 13:
  heading('Five countries')
  sub('World Bank estimates, 2018–2022',303,mint)
  sub('Indonesia, Malaysia, the Philippines,',370)
  sub('Thailand and Viet Nam',415)
  enter(b,0,()=>sub('Cambodia was outside this study.',500,gold))
  break
 case 14:
  heading('Industrial robots')
  sub('World Bank estimates, 2018–2022',293,pale)
  for(let j=0;j<2;j++)enter(j?b:t,.1,()=>{
   const y=353+j*102,c=j?mint:rose
   txt(j?'Skilled jobs created':'Lower-skilled workers displaced',69,y,29,c,800,480)
   txt(j?'≈ 2 million':'1.4 million',715,y,32,paper,800,160,'right')
   box(70,y+21,638,24,10,'#e8f7ff25')
   box(70,y+21,638*(j?1:.7)*ease((j?b:t)*.57),24,10,c)
  })
  break
 case 15:
  sceneText(['Can those workers','get the new jobs?'],241,61,76)
  enter(t,2.72,()=>sub('Who pays for training?',417,mint))
  enter(t,4.12,()=>sub('How far is the commute?',482))
  break
 case 16:
  if(sec<rows[29].start/10){
   heading('What does money do?')
   for(let j=0;j<3;j++)enter(b,[0,1.73,2.78][j],()=>{
    const y=310+79*j
    dot(97,y-12,24,[gold,mint,rose][j]);txt(j+1,97,y-3,25,navy,800,40,'center')
    txt(['Compare prices','Pay the seller','Save for later'][j],151,y,41)
   })
  }else{
   sceneText(['Her pay fell.','Money still works.'],241,63,82)
   sub('What would count as evidence',422,mint)
   sub('of a wider breakdown?',474,mint)
  }
  break
 case 17:
  sceneText(['Can she afford','six shirts again?'],236,67,83)
  txt('30,000 riel ÷ 6 = ?',69,415,54,mint)
  enter(b,1.25,()=>sub('Test a new shirt price.',491))
  break
 }
 // Stitched progress line, running just below the caption area.
 box(0,H-6,W,6,0,'#243856');box(0,H-6,W*sec*10/total,6,0,gold)
}
async function run(){
 await scenery()
 if(process.argv.includes('--proof')){
  for(let i=0;i<18;i++){
   draw((start[i+1]??total/10)-.27,i)
   fs.writeFileSync('proof'+i+'.jpg',can.toBuffer('image/jpeg',91))
  }
  draw(start[16]+9.7,16);fs.writeFileSync('money.jpg',can.toBuffer('image/jpeg',93))
  draw(3.4,0)
  await sharp(can.toBuffer('image/png')).webp({quality:89}).toFile('title.webp')
  if(fs.existsSync('hero.png'))await sharp('hero.png').resize(1280,720).webp({quality:87}).toFile('atelier.webp')
  if(fs.existsSync('sheet.png'))await sharp('sheet.png').resize(1672,941).webp({quality:90}).toFile('art.webp')
  return
 }
 for(let f=0;f<total*FPS/10;f++){
  const sec=f/FPS
  draw(sec,start.findLastIndex(t=>t<=sec))
  if(!process.stdout.write(can.data()))await once(process.stdout,'drain')
 }
}
run().catch(e=>{console.error(e);process.exitCode=1})

