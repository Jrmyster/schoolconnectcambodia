// Coordinates are in a fixed 440 × 218 view box. Reuse the paths at card size.
const A='#6cf8df', B='#ffdb79', C='#bb9aff', D='#ff88bc', E='#69caff', ink='#08132d', W='#f1f7ff'
const topics={
 home:['rose',A,C],lab:['solid',C,A],arithmetic:['add',E,B],algebra:['balance',A,D],geometry:['pyth',B,E],
 trigonometry:['sin',A,C],precalculus:['square',D,B],'calculus-i':['slope',E,B],'calculus-ii':['sum',A,C],
 'calculus-iii':['surface',C,D],'linear-algebra':['vector',A,E],'differential-equations':['spring',D,E],
 'probability-statistics':['bell',B,A],'discrete-mathematics':['graph',E,C],
 'mathematical-logic':['and',A,B],'game-theory':['nash',D,B],'chaos-theory-fractals':['branch',C,A],
 'sequences-and-series':['series',A,C],bayes:['bayes',B,E],counting:['tree',C,E],optimization:['opt',A,D]
}
const span=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function picture(key,small=false){
 let out='',formula='',serial=0
 const step=(s,n=serial++)=>'<g class="maStep" style="--t:'+Math.min(1350,n*85)+'ms">'+s+'</g>'
 const path=(d,c=A,w=3,attr='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" '+attr+'/>'
 const trace=(d,c=A,w=4)=>path(d,c,w,'class="maPen" pathLength="1"')
 const line=(x,y,X,Y,c='#adc8ef94',w=1.6,attr='')=>path('M'+x+' '+y+'L'+X+' '+Y,c,w,attr)
 const txt=(x,y,t,c=W,z=21)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+z+'">'+t+'</text>'
 const dot=(x,y,r=6,c=B,b=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="2"/>'
 const box=(x,y,w,h,c,r=5,alpha=.27)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" fill-opacity="'+alpha+'" stroke="'+c+'" stroke-width="1.6"/>'
 const poly=(pts,c,alpha=.33)=>'<polygon points="'+pts+'" fill="'+c+'" fill-opacity="'+alpha+'" stroke="'+c+'" stroke-width="2"/>'
 const curve=(n,fn)=>'M'+Array.from({length:n+1},(_,i)=>fn(i/n).map(x=>+x.toFixed(2)).join(' ')).join('L')
 const arrow=(x,y,u,v,c)=>{const a=Math.atan2(v-y,u-x);return trace('M'+x+' '+y+'L'+u+' '+v,c,4)+'<g transform="translate('+u+' '+v+')rotate('+a*180/Math.PI+')">'+poly('0,0 -13,6 -13,-6',c,1)+'</g>'}
 const axes=(x=52,y=183)=>line(24,y,416,y)+line(x,18,x,200)+path('M409 '+(y-4)+'l7 4-7 4M'+(x-4)+' 25l4-7 4 7','#b4c5e4',1.6)
 const dash='stroke-dasharray="5 6"', pi=Math.PI,cos=Math.cos,sin=Math.sin
 const at=(x,y,s)=>'<g transform="translate('+x+' '+y+')">'+s+'</g>'
 const cube=(x,y,w,c)=>at(x,y,poly('0,0 '+w+',0 '+w+','+w+' 0,'+w,c,.62)+poly('0,0 '+w*.45+','+(-w*.38)+' '+w*1.45+','+(-w*.38)+' '+w+',0',c,.94)+poly(w+',0 '+w*1.45+','+(-w*.38)+' '+w*1.45+','+w*.62+' '+w+','+w,c,.3))
 switch(key){
 case 'rose':{
  formula='r = 2 cos(3θ)'
  out=axes(220,109)+[45,90].map(r=>dot(220,109,r,'none','#a6dcff44')).join('')
  for(let k=0;k<3;k++){
   const d=curve(80,t=>{const a=(t-.5)*pi/3+k*2*pi/3,r=90*cos(3*a);return [220+r*cos(a),109-r*sin(a)]})
   out+=step('<path d="'+d+'" fill="'+[A,D,C][k]+'" fill-opacity=".18"/>'+trace(d,[A,D,C][k],4),5*k)
  }
  out+=dot(220,109)+txt(324,96,'2',B)+txt(240,27,'y')+txt(409,96,'x')
  break}
 case 'add':case 'take':case 'target':case 'race':{
  const add=key==='add',ten=key==='target',take=key==='take',p=add?4:ten?6:7
  formula=add?'4 + 3 = 7':ten?'6 + 4 = 10':take?'10 − 3 = 7':'7 + 3 = 10'
  const N=add?7:10
  out=box(23,50,394,117,E,20,.08)+line(26,109,414,109,W,4)
  const x=i=>220+(i-(N-1)/2)*(add?49:38)
  out+=span(N,i=>step(dot(x(i),109,add?21:16,i<p?E:B)+dot(x(i)-4,104,4,'#ffffff94','none')+(take&&i>=p?line(x(i)-16,130,x(i)+16,88,D,5):'')))
  out+=txt((x(0)+x(p-1))/2,38,p,E,26)+txt((x(p)+x(N-1))/2,38,(take?'−':'+')+(N-p),B,26)
  out+=step(path('M'+x(0)+' 179v9H'+x((take?p:N)-1)+'v-9',A,3),10)
  break}
 case 'share':case 'groups':{
  formula=key==='share'?'12 ÷ 3 = 4':'3 × 4 = 12'
  out=span(3,j=>at(87+j*133,106,box(-56,-58,112,116,[A,C,D][j],22,.13)+span(4,i=>step(dot(i%2*43-22,Math.floor(i/2)*43-22,16,[A,C,D][j]),key==='share'?3*i+j:4*j+i))+txt(0,90,'4')))
  break}
 case 'parts':case 'duel':{
  const pie=(x,n,k,r,c)=>at(x,109,span(n,i=>{const a=2*pi*i/n-pi/2,b=a+2*pi/n;return step('<path d="M0 0L'+r*cos(a)+' '+r*sin(a)+'A'+r+' '+r+' 0 0 1 '+r*cos(b)+' '+r*sin(b)+'Z" fill="'+(i<k?c:'#27466f')+'" stroke="'+ink+'" stroke-width="3"/>')}))
  formula=key==='parts'?'3 / 6 = 1 / 2':'3 / 4 > 2 / 3'
  out=key==='parts'?pie(220,6,3,94,B):pie(111,4,3,80,C)+txt(220,119,'>',W,36)+pie(329,3,2,80,A)
  break}
 case 'balance':{
  formula='x + 5 = 12     ⇒     x = 7'
  out=poly('220,56 186,191 254,191',C)+line(160,193,280,193,C,6)+line(74,51,366,51,B,7)+dot(220,51,10,B)
  for(const x of [94,346])out+=path('M'+(x-74)+' 154L'+x+' 51l74 103Z',E,2)+line(x-74,157,x+74,157,A,6)
  out+=step(box(48,115,43,39,A)+txt(69,143,'x',A,29))+span(5,i=>step(box(102,145-i*9,31,7,B,2,.88)))+span(12,i=>step(dot(310+i%4*24,144-Math.floor(i/4)*21,10,B),Math.floor(i/2)+4))
  break}
 case 'line':case 'point':case 'mirror':case 'harbor':{
  const mirror=key==='mirror',linear=key==='line'
  if(key==='harbor'){
   formula='C3  ·  (3, 3)'
   out=span(25,i=>step(box(140+i%5*36,31+Math.floor(i/5)*36,31,31,i===12?B:E,5,i===12?.96:.18),i%5+Math.floor(i/5)))+span(5,i=>txt(155+i*36,24,i+1)+txt(120,53+i*36,'ABCDE'[i]))
  }else if(mirror){
   formula='(x, y)  →  (−x, y)'
   out=axes(220,178)+poly('70,155 165,38 165,155',A)+step(poly('370,155 275,38 275,155',D),5)+line(165,38,275,38,B,2,dash)+dot(165,38)+dot(275,38)
  }else{
   formula=linear?'y = 2x + 1':'P = (3, 2)'
   out=axes(64,178)+(linear?trace('M64 158L376 28',A)+span(4,i=>step(dot(64+96*i,158-i*40)+txt(64+i*96,202,i)+txt(43,164-i*40,2*i+1),i*3)):span(5,i=>line(64+78*i,22,64+78*i,178,'#ffffff24')+line(64,178-39*i,390,178-39*i,'#ffffff24'))+trace('M64 178H298V100',A)+line(64,100,298,100,B,2,dash)+step(dot(298,100,8)+txt(298,76,'(3, 2)',B,25),8)+txt(298,202,'3')+txt(44,107,'2'))
  }break}
 case 'area':case 'expand':case 'perimeter':{
  formula=key==='expand'?'3(2 + 3) = 6 + 9':key==='area'?'A = 5 × 3 = 15':'P = 2(5 + 3) = 16'
  out=span(15,i=>step(box(95+50*(i%5),33+50*Math.floor(i/5),48,48,key==='expand'?(i%5<2?E:B):[A,E,C][Math.floor(i/5)],3,.42),3*(i%5)+Math.floor(i/5)))+txt(70,116,'3')+(key==='expand'?txt(145,24,'2',E)+txt(270,24,'3',B):txt(220,24,'5'))
  if(key==='perimeter')out+=trace('M95 33H344V182H95Z',B,6)
  break}
 case 'pyth':
  formula='3² + 4² = 5²'
  out=poly('97,182 297,182 297,32',E,.16)+trace('M97 182H297V32',A)+trace('M97 182L297 32',B)+path('M279 182v-18h18',A,2)+txt(196,205,'4',A)+txt(321,115,'3',A)+txt(181,88,'5',B,27)
  break
 case 'solid':case 'volume':{
  let n=key==='solid'?4:3
  formula=n===4?'V = 4 × 2 × 3 = 24':'V = 3 × 2 × 3 = 18'
  for(let l=0;l<3;l++)for(let j=1;j>=0;j--)for(let i=0;i<n;i++)out+=step(cube(197-n*24+48*i+21.6*j,150-l*48-18.24*j,47,[E,C,A][l]),l*4+i)
  break}
 case 'sin':case 'cos':case 'wave':case 'spring':{
  const wave=key==='wave',spring=key==='spring',offset=key==='cos'?pi/2:0
  if(wave||spring){
   formula=wave?'sin x + ½ sin 3x':'x″ + x = 0'
   out=axes(37,109)
   const fn=(f,c,w)=>trace(curve(160,t=>[37+t*364,109-74*f(4*pi*t)]),c,w)
   out+=wave?fn(sin,E,2)+fn(x=>.5*sin(3*x),D,2)+step(fn(x=>sin(x)+.5*sin(3*x),B,4),5):fn(cos,A,4)+span(5,i=>step(dot(37+i*91,109-74*(-1)**i),i*2))
  }else{
   formula=offset?'cos θ = x   ·   r = 1':'sin θ = y   ·   r = 1'
   const X=99+74*cos(pi/3),Y=109-74*sin(pi/3)
   out=dot(99,109,74,'#173967',E)+line(12,109,417,109)+line(99,20,99,198)+line(99,109,X,Y,W,3)+trace(offset?'M99 109H'+X:'M'+X+' 109V'+Y,B,5)+dot(X,Y,6,B)+txt(118,102,'θ',W,15)
   out+=trace(curve(120,t=>[196+t*215,109-74*sin(t*2*pi+offset)]),A)+dot(196+215/6,109-74*sin(pi/3+offset),7,B)+txt(199,151,'0')+txt(393,161,'2π')
   if(!offset)out+=line(X,Y,196+215/6,Y,B,1.8,dash)
  }break}
 case 'tan':
  formula='tan θ = 3 / 4'
  out=poly('88,184 288,184 288,34',C)+trace('M88 184L288 34',A)+trace('M88 184H288V34',B)+path('M145 184A57 57 0 0 0 133.6 149.8',D,3)+txt(169,166,'θ',D)+txt(190,207,4,B)+txt(307,114,3,B)
  break
 case 'square':case 'slope':case 'secant':case 'limit':{
  if(key==='limit'){
   formula='x → 2   ·   (x² − 4)/(x − 2) → 4'
   out=axes(52,184)+line(52,104,220,104,B,2,dash)+line(220,104,220,184,B,2,dash)+trace('M52 144L388 64',A)+txt(29,111,4,B)+txt(220,208,2,B)+dot(220,104,9,ink,B)+step(arrow(104,108,182,90,E),3)+step(arrow(338,100,260,119,D),5)+txt(308,46,'y = x + 2',A)
  }else{
   formula=key==='square'?'y = x²':key==='slope'?'d(x²)/dx = 2x':'Δy / Δx = (4 − 1) / (2 − 1) = 3'
   const X=x=>220+x*79,Y=y=>181-33*y
   out=axes(220,181)+trace(curve(84,t=>[X(t*4.3-2.15),Y((t*4.3-2.15)**2)]),A,4)
   if(key==='square')out+=span(5,i=>step(dot(X(i-2),Y((i-2)**2),6,[B,E,D,E,B][i])+txt(X(i-2),207,i-2),i*2))+line(62,49,378,49,B,1.5,dash)
   else{
    const sec=key==='secant',m=sec?3:2
    out+=step(trace('M'+X(.5)+' '+Y(1-m/2)+'L'+X(sec?2.22:2.52)+' '+Y(1+m*(sec?1.22:1.52)),B),4)+dot(X(1),Y(1))+txt(170,56,'y = x²',A)+txt(299,207,1,B)
    if(sec)out+=dot(X(2),Y(4))+txt(378,207,2,B)+path('M299 148H378V49',D,2,dash)
    else out+=txt(351,151,'m = 2',B)
   }
  }break}
 case 'power':case 'log':{
  const log=key==='log'
  formula=log?'log₂ 16 = 4':'2⁴ = 16'
  out=axes(37,174)+span(5,i=>step(box(66+i*69,174-9*2**i,45,9*2**i,[E,A,C,D,B][i],3,.52)+txt(88+i*69,165-9*2**i,2**i)+txt(88+i*69,199,i),log?12-i*3:i*3))+txt(395,200,'n')
  out+=log?arrow(302,42,124,132,B):trace('M88 165H157V156H226V138H295V102H364V30',B,3)
  break}
 case 'sum':case 'integral':case 'sub':case 'opt':{
  if(key==='sum'){
   formula='∫₀¹ x² dx = ⅓'
   out=axes(54,180)+span(10,i=>step(box(54+34*i,180-1.5*i*i,34,1.5*i*i,i%2?C:E,0,.55),i))+trace(curve(72,t=>[54+340*t,180-150*t*t]),B)+txt(29,188,0)+txt(394,205,1)+txt(31,37,1)+txt(224,56,'y = x²',B)
  }else if(key==='integral'){
   formula='∫₀³ 2t dt = 9'
   out=axes(52,180)+poly('52,180 373,180 373,30',A)+trace('M52 180L373 30',B)+txt(29,187,0)+txt(373,204,3)+txt(221,74,'y = 2t',B)+txt(269,155,'9',A,29)+txt(416,200,'t')
  }else if(key==='sub'){
   formula='u = x²   ·   du = 2x dx'
   out=poly('24,175 171,175 171,35',A)+txt(95,201,'b')+txt(192,98,'2b')+arrow(207,134,243,134,B)+step(box(266,105,148,70,C,0,.47),5)+txt(340,201,'b²')+txt(249,105,'1')+txt(335,75,'u = x²',C)
  }else{
   formula='max (2x + y) = 7'
   out=axes(50,178)+poly('50,178 305,178 305,142 135,70 50,70',A)+trace('M177.5 34L347.5 178',D)+dot(305,142,8)+txt(338,118,'(3, 1)',B)+txt(133,53,'(1, 3)')+txt(350,203,'x')+txt(27,33,'y')
  }break}
 case 'series':case 'dust':{
  if(key==='series'){
   formula='½ + ¼ + ⅛ + ⋯ = 1'
   out=span(6,i=>step(box(28+384*(1-2**(-i)),61,192*2**(-i),96,[A,E,C,D,B,A][i],2,.65),i*2))+txt(124,119,'½',ink,34)+txt(268,119,'¼',ink,34)+txt(340,119,'⅛',ink,26)+trace('M28 174v10H412v-10',B)
  }else{
   formula='Lₙ = (2/3)ⁿ'
   const bar=(x,w,n)=>step(box(x,24+40*n,w,16,[B,D,C,E,A][n],1,.8),3*n)+(n<4?bar(x,w/3,n+1)+bar(x+w*2/3,w/3,n+1):'')
   out=bar(30,380,0)
  }break}
 case 'surface':case 'partial':case 'gradient':{
  if(key==='gradient'){
   formula='∇(x² + y²) = (2x, 2y)'
   out=axes(213,110)+span(5,i=>step(dot(213,110,19*(i+1),'none',[A,E,C,D,B][i])))+arrow(258.6,75.8,328.2,23.6,B)+dot(258.6,75.8)+txt(344,75,'∇f',B,26)
  }else{
   formula=key==='partial'?'∂(x² + y²)/∂x = 2x':'z = x² + y²'
   const project=(x,y)=>[220+125*x-64*y,165-60*(x*x+y*y)+32*y]
   for(let i=0;i<=16;i++){
    const u=i/8-1
    out+=step(path(curve(30,t=>project(2*t-1,u)),i<9?E:A,1.75)+path(curve(30,t=>project(u,2*t-1)),C,1.65),i)
   }
   if(key==='partial')out+=trace(curve(45,t=>project(2*t-1,0)),B,4)+line(220,180,345,120,D,4)+dot(282.5,150)
   else out+=step(trace(curve(72,t=>project(.8*cos(t*2*pi),.8*sin(t*2*pi))),B,3),7)
  }break}
 case 'vector':case 'rotate':case 'det':case 'shear':case 'tensor':{
  if(key==='vector'){
   formula='(3, 0) + (0, 2) = (3, 2)'
   out=axes(75,174)+arrow(75,174,300,174,A)+step(arrow(300,174,300,24,D),4)+step(arrow(75,174,300,24,B),8)+txt(184,200,'3',A)+txt(321,104,'2',D)+txt(346,32,'(3, 2)',B)
  }else if(key==='rotate'){
   formula='R(90°)  ·  (1, 0) → (0, 1)'
   out=axes(220,112)+dot(220,112,86,'none','#93caf468')+arrow(220,112,306,112,A)+trace('M306 112A86 86 0 0 0 220 26',B)+step(arrow(220,112,220,26,D),5)+txt(254,89,'90°',B)+txt(340,140,'(1, 0)',A)+txt(179,31,'(0, 1)',D)
  }else if(key==='tensor'){
   formula='Tᵢⱼₖ   ·   3 × 3 × 2'
   out=span(2,k=>span(9,i=>step(box(52+k*204+43*(i%3),34+43*Math.floor(i/3),39,39,k===1&&i===5?B:k?C:E,5,k&&i===5?.92:.3),k*5+i))+txt(115+204*k,198,'k = '+(k+1)))
  }else{
   const shear=key==='shear'
   formula=shear?'(x, y) → (x + y, y)':'det diag(3, 2) = 6'
   out=axes(62,180)
   if(shear)out+=box(62,40,140,140,E,0,.16)+step(poly('62,180 202,180 342,40 202,40',C),3)+arrow(62,40,202,40,B)+arrow(62,110,132,110,B)
   else out+=span(6,i=>step(box(62+i%3*75,30+Math.floor(i/3)*75,75,75,i%2?C:A,0,.41)))+txt(174,204,'3')+txt(37,113,'2')+txt(350,115,'A = 6',B)
  }break}
 case 'decay':case 'euler':case 'bell':case 'chaos':{
  out=axes(47,180)
  if(key==='decay'){
   formula='y = 2⁻ᵗ'
   out+=trace(curve(80,t=>[47+342*t,180-148*2**(-5*t)]),A)+span(6,i=>step(dot(47+68.4*i,180-148*2**(-i))+txt(47+68.4*i,204,i),i*2))+txt(24,41,1)+txt(405,204,'t')
  }else if(key==='euler'){
   formula='y′ = y   ·   yₙ₊₁ = (1 + h)yₙ'
   out+=trace(curve(60,t=>[47+t*335,180-54*Math.exp(t)]),A)+trace(curve(4,t=>[47+t*335,180-54*1.25**(4*t)]),B)+span(5,i=>step(dot(47+i*335/4,180-54*1.25**i),i*2))+txt(382,204,1)+txt(26,134,1)+txt(182,50,'y = eˣ',A)
  }else if(key==='bell'){
   formula='P(μ − σ ≤ X ≤ μ + σ) ≈ 0.683'
   const bell=x=>[227+55*x,180-151*Math.exp(-x*x/2)]
   out+=span(20,i=>{let [x,y]=bell((i-9.5)/10);return step(line(x,180,x,y,E,5),Math.abs(10-i))})+trace(curve(110,t=>bell(t*6.4-3.2)),B)+line(227,29,227,180,W,1.7,dash)+txt(227,204,'μ')+txt(158,204,'μ−σ',E,17)+txt(293,204,'μ+σ',E,17)
  }else{
   formula='xₙ₊₁ = 4xₙ(1 − xₙ)'
   for(let k=0;k<2;k++){
    let x=.2+.0001*k
    const pts=Array.from({length:21},(_,i)=>{const p=[47+17.5*i,180-148*x];x=4*x*(1-x);return p})
    out+=trace('M'+pts.join('L'),k?D:A,3)+pts.map(([x,y],i)=>step(dot(x,y,3.6,k?D:A,'none'),i*.7)).join('')
   }
   out+=txt(28,39,1)+txt(47,205,0)+txt(386,205,20)+txt(418,205,'n')
  }break}
 case 'mean':case 'median':case 'chance':case 'bayes':{
  if(key==='chance'){
   formula='P(X ≤ 3) = 3 / 6 = ½'
   const spots=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]]
   out=span(6,i=>step(at(99+92*(i%3),21+94*Math.floor(i/3),box(0,0,76,76,i<3?B:E,14,i<3?.9:.17)+spots[i].map(j=>dot(17+21*(j%3),17+21*Math.floor(j/3),5,i<3?ink:W,'none')).join('')),i*2))
  }else if(key==='bayes'){
   formula='P(A | B) = P(A ∩ B) / P(B),  P(B) > 0'
   out=step(dot(171,108,84,'#60fadd66',A)+txt(131,117,'A',A,30))+step(dot(269,108,84,'#bb8fff77',C)+txt(309,117,'B',W,30),4)+step(path('M220 39.77A84 84 0 0 1 220 176.23A84 84 0 0 1 220 39.77Z',B,3,'style="fill:#ffc04c77"'),9)
  }else{
   const mean=key==='mean',vals=mean?[2,4,6]:[1,2,3,5,7]
   formula=mean?'(2 + 4 + 6) / 3 = 4':'1, 2, 3, 5, 7   →   3'
   out=line(30,182,410,182)+vals.map((v,i)=>{let x=220+(i-(vals.length-1)/2)*(mean?108:72);return step(box(x-27,182-v*22,54,v*22,!mean&&i===2?B:[E,C,A,E,C][i],6,.6)+txt(x,206,v),2*i)}).join('')+(mean?trace('M34 94H408',B,3)+txt(37,83,'4',B):'')
  }break}
 case 'graph':case 'tree':case 'branch':case 'loop':{
  if(key==='graph'){
   formula='K₅    ·    5 × 4 / 2 = 10'
   const v=Array.from({length:5},(_,i)=>[220+99*sin(2*pi*i/5),114-96*cos(2*pi*i/5)])
   out=v.map(([x,y],i)=>span(i,j=>step(line(x,y,...v[j],i-j===1||i-j===4?A:C,3)))).join('')+v.map(([x,y])=>dot(x,y,10,B)).join('')
  }else if(key==='loop'){
   formula='x² + y² = 1   →   x²/4 + y² = 1'
   out=dot(90,109,56,'none',A)+arrow(161,109,206,109,B)+step(trace(curve(72,t=>[322+100*cos(2*pi*t),109+50*sin(2*pi*t)]),D,6),5)
  }else if(key==='tree'){
   formula='2³ = 8'
   const tree=(x,y,s,l)=>l===3?step(dot(x,y,8),10):[-1,1].map(d=>step(line(x,y,x+d*s,y+57,[E,A,C][l],4),3*l)+tree(x+d*s,y+57,s/2,l+1)).join('')
   out=tree(220,22,102,0)+dot(220,22,8)
  }else{
   formula='Nₙ = 2ⁿ    ·    ℓₙ = ℓ₀(0.68)ⁿ'
   const branch=(x,y,len,a,l)=>{const X=x+len*sin(a),Y=y-len*cos(a)
    return step(line(x,y,X,Y,[B,D,C,E,A,A,B][l],7-l),l*2)+(l<6?branch(X,Y,len*.68,a-.63,l+1)+branch(X,Y,len*.68,a+.63,l+1):dot(X,Y,2.3,B,'none'))}
   out=branch(220,206,69,0,0)
  }break}
 case 'not':case 'and':case 'imply':{
  const not=key==='not',and=key==='and'
  formula=not?'¬0 = 1   ·   ¬1 = 0':and?'A ∧ B':'A ⇒ B'
  out=span(not?2:4,i=>{
   const a=not?i:Math.floor(i/2),b=i%2,v=not?!a:and?a&&b:!a||b,y=(not?73:38)+i*(not?77:47)
   return step(line(108,y,165,y,v?A:D,3)+line(275,y,332,y,v?A:D,3)+box(166,y-18,108,36,v?A:D,10,.2)+txt(220,y+7,not?'¬A':and?'A ∧ B':'A ⇒ B',W,20)+dot(90,y,17,E)+txt(90,y+7,a,ink,19)+(not?'':dot(134,y,17,C)+txt(134,y+7,b,ink,19))+dot(350,y,18,v?A:D)+txt(350,y+7,+v,ink,20),i*3)
  })
  break}
 case 'pay':case 'reply':case 'nash':{
  formula=key==='pay'?'(A, A) → (3, 3)':key==='reply'?'BR(B) = B':'(A, A)   ·   (B, B)'
  out=txt(173,31,'A',A)+txt(289,31,'B',A)+txt(87,91,'A',D)+txt(87,167,'B',D)
  out+=span(4,i=>{let x=120+116*(i%2),y=47+76*Math.floor(i/2),hit=(i===0&&key!=='reply')||(i===3&&key!=='pay')
   return step(box(x,y,106,66,hit?B:E,9,hit?.36:.1)+txt(x+53,y+42,['3, 3','0, 0','0, 0','2, 2'][i],hit?B:W,25),2*i)})
  if(key==='reply')out+=arrow(373,78,373,153,B)
  break}
 case 'goal':
  formula='(8 + 4) × 2 = 24'
  out=span(3,i=>step(box(44+86*i,79,67,63,[A,C,D][i])+txt(77+86*i,120,[8,4,2][i],W,32)))+step(dot(355,110,49,ink,B)+txt(355,121,'24',B,34),6)
  break
 default:throw Error('Unknown mathematics figure '+key)
 }
 return {formula,art:'<svg class="maArt" viewBox="0 0 440 218" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" text-anchor="middle">'+out+'</svg>'}
}
