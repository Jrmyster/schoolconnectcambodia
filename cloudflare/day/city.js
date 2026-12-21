// The river, campus and orchard are always present. Each subject adds a landmark.
const parcels=[
 ['River bridge','ស្ពានឆ្លងទន្លេ','geometry'],['Water & materials lab','មន្ទីរពិសោធន៍ទឹក និងសម្ភារៈ','general-chemistry'],['Forest reserve','ព្រៃអភិរក្ស','ecology'],['Solar factory','រោងចក្រថាមពលសូឡា','electrical-engineering'],
 ['Robotics lab','មន្ទីរពិសោធន៍រ៉ូបូត','computer-architecture'],['Hospital','មន្ទីរពេទ្យ','human-anatomy'],['Wetlands','ដីសើម','hydrology'],['Observatory','កន្លែងសង្កេតផ្កាយ','the-solar-system'],
 ['World library','បណ្ណាល័យពិភពលោក','khmer'],['Library','បណ្ណាល័យ','formal-logic'],['Heritage centre','មជ្ឈមណ្ឌលបេតិកភណ្ឌ','the-khmer-empire'],['Community hall','សាលាសហគមន៍','psychology'],
 ['Theatre','សាលល្ខោន','drawing'],['Smart rice farm','កសិដ្ឋានស្រូវឆ្លាតវៃ','rice-cultivation'],['Workshop','រោងជាង','carpentry'],['Sky garden','សួនលើអាកាស','smart-cities']
]
const lots=[[492,294],[236,306],[86,204],[864,228],[698,226],[164,233],[755,369],[320,170],[330,249],[586,220],[192,167],[480,161],[660,160],[865,316],[80,282],[797,154]]
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const round=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const box=(x,y,w,h,c,r=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const g=(x,y,body,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+body+'</g>'
const stroke=(d,c,w=2)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'
const fill=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
const fir=(x,y,s,i=0)=>g(x,y,box(-2,-25,4,26,'#643a36')+round(0,-26,13,'#0a6451')+round(-4,-32,10,i?'#94c45d':'#45ae77')+round(-6,-36,5,'#daef94'),s)
const palm=(x,y,s)=>g(x,y,stroke('M0 0Q-6-30 3-54','#5c4540',5)+repeat(6,i=>'<g transform="translate(3 -54) rotate('+(i*54-25)+')">'+fill('M0 0Q12-19 29 4Q19 0 0 0',i%2?'#72af5b':'#126257')+'</g>'),s)
const hall=(c,light,tall=45)=>box(-38,-tall,76,tall,'#ffdfa0')+fill('M38 0l12-7v-'+tall+'l-12 7Z','#bb7752')+repeat(3,i=>box(-31+22*i,-tall+8,16,tall-11,light,2)+box(-24+22*i,-tall+8,1,tall-11,'#eacc91'))+g(0,-tall,fill('M-47 3L-30-19H34L52 3Z',c)+stroke('M-48 1H52','#ffe48a',3)+fill('M-18 1L3-26L25 1Z','#ffd07f')+fill('M-11 0L3-18L18 0Z',c))
function landmark(i,n){
 const light=n>=3?'#ffef9c':'#136272',roof=['#d95536','#327197','#c74b5f','#168674'][i%4]
 let d=hall(roof,light)
 switch(i){
 case 0: d=stroke('M-118 7H118','#513e57',11)+stroke('M-118 3H118','#ffcb72',6)+[-51,51].map(x=>box(x-4,-45,8,74,'#ffdfa5')).join('')+stroke('M-118 3Q-65-3-51-45Q0 25 51-45Q86-5 118 3','#fff7cf',4)+repeat(9,j=>box(j*24-98,-18,2,20,'#fff7cf'));break
 case 1:d=box(-46,-36,90,37,'#99d3d8',9)+repeat(3,j=>g(-31+31*j,-37,round(0,0,16,'#d9fffb')+round(0,0,12,'#28a4be')+stroke('M-7 1q4-5 8 0t8 0','#ccfffb')));break
 case 2:d=repeat(10,j=>fir(j*33%91-42,Math.floor(j/4)*12-22,1+(j%4)/5,j%2));break
 case 3:d=repeat(4,j=>g(j%2*47-26,Math.floor(j/2)*22-24,box(-2,-12,4,14,'#335e65')+fill('M-17-29H22L17-7H-22Z','#2159a2')+stroke('M-17-29H22L17-7H-22ZM-19-18H19M-4-29L-9-7M10-29L5-7','#9fe4fa',1.5)));break
 case 4:d=hall('#255690',light)+box(-18,-64,36,23,'#d8fdfa',9)+box(-13,-59,26,13,'#0b3457',5)+round(-6,-53,3,'#65ffd6')+round(6,-53,3,'#65ffd6');break
 case 5:d=box(-37,-70,76,70,'#f9f2d9',5)+box(-43,-70,88,6,'#2c9589')+repeat(3,k=>box(-32,-30+k*10,66,6,light))+box(-5,-60,12,26,'#cf3e43')+box(-12,-53,26,12,'#cf3e43');break
 case 6:d=repeat(5,j=>g(j*19-40,(j%2)*6,round(0,0,14,'#4da55a')+fill('M0 0Q-18-21 0-13Q12-22 0 0','#ffbaca')+round(0,-6,4,'#ffdf82')));break
 case 7:d=round(0,-30,35,'#c8eaff')+box(-35,-32,70,32,'#5369a1')+box(-39,-33,78,5,'#ffe8ac')+stroke('M0-37L33-68','#1a4863',15)+stroke('M30-73L39-63','#ffe395',7);break
 case 9:case 10:d=hall(roof,light,35)+g(0,-37,hall('#ac3c31',light,22),.66)+stroke('M1-58V-89','#ffdf70',4);break
 case 13:d=repeat(5,j=>g(-58,j*8-32,fill('M0 0L30-9H125L95 0Z',j%2?'#bce066':'#efd775')))+g(20,-27,hall('#bb583c',light),.49);break
 case 15:d=repeat(4,j=>g(0,-j*21,box(-26,-22,51,24,light)+box(-32,-23,64,6,'#8ace71')+box(-30,-15,60,3,'#9de2f2')))+fir(0,-84,.73);break
 }
 return '<ellipse rx="55" ry="10" fill="#052c4638"/>'+d+(n>=3?fir(-42,3,.77,1):'')+(n>=6?g(45,5,box(-2,-34,4,34,'#405a56')+round(0,-33,12,'#fff8ac44')+round(0,-33,6,'#ffea91')):'')
}
function landscape(scores,period,selected=-1){
 const dark=period===0||period===5
 const sky=['#111842','#e27282','#389ad6','#397ee8','#93509e','#4b3c9a'][period]
 const glow=dark?'#805a8d':period===2||period===3?'#f4f8c2':'#ffd688'
 const sun=dark?'#f2f8ff':'#fff4a9'
 return '<svg class="sdLandscape" viewBox="0 0 960 405" aria-hidden="true"><defs><linearGradient id="sdSky" x2="0" y2="1"><stop stop-color="'+sky+'"/><stop offset="1" stop-color="'+glow+'"/></linearGradient><linearGradient id="sdWater" x2="0" y2="1"><stop stop-color="#85d9de"/><stop offset="1" stop-color="#136684"/></linearGradient></defs>'+
 box(0,0,960,180,'url(#sdSky)')+(lite?'':'<image href="'+feature('small'+[7,13,9,5,2,6][period])+'" x="0" y="0" height="175" width="960" preserveAspectRatio="xMidYMid slice" opacity="0.36"/>')+round(622,64,63,'#ffedab26')+round(622,64,38,sun)+
 (dark?repeat(80,i=>round(i*71%960,i*31%112,i%3*.46+.55,'#fffae699')):repeat(3,i=>g(90+i*295,39+i*12,fill('M-70 0Q-42-8-23-6Q-6-27 17-9Q38-12 67 0Z','#fff9db88'))))+
 fill('M0 118L86 63L152 101L260 45L377 113L491 78L568 125L690 81L767 107L870 56L960 109V202H0Z','#587c89')+
 fill('M0 118Q124 81 232 113T428 111T610 115T820 108L960 94V407H0Z','#20786e')+
 fill('M0 140Q247 121 406 142T960 120V405H0Z','#62ac73')+
 fill('M0 334Q240 386 372 264Q461 170 264 122L326 122Q581 200 632 257Q710 327 960 352V405H0Z','url(#sdWater)')+
 stroke('M0 246L342 212M86 300L307 134M0 176L390 193M571 124L581 235L939 298M541 192L955 184M718 136L670 271M824 148L865 334','#eed895',9)+
 repeat(29,i=>stroke('M'+(i*119%900+12)+' '+(359+i*47%43)+'h'+(i%4*9+16),'#cbfffb66',2))+
 repeat(13,i=>fir(i*73+21,136+Math.sin(i)*12,.46+i%4*.05,i%2))+
 g(410,202,hall('#bd4930','#175361'),.78)+palm(366,208,.77)+palm(38,324,1.3)+palm(945,290,1.2)+fir(909,250,.88)+
 lots.map(([x,y],i)=>({x,y,i})).sort((a,b)=>a.y-b.y).map(({x,y,i})=>g(x,y,
 (selected===i?'<ellipse rx="60" ry="16" stroke="#fff4a7" stroke-width="5" fill="#ffdc6670"/>':'')+
 (scores[i]?landmark(i,scores[i]):i===0||i===6?'':fir(7,0,.55)+fir(-10,4,.46,1))+
 (selected===i?g(0,scores[i]?-66:-45,fill('M0 8L-9-6H9Z','#ffe363')+round(0,-10,11,'#fff9cd')+round(0,-10,6,'#de6039')):''))).join('')+
 (html.dataset.sdSeason==='lantern'?repeat(9,i=>g(260+53*i,325+i%3*9,round(0,0,8,'#ff9044')+round(0,-2,5,'#ffef9a')+stroke('M-9 7H9','#ffdf92'))):'')+
 (html.dataset.sdSeason==='flowers'?repeat(18,i=>round(i*61%930,145+i*47%130,4,'#ffc0d6')):'')+
 '<g class="sdBoat">'+g(458,366,fill('M-51-9L48-9L28 2H-26Z','#803335')+box(-23,-23,42,14,'#ffdc79')+fill('M-31-21L-13-33H14L27-21Z','#d85b38')+stroke('M-86 5H-16M-60 12H27','#dbfcfb',2))+'</g>'+
 (dark?box(0,111,960,294,'#1e185331')+repeat(48,i=>round(13+i*97%941,135+i*63%157,1.9,'#ffe391')):'')+'</svg>'
}
