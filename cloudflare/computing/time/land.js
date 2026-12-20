function habitat(b,i,w,h,mode){
 const sea=i>0&&i<7,sky=[
 ['100d30','522052','ee6146'],['150b40','135486','01b2bc'],['09295a','0785aa','71ead5'],['052656','07899f','46d9cb'],['396799','75abbc','c9fcff'],['072454','076790','00d4cb'],['120e35','363170','ba4676'],['096288','87e1cf','ffc585'],['2a1037','c03742','ffb138'],['281d48','cf4f5b','ffc05b'],['184689','4ed2d2','fff199'],['401c4d','d53942','ffb458'],['174380','eb8964','ffffab'],['14426b','1ba895','d9fc92'],['165768','73ce8b','fff2b1'],['544694','ff9969','ffe188'],['3e56a0','f38169','ffc765'],['204377','779ec1','ffe6bb'],['453982','e27579','ffd466'],['463764','dd8e87','ffe6ae'],['164572','35b8ca','fff3ba'],['071e30','156455','a6b455']][i]
 let r=173+11*i
 const rand=()=>((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296),path=(f,p)=>{b.fillStyle=f;b.beginPath();for(let a of p)b.lineTo(...a);b.closePath();b.fill()},
 dot=(x,y,s,f,ar=1,a=0)=>{b.fillStyle=f;b.beginPath();b.ellipse(x,y,s,s*ar,a,0,T);b.fill()},
 glow=(x,y,s,f)=>{const l=b.createRadialGradient(x,y,0,x,y,s);l.addColorStop(0,f);l.addColorStop(1,f.slice(0,7)+'00');dot(x,y,s,l)}
 b.save();b.scale(w/1066,h/600)
 let l=b.createLinearGradient(0,0,0,600)
 sky.forEach((s,j)=>l.addColorStop(j*.34,'#'+s));l.addColorStop(1,sea?'#08102c':'#292244')
 b.fillStyle=l;b.fillRect(0,0,1066,600)
 if(i===21){
 b.fillStyle=['#cda172','#2e425b','#397670'][mode];b.fillRect(0,0,1066,600)
 for(let j=0;j<96;j++){
 let x=rand()*1080,y=rand()*620
 b.strokeStyle=j%3?'#1b23332e':'#ffe3a338';b.lineWidth=3+rand()*22;b.beginPath();b.moveTo(x,y-230);b.bezierCurveTo(x+39,y-104,x-53,y+28,x,y+151);b.stroke()
 }
 for(let j=0;j<120;j++)dot(j%2?rand()*91:1066-rand()*88,rand()*620,rand()*49,j%3?'#166249':'#4f9457',.38,rand()*4)
 }else if(!i){
 for(let j=0;j<250;j++)glow(rand()*1066,500-j*1.84+rand()*60,rand()*89,j%2?'#ff568519':'#54a2ff20')
 for(let j=0;j<590;j++)dot(rand()*1066,rand()*600,rand()**5*1.9+.3,'#ffefbccc')
 glow(530,292,309,'#ff6314ff');glow(538,295,248,'#ffce5366')
 }else if(sea){
 for(let j=0;j<18;j++){let x=rand()*1350;path('#baffec0e',[[x,-10],[x+rand()*80,-10],[x-220,620],[x-390,620]])}
 glow(273,0,341,'#a3ffee99')
 for(let j=0;j<90;j++)dot(rand()*1066,rand()*68,rand()*81,'#e2ffff22',.047)
 for(let j=0;j<100;j++)dot(rand()*1066,rand()*150+491,rand()*81,'#0a294b60',.5)
 for(let z of [0,1066])for(let j=0;j<14;j++){
  let x=z+(z?-1:1)*rand()*174,y=610-rand()*66
  for(let a=0;a<5;a++){
   let len=rand()*269+55;b.beginPath();b.moveTo(x,y);b.quadraticCurveTo(x+rand()*144-66,y-len*.61,x+rand()*120-55,y-len);b.strokeStyle=['#006479','#083451','#c55362','#09ac95','#ffab55'][j%5];b.lineWidth=rand()*13+3;b.lineCap='round';b.stroke()
  }
 }
 }else{
 const ice=i===17||i===19,forest=[7,10,12,13,14,20,21].includes(i),fire=[8,9,11].includes(i)
 glow(260,146,257,'#ffdf96d9');dot(260,146,56,'#fff5bf')
 for(let j=0;j<37;j++)dot(rand()*1066,rand()*250+44,rand()*146,'#ffecb927',.10)
 for(let d=0;d<4;d++){
  let p=[[0,590]],a=rand()*8
  for(let x=0;x<=1080;x+=10)p.push([x,302+44*d+53*sin(x*.009+a)+27*sin(x*.021+a)-abs(x-533)*.14+rand()*11])
  path((forest?'#095357':'#291944')+['36','51','75','b5'][d],[...p,[1090,600]])
 }
 if(fire&&i!==11){
 path('#412339',[[499,420],[790,140],[868,146],[1066,397]])
 for(let j=0;j<9;j++)path('#fe622a',[[800+rand()*48,140],[747+rand()*170,279],[813,151]])
 glow(832,145,150,'#ff4b09b0');for(let j=0;j<48;j++)dot(831+rand()*117-50,127-rand()*181,rand()*60,'#4a214465')
 }
 let earth=b.createLinearGradient(0,400,0,600);earth.addColorStop(0,forest?'#238474':ice?'#98c7df':fire?'#8c3440':'#c77746');earth.addColorStop(.5,forest?'#89a754':ice?'#e6f0ed':fire?'#e67a45':'#f2ac52');earth.addColorStop(1,forest?'#0b3932':ice?'#476996':fire?'#531834':'#622945')
 path(earth,[[0,383],[540,405],[1066,379],[1066,600],[0,600]])
 for(let j=0;j<520;j++)dot(rand()*1066,410+rand()*190,rand()*22,j%2?'#fff2a52a':'#24193629',.18)
 if(forest||!fire&&!ice)for(let side of [0,1]){
  b.save();if(side){b.translate(1066,0);b.scale(-1,1)}
  for(let j=0;j<4;j++){
   let x=rand()*161,y=rand()*82+(forest?138:242),k=rand()*62
   dot(x,446,62,'#14243275',.18);path('#1d3043',[[x-24,446],[x+27,446],[x+k+7,y],[x+k-10,y]])
   for(let a=0;a<14;a++){
    let q=a*.47,len=rand()*110+29
    if(!forest)dot(x+k,y,52,"#4b3344",.71);if(forest){b.save();b.translate(x+k,y);b.rotate(q);b.fillStyle=a%2?'#0a4946':'#238355';b.beginPath();b.moveTo(0,0);b.quadraticCurveTo(len,-50,len*1.45,49);b.quadraticCurveTo(len,4,0,0);b.fill();b.restore()}
    else dot(x+k+len*cos(q),y+len*.24*sin(q),50,'#4b3344',.42)
   }
  }b.restore()
 }
 for(let j=0;j<290;j++){
 let x=rand()*1066,y=625-abs(x-533)*rand()*.42
 if(ice||fire)dot(x,y,rand()*32,ice?'#365777':'#311e38',.7)
 else{path(j%2?'#0c3436':'#145345',[[x-10,y+35],[x+rand()*59-31,y-rand()*68],[x+15,y+43]]);if(j%7===1)dot(x,y-14,5,j%3?'#ff7874':'#f9dd82')}
 }
 }
 b.restore()
}
function weather(c,i,t){
 for(let j=0;j<42;j++){
 let x=sin(j*123.41)*5.4+.12*sin(t+j),y=3-(j*2.37+t*(.05+j%4*.03))%6
 if(i===17||i===19)y=-y
 c.fillStyle=i===8||i===9?'#ffac57cc':'#fffedc99'
 c.beginPath();c.arc(x,y,.005+.005*(j%4),0,T);c.fill()
 }
 if(i===11||!i){
 let x=3.4-.6*t,y=-2.5+.32*t
 let grad=c.createLinearGradient(x,y,x+2,y-1)
 grad.addColorStop(0,'#ffffc3');grad.addColorStop(1,'#ff5c1100');c.fillStyle=grad;c.beginPath();c.moveTo(x-.08,y);c.lineTo(x+2,y-1.46);c.lineTo(x+2,y-.86);c.fill();c.beginPath();c.arc(x,y,.09,0,T);c.fill()
 }
}
