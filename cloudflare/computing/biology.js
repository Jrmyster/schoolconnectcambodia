// Biology · classroom-scale illustrations, fixed educational example, standard genetic code.
(()=>{
if(!document.getElementById("root"))return
const dna='ATGGCTTTCAAGGGTTAA'
const complement=s=>[...s].map(b=>({A:'T',T:'A',G:'C',C:'G'})[b]).join('')
const template=complement(dna)
const rna=complement(template).replaceAll('T','U')
const codons=rna.match(/.../g), code={AUG:'Met',GCU:'Ala',UUC:'Phe',AAG:'Lys',GGU:'Gly',UAA:'Stop'}
const chain=codons.map(c=>code[c])
const baseNames={A:'Adenine',G:'Guanine',C:'Cytosine',T:'Thymine',U:'Uracil'}
const palette={A:'#ffc56b',T:'#fa7d8e',G:'#53ddc3',C:'#76baff',U:'#d3a1ff'}
const dest='#learn/life/molecular-biology'
const $=(q,el=document)=>el.querySelector(q)
const node=(tag,c)=>Object.assign(document.createElement(tag),{className:c})
let lang=false,stage=1,pos=7,angle=-1,zoom=1,drag=null,run=0,panel
const tr=(e,k)=>lang?k:e
const cap=(s,c='#e1f3ff')=>'<b style="color:'+c+'">'+s+'</b>'
const button=(a,s,pressed)=>'<button type="button" data-bio="'+a+'" '+(pressed===undefined?'':'aria-pressed="'+pressed+'"')+'>'+s+'</button>'
const line=(x,y,X,Y,col='#7397aa',width=2,dash='')=>'<path d="M'+x+' '+y+' L'+X+' '+Y+'" stroke="'+col+'" stroke-width="'+width+'" stroke-linecap="round" stroke-dasharray="'+dash+'" fill="none"/>'
const text=(x,y,s,size=15,c='#e9f9ff',anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+c+'" font-size="'+size+'" font-weight="650">'+s+'</text>'
const circle=(x,y,r,c,b='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+w+'"/>'
const rect=(x,y,w,h,c,r=10,b='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+b+'"/>'
const pent=(x,y,r,c='#3ac5dc')=>'<polygon points="'+Array.from({length:5},(_,i)=>[x+r*Math.sin(2*Math.PI*i/5),y-r*Math.cos(2*Math.PI*i/5)].join(',')).join(' ')+'" fill="'+c+'" stroke="#c9faff" stroke-width="1.3"/>'
const base=(x,y,b,r=12)=>circle(x,y,r,palette[b])+text(x,y+r*.36,b,r*1.2,'#072037')
const pointer=(x,y,X,Y,label,side='start')=>line(x,y,X,Y,'#c9eaf0',1.25)+circle(x,y,2.4,'#fff')+text(X+(side==='start'?4:-4),Y+5,label,14,'#fff',side)
const dark='#071e30',gold='#ffdf8a',mint='#7eeee3',coral='#ff94ab'
const labels=()=>tr(['Cell','Helix','Nucleotide','RNA','Protein'],['កោសិកា','ខ្សែទ្វេ','នុយក្លេអូទីត','RNA','ប្រូតេអ៊ីន'])
const names=()=>tr(['Inside a cell','DNA double helix','One nucleotide','Transcription','Translation'],['ក្នុងកោសិកា','រចនាសម្ព័ន្ធខ្សែទ្វេ DNA','នុយក្លេអូទីតមួយ','ការចម្លងក្រម','ការបកប្រែក្រម'])
const max=()=>[3,dna.length-1,dna.length-1,rna.length,codons.length][stage]
const desc=()=>[
 tr('A human cell stores most of its DNA inside the nucleus. Each unreplicated chromosome contains one long double-stranded DNA molecule packaged with proteins.','កោសិកាមនុស្សផ្ទុក DNA ភាគច្រើនក្នុងណ្វៃយ៉ូ។ ក្រូម៉ូសូមមុនពេលចម្លងខ្លួនមានម៉ូលេគុល DNA ខ្សែទ្វេវែងមួយជាមួយប្រូតេអ៊ីន។'),
 tr('Two strands wind around each other in opposite directions. Sugar and phosphate alternate on the outside. Bases pair across the center. Drag sideways to rotate. Select a rung or move the slider.','ខ្សែពីររុំព័ទ្ធគ្នាក្នុងទិសផ្ទុយគ្នា។ ស្ករ និងផូស្វាតតម្រៀបឆ្លាស់គ្នានៅខាងក្រៅ។ បាសចាប់គូនៅកណ្ដាល។ អូសទៅចំហៀងដើម្បីបង្វិល រួចជ្រើសគូបាស។'),
 tr('Each nucleotide contains a phosphate group, a five-carbon sugar called deoxyribose, and one nitrogenous base. Covalent bonds link the sugars through phosphates. Hydrogen bonds join the bases across the two strands.','នុយក្លេអូទីតមួយមានក្រុមផូស្វាត ស្ករឌីអុកស៊ីរីបូសមានកាបូនប្រាំ និងបាសអាសូតមួយ។ ស្ពានផូស្វាតភ្ជាប់ស្ករដោយសម្ព័ន្ធកូវ៉ាឡង់។ សម្ព័ន្ធអ៊ីដ្រូសែនភ្ជាប់បាសរវាងខ្សែទាំងពីរ។'),
 tr('In the nucleus, RNA polymerase reads the DNA template from 3′ to 5′. It builds a complementary RNA strand from 5′ to 3′. RNA uses uracil (U) where DNA uses thymine (T).','ក្នុងណ្វៃយ៉ូ អង់ស៊ីម RNA ប៉ូលីមេរ៉ាសអានខ្សែពុម្ព DNA ពី 3′ ទៅ 5′ និងបង្កើតខ្សែ RNA បំពេញគ្នាពី 5′ ទៅ 3′។ RNA ប្រើអ៊ុយរ៉ាស៊ីល (U) ជំនួសទីមីន (T)។'),
 tr('A ribosome reads the mRNA from 5′ to 3′ in three-letter codons. Transfer RNA (tRNA) matches a codon with its anticodon and delivers an amino acid. The ribosome forms peptide bonds, growing a chain.','រីបូសូមអាន mRNA ពី 5′ ទៅ 3′ ម្ដងបីបាស ហៅថាកូដុង។ tRNA មានអង់ទីកូដុងដែលផ្គូផ្គងកូដុង និងនាំអាស៊ីតអាមីណូមក។ រីបូសូមបង្កើតសម្ព័ន្ធប៉ិបទីតដើម្បីបន្តខ្សែ។')
][stage]
function cell(){
 let g=circle(147,156,117,'url(#bioCell)','#4ec8c2',4)+circle(147,156,109,'none','#2f7385',1)
 for(let i=0;i<38;i++){let a=i*2.4,r=68+(i*7%34);g+=circle(147+r*Math.cos(a),156+r*Math.sin(a),i%3+1,'#3591a3')}
 g+=circle(147,156,61,'url(#bioNucleus)',pos===0?gold:'#bea8ff',4)+circle(147,156,55,'none','#c1b5ff')
 for(let i=0;i<8;i++)g+=circle(147+59*Math.cos(i*.7854),156+59*Math.sin(i*.7854),3,dark)
 for(let i=0;i<4;i++)g+='<path d="M116 '+(132+i*14)+'q-6 -16 13 -7t21 1t23 0t7 10" fill="none" stroke="#dfcdff" stroke-width="3"/>'
 g+=pointer(57,84,24,30,tr('Cell','កោសិកា'))+pointer(173,107,218,66,tr('Nucleus','ណ្វៃយ៉ូ'))+line(186,148,314,139,'#aac7de',1.5,'5 5')
 for(let j=0;j<2;j++)g+='<path d="M'+(319+j*46)+' 100 Q'+(314+j*58)+' 139 342 153 Q'+(370-j*56)+' 170 '+(368-j*52)+' 208" fill="none" stroke="'+(pos===1?gold:'#b59dfb')+'" stroke-linecap="round" stroke-width="17"/>'
 g+=circle(342,154,10,coral)+text(340,239,tr('Chromosome','ក្រូម៉ូសូម'),14)+line(320,213,249,293,'#93b1c8',1.3,'5 5')
 g+=text(28,305,tr('DNA around histone proteins','DNA រុំជុំវិញប្រូតេអ៊ីនអ៊ីស្តូន'),15,mint,'start')
 for(let i=0;i<5;i++){let x=60+i*76;g+=line(x-38,350,x+38,350,mint,3)+circle(x,350,23,'url(#bioNucleus)',pos===2?gold:'#aaa0ff',2)
 for(let j=0;j<3;j++)g+='<ellipse cx="'+x+'" cy="'+(340+j*10)+'" rx="28" ry="9" fill="none" stroke="#67daca" stroke-width="3" transform="rotate(-13 '+x+' 350)"/>'}
 g+=text(210,406,tr('Chromatin','ក្រូម៉ាទីន'),16)+line(361,377,380,431,'#93b1c8',1.5,'4 4')
 for(let j=0;j<26;j++){let x=40+j*13,y=451+Math.sin(j*.43)*17;g+=line(x,y,x,902-y,palette[dna[j%18]],3)+circle(x,y,4,pos===3?gold:mint)+circle(x,902-y,4,coral)}
 return g+text(210,499,tr('Double helix','ខ្សែទ្វេ DNA'),16,gold)
}
function helix(){
 let objects=[],selected=[]
 let add=(z,s)=>objects.push([z,s])
 const coord=(i,side)=>{
 const a=angle+i*2*Math.PI/10.5+side*Math.PI
 return [210+105*Math.cos(a)*zoom,59+i*23,Math.sin(a)]
 }
 for(let i=0;i<dna.length;i++){
 const y=59+i*23,p=coord(i,0),q=coord(i,1),b=dna[i],c=template[i]
 const hot=i===pos
 if(hot)selected=[p,q]
 for(let j=0;j<2;j++){
 let [x,Y,z]=coord(i,j),X=210+(x-210)*.34
 if(i<dna.length-1){
 let [x2,y2,z2]=coord(i+1,j),[xp,yp,zp]=coord(i+.5,j)
 add((z+zp)/2,line(x,y,xp,yp,j?'#d0628e':'#349ab7',6))
 add((z2+zp)/2,line(xp,yp,x2,y2,j?'#d0628e':'#349ab7',6))
 add(zp+.01,circle(xp,yp,4.5,gold,'#fff4c9'))
 }
 add(z*.63,line(x,Y,X,Y,palette[j?c:b],hot?8:5))
 add(z+.03,pent(x,Y,hot?9:6.8,j?coral:'#4adcd5'))
 if(Math.abs(x-210)>32)add(2+z*.34,base(X,y,j?c:b,hot?11:9))
 else add(z*.34,circle(X,y,5,palette[j?c:b]))
 }
 add(0,line(210+(p[0]-210)*.24,y,210+(q[0]-210)*.24,y,'#a9c4d6',2,'2 4'))
 }
 let g=rect(93,46+pos*23,234,26,'#ffdb6b17',8,'#ddaf59')
 g+=objects.sort((a,b)=>a[0]-b[0]).map(o=>o[1]).join('')
 for(let side=0;side<2;side++)for(let i of [0,17]){
 let [x,y]=coord(i,side)
 let dir=x<210?-1:1
 if(Math.abs(x-210)<1)dir=side?1:-1
 g+=text(x+dir*16,y+(i?25:-15),(side===0)===(i===0)?'5′':'3′',15,side?coral:mint)
 }
 const [p,q]=selected
 const edge=p[0]<q[0]?p:q
 let [xp,yp]=coord(pos===17?16.5:pos+.5,edge===p?0:1)
 g+=pointer(edge[0],edge[1],66,edge[1]-22,tr('Sugar','ស្ករ'),'end')+pointer(xp,yp,87,edge[1]+26,tr('Phosphate','ផូស្វាត'),'end')
 g+=text(402,p[1]+5,dna[pos]+'–'+template[pos],17,gold,'end')
 return g+text(210,21,tr('Sugar–phosphate backbones','គ្រោងឆ្អឹងស្ករ និងផូស្វាត'),15)+text(210,500,tr('Base pairs · hydrogen bonds','គូបាស · សម្ព័ន្ធអ៊ីដ្រូសែន'),14,mint)
}
function nucleotide(){
 let g=rect(24,142,191,185,'#0e3d46',20,'#54ead0')+text(120,167,tr('Nucleotide','នុយក្លេអូទីត'),16,mint)
 for(let x of [69,351]){
 const other=x>200
 g+=line(x,61,x,444,'#5c92ae',5)
 for(let y of [100,253,402]){
 let py=other?y+56:y-56
 g+=circle(x,py,18,gold)+text(x,py+6,'P',17,dark)+pent(x,y,28,other?coral:mint)
 if(y!==253)g+=line(x+28*(other?-1:1),y,other?260:160,y,'#6693a7',10)
 }
 g+=text(x,20,other?'3′':'5′',15)+text(x,502,other?'5′':'3′',15)
 }
 let count='AT'.includes(dna[pos])?2:3
 for(let j=0;j<count;j++)g+=line(188,245+j*10,232,245+j*10,'#e2efff',2,'3 5')
 g+=line(96,253,135,253,mint,6)+line(285,253,324,253,coral,6)
 g+=base(161,253,dna[pos],28)+base(259,253,template[pos],28)
 return g+pointer(69,197,106,206,tr('Phosphate','ផូស្វាត'))+pointer(69,262,98,303,tr('Sugar','ស្ករ'))+pointer(259,222,241,186,tr('Base','បាស'))+pointer(212,266,176,350,tr('H bonds','សម្ព័ន្ធ H'))+text(210,454,tr('Covalent backbone','គ្រោងសម្ព័ន្ធកូវ៉ាឡង់'),14,mint)
}
function transcription(){
 let g=text(19,33,tr('Coding DNA','ខ្សែ DNA ផ្ទុកក្រម'),17,mint,'start')+text(19,194,tr('Template DNA · read 3′ → 5′','ខ្សែពុម្ព DNA · អាន 3′ → 5′'),16,coral,'start')
 const at=Math.min(pos,17),X=i=>39+20*i
 g+=rect(X(at)-19,52,38,222,'#ffcf6325',18,'#ebce78')
 for(let i=0;i<18;i++){
 const x=X(i),open=Math.abs(i-at)<2
 const y=open?69:90,Y=open?149:131
 if(!open)g+=line(x,y+10,x,Y-10,'#5da5b4',2,'3 4')
 g+=base(x,y,dna[i],9.5)+base(x,Y,template[i],9.5)
 if(i<pos)g+=base(x,249,rna[i],9.5)
 }
 for(let [y,start] of [[95,true],[136,false],[254,true]])g+=text(15,y,start?'5′':'3′',14)+text(y===254?X(pos)+3:405,y,start?'3′':'5′',14)
 g+=text(20,225,tr('RNA transcript','ខ្សែ RNA'),15,gold,'start')
 g+=line(X(at),275,210,300,gold,1.3)+rect(99,300,222,38,gold,18)+text(210,325,tr('RNA polymerase','RNA ប៉ូលីមេរ៉ាស'),17,dark)
 g+=text(20,375,tr('Nucleus','ណ្វៃយ៉ូ'),15,coral,'start')
 for(let y of [400,411])g+=line(15,y,180,y,'#888bd8',5)+line(240,y,405,y,'#888bd8',5)
 g+=text(323,392,tr('Nuclear pore','រន្ធណ្វៃយ៉ូ'),14)
 if(pos===18)g+=line(210,355,210,458,mint,3)+text(210,467,'▼',20,mint)+text(207,494,tr('Processed mRNA','mRNA ក្រោយកែច្នៃ'),15,mint)
 return g+text(18,451,tr('Cytoplasm','ស៊ីតូប្លាស'),15,coral,'start')
}
function translation(){
 const done=pos===6,j=Math.min(pos,5),cx=50+j*64
 let g=text(210,29,tr('Growing amino acid chain','ខ្សែអាស៊ីតអាមីណូកំពុងលូតលាស់'),16,mint)
 if(!done)g+=rect(cx-47,136,94,175,'#3b5489',45,'#78acf6')+rect(cx-44,323,88,48,'#2b6685',20,'#71ade8')
 for(let k=0;k<6;k++){
 let x=50+k*64
 g+=rect(x-30,298,60,35,k===j&&!done?gold:'#173b52',7)+text(x,321,codons[k],17,k===j&&!done?dark:'#ecfcff')
 if(k<pos&&k<5)g+=text(x,80,chain[k],14)+circle(x,103,13,[gold,mint,coral,'#a7beff','#abed80'][k])+(k?line(x-51,103,x-13,103,mint,3):'')
 }
 if(pos&&!done)g+=line(50+(pos-1)*64,116,cx,160,'#cce6dd',2,'3 4')
 if(!done&&j<5){
 const ac=[...codons[j]].map(b=>({A:'U',U:'A',C:'G',G:'C'})[b]).join('')
 g+=circle(cx,161,16,gold)+text(cx,166,chain[j],12,dark)+line(cx,177,cx,255,mint,8)+line(cx-18,211,cx+18,211,mint,8)
 g+=text(cx,282,ac,18,gold)
 const left=cx>210
 g+=pointer(cx,212,cx+(left?-68:68),206,'tRNA',left?'end':'start')+pointer(cx,286,cx+(left?-54:54),264,tr('Anticodon','អង់ទីកូដុង'),left?'end':'start')
 }else if(!done)g+=text(248,229,tr('Release factor →','កត្តាបញ្ចេញ →'),16,gold)+rect(cx-10,208,20,74,coral)
 if(!done)g+=pointer(cx,349,cx+(cx>210?-64:64),370,tr('Ribosome','រីបូសូម'),cx>210?'end':'start')
 return g+text(210,411,'5′    mRNA     →     3′',18,mint)+text(210,454,done?'Met – Ala – Phe – Lys – Gly':codons[j]+'   →   '+chain[j],21,gold)+text(210,492,done?tr('Peptide released','បញ្ចេញខ្សែប៉ិបទីត'):tr('One codon at a time','ម្ដងមួយកូដុង'),15)
}
const bioCSS=/*BIOSTYLE*/
const defs='<defs><radialGradient id="bioCell" cx=".3" cy=".25" r=".8"><stop stop-color="#1e7580"/><stop offset="1" stop-color="#0c3f58"/></radialGradient><radialGradient id="bioNucleus"><stop stop-color="#976bcc"/><stop offset="1" stop-color="#463878"/></radialGradient></defs>'
const data=()=>{
 const marks=(s,k)=>s.split('').map((v,i)=>'<span style="color:'+palette[v]+'" '+(i===k?'class="here"':'')+'>'+v+'</span>'+((i+1)%3===0?' ':'')).join('')
 const pair=Math.min(stage===3?pos:stage===4?pos*3:pos,17)
 const row=(sign,s,k)=>'<code>'+sign+' '+marks(s,k)+'</code>'
 return '<div class="seq">'+row('5′',dna,pair)+'<small>'+tr('Coding DNA','ខ្សែផ្ទុកក្រម')+' · 3′</small>'+row('3′',template,pair)+'<small>'+tr('Template DNA','ខ្សែពុម្ព')+' · 5′</small>'+(stage>2?row('5′',rna.slice(0,stage===3?pos:18),pair)+'<small>RNA · 3′</small>':'')+'</div>'
}
function note(){
 if(stage===0)return tr(['A double membrane surrounds the nucleus. Pores let processed mRNA reach the cytoplasm.','The X shows a condensed, replicated chromosome. Its two sister chromatids each carry one double helix.','DNA wraps around histones to form nucleosomes. DNA and associated proteins form chromatin.','A gene is a stretch of DNA. Cells can copy its information without moving the chromosome out of the nucleus.'],['ភ្នាសពីរស្រទាប់ព័ទ្ធជុំវិញណ្វៃយ៉ូ។ រន្ធអនុញ្ញាតឱ្យ mRNA ចេញទៅស៊ីតូប្លាស។','រាង X បង្ហាញក្រូម៉ូសូមរួញខ្លីក្រោយចម្លងខ្លួន។ ក្រូម៉ាទីតនីមួយៗមាន DNA ខ្សែទ្វេមួយ។','DNA រុំជុំវិញអ៊ីស្តូនបង្កើតជានុយក្លេអូសូម។ DNA និងប្រូតេអ៊ីនបង្កើតជាក្រូម៉ាទីន។','ហ្សែនជាផ្នែកនៃ DNA។ កោសិកាអាចចម្លងព័ត៌មានដោយមិនចាំបាច់យកក្រូម៉ូសូមចេញពីណ្វៃយ៉ូ។'])[pos]
 if(stage<=2){
 const b=dna[pos],c=template[pos],n='AT'.includes(b)?2:3
 return cap(b+' · '+baseNames[b],palette[b])+' + '+cap(c+' · '+baseNames[c],palette[c])+'<br>'+n+' '+tr('hydrogen bonds. The 5′ and 3′ labels refer to carbon positions on the sugar and show each strand’s direction.','សម្ព័ន្ធអ៊ីដ្រូសែន។ លេខ 5′ និង 3′ សំដៅទីតាំងកាបូនលើស្ករ និងបង្ហាញទិសខ្សែនីមួយៗ។')
 }
 if(stage===3)return pos===18?tr('A human cell typically adds a cap and a poly(A) tail and removes introns when present. The mature message leaves through a nuclear pore. Here we show only the coding region.','ជាធម្មតាកោសិកាមនុស្សបន្ថែមគម្រប និងកន្ទុយ poly(A) ហើយដកអាំងត្រុងចេញប្រសិនបើមាន។ mRNA ចេញតាមរន្ធណ្វៃយ៉ូ។ នៅទីនេះបង្ហាញតែផ្នែកផ្ទុកក្រម។'):tr('Next template base','បាសពុម្ពបន្ទាប់')+' '+cap(template[pos],palette[template[pos]])+' → RNA '+cap(rna[pos],palette[rna[pos]])+'. '+tr('The new strand grows at its 3′ end.','ខ្សែថ្មីលូតលាស់ត្រង់ចុង 3′។')
 return pos===6?tr('The five-amino-acid peptide is released. Longer polypeptides fold and may be modified or join other chains to form working proteins.','ខ្សែប៉ិបទីតមានអាស៊ីតអាមីណូប្រាំត្រូវបានបញ្ចេញ។ ខ្សែវែងបត់ចូលគ្នា ហើយអាចត្រូវបានកែច្នៃ ឬរួមជាមួយខ្សែផ្សេងបង្កើតជាប្រូតេអ៊ីន។'):pos===5?tr('UAA is a stop signal. A release factor enters instead of a tRNA. No sixth amino acid is added.','UAA ជាសញ្ញាបញ្ឈប់។ កត្តាបញ្ចេញចូលជំនួស tRNA។ គ្មានការបន្ថែមអាស៊ីតអាមីណូទីប្រាំមួយទេ។'):tr('Next codon','កូដុងបន្ទាប់')+' '+cap(codons[pos],gold)+' → '+tr(['methionine (start)','alanine','phenylalanine','lysine','glycine'],['មេទីយ៉ូនីន (ចាប់ផ្ដើម)','អាឡានីន','ផេនីលអាឡានីន','លីស៊ីន','គ្លីស៊ីន'])[pos]+'. '+tr('The anticodon is shown 3′ to 5′.','អង់ទីកូដុងត្រូវបានបង្ហាញពី 3′ ទៅ 5′។')
}
function quiz(){
 const [q,opts,right,why]=[
 [tr('Which proteins help pack DNA?','តើប្រូតេអ៊ីនណាជួយរុំ DNA?'),['tRNA',tr('Histones','អ៊ីស្តូន'),'mRNA'],1,tr('DNA winds around histone proteins.','DNA រុំជុំវិញប្រូតេអ៊ីនអ៊ីស្តូន។')],
 [tr('Which DNA base pairs with guanine?','តើបាស DNA ណាចាប់គូជាមួយក្វានីន?'),['A','T','C'],2,tr('G pairs with C through three hydrogen bonds.','G ចាប់គូជាមួយ C ដោយសម្ព័ន្ធអ៊ីដ្រូសែនបី។')],
 [tr('Which part differs among A, T, G and C nucleotides?','តើផ្នែកណាខុសគ្នាក្នុងនុយក្លេអូទីត A T G និង C?'),[tr('Base','បាស'),tr('Sugar','ស្ករ'),tr('Phosphate','ផូស្វាត')],0,tr('The sugar and phosphate form the repeating backbone.','ស្ករ និងផូស្វាតបង្កើតជាគ្រោងដដែលៗ។')],
 [tr('DNA template 3′–TAC–5′ gives which RNA?','ខ្សែពុម្ព 3′–TAC–5′ ផ្ដល់ RNA មួយណា?'),['5′–ATG–3′','5′–AUG–3′','5′–UAC–3′'],1,tr('T pairs with A, A with U, and C with G.','T គូ A, A គូ U និង C គូ G។')],
 [tr('Six codons include one stop. How many amino acids?','កូដុងប្រាំមួយមានមួយបញ្ឈប់។ តើមានអាស៊ីតអាមីណូប៉ុន្មាន?'),['6','4','5'],2,tr('AUG adds methionine. UAA signals release.','AUG បន្ថែមមេទីយ៉ូនីន។ UAA បញ្ជាឱ្យបញ្ចេញ។')]
 ][stage]
 return '<h4>'+tr('Check your understanding','សាកល្បងចំណេះដឹង')+'</h4><p>'+q+'</p><div class="answers">'+opts.map((a,i)=>button('answer'+(i===right?'Yes':'No'),a)).join('')+'</div><p class="feedback" role="status" data-why="'+why+'"></p>'
}
let ui
const el=q=>$(q,ui)
function draw(full=true){
 if(!ui)return
 const svg=el('svg');svg.innerHTML=defs+[cell,helix,nucleotide,transcription,translation][stage]()
 if(!full)return
 el('input').value=pos
 el('output').textContent=stage===0?tr(['Nucleus','Chromosome','Chromatin','DNA'],['ណ្វៃយ៉ូ','ក្រូម៉ូសូម','ក្រូម៉ាទីន','DNA'])[pos]:(stage<3?tr('Pair ','គូទី ')+(pos+1):stage===3?tr('Bases copied ','បាសបានចម្លង ')+pos:tr('Codons read ','កូដុងបានអាន ')+pos)+' / '+(stage<3?max()+1:max())
 el('.note').innerHTML=note()
 el('.sequences').innerHTML=stage?data():''
 el('[data-bio="minus"]').disabled=pos===0
 el('[data-bio="plus"]').disabled=pos===max()
}
function stop(){
 clearInterval(run);run=0
 if(ui&&el('[data-bio="play"]'))el('[data-bio="play"]').textContent=stage===1?tr('Rotate','បង្វិល'):tr('Play','ចាប់ផ្ដើម')
}
function play(){
 if(run)return stop()
 if(pos===max()&&stage!==1)pos=0
 el('[data-bio="play"]').textContent=tr('Pause','ផ្អាក')
 run=setInterval(()=>{
 if(!panel.isConnected||document.hidden){stop();return}
 if(stage===1){angle+=.028;draw(false);return}
 pos=Math.min(pos+1,max());draw();if(pos===max())stop()
 },stage===1?50:stage===3?640:1300)
}
function render(){
 stop()
 ui.innerHTML='<style>'+bioCSS+'</style><section lang="'+(lang?'km':'en')+'"><header><div><small>'+tr('LIFE SCIENCES   /   INTERACTIVE LAB','ជីវវិទ្យា   /   ពិសោធន៍')+'</small><h2>'+tr('DNA to protein','ពី DNA ទៅប្រូតេអ៊ីន')+'</h2></div>'+button('reset',tr('Reset','កំណត់ឡើងវិញ'))+'</header><nav aria-label="'+tr('Explore DNA','សិក្សា DNA')+'">'+labels().map((l,i)=>button('tab'+i,'0'+(1+i)+' · '+l,stage===i)).join('')+'</nav><div class="columns"><div class="diagram"><svg tabindex="0" role="img" aria-label="'+names()[stage]+'" viewBox="0 0 420 520"></svg><div class="legend">'+(stage===0?tr('Zoom sequence · schematic, not to scale','លំដាប់ពង្រីក · រូបគំរូ'):stage===4?tr('mRNA · tRNA · polypeptide','mRNA · tRNA · ប៉ូលីប៉ិបទីត'):[...'ATGC'+(stage===3?'U':'')].map(x=>cap(x+' '+baseNames[x],palette[x])).join(' '))+'</div><div class="controls">'+button('minus','−')+'<input aria-label="'+names()[stage]+'" type="range" min="0" max="'+max()+'" value="'+pos+'">'+button('plus','+')+(stage!==2?button('play',stage===1?tr('Rotate','បង្វិល'):tr('Play','ចាប់ផ្ដើម')):'')+'</div><output></output></div><div class="read"><h3>'+names()[stage]+'</h3><p>'+desc()+'</p><div class="note" aria-live="polite"></div><div class="sequences"></div><div class="next">'+button('next',stage===4?tr('Back to the cell','ត្រឡប់ទៅកោសិកា'):tr('Next · ','បន្ទាប់ · ')+names()[stage+1]+' →')+'</div><div class="quiz">'+quiz()+'</div></div></div><details><summary>'+tr('About the model and sources','អំពីគំរូ និងឯកសារយោង')+'</summary><p>'+tr('An idealized human cell and an illustrative 18-base-pair coding region. The helix has about 10.5 pairs per turn. Sizes, groove spacing and the cellular machinery are simplified. The turquoise and pink pentagons are sugars. Gold circles are phosphates. Some genes produce functional RNA without making a protein.','គំរូកោសិកាមនុស្ស និងផ្នែកផ្ទុកក្រមមាន ១៨ គូបាស។ មួយជុំមានប្រហែល ១០,៥ គូបាស។ ទំហំ និងរូបរាងត្រូវបានសម្រួល។ បញ្ចកោណជាស្ករ និងរង្វង់មាសជាផូស្វាត។ ហ្សែនខ្លះបង្កើត RNA ដោយមិនផ្ដល់ប្រូតេអ៊ីន។')+'</p><a href="https://medlineplus.gov/genetics/understanding/howgeneswork/makingprotein/" target="_blank" rel="noopener">MedlinePlus Genetics ↗</a> · <a href="https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi" target="_blank" rel="noopener">NCBI · Genetic codes ↗</a></details></section>'
 el('input').oninput=e=>{stop();pos=Number(e.target.value);draw()}
 const s=el('svg')
 s.style.touchAction=stage===1?'pan-y':'auto'
 s.onpointerdown=e=>{if(stage!==1)return;stop();drag=[e.clientX,angle];s.setPointerCapture(e.pointerId)}
 s.onpointermove=e=>{if(!drag)return;angle=drag[1]+(e.clientX-drag[0])*.016;draw(false)}
 s.onpointerup=e=>{if(!drag)return;if(Math.abs(e.clientX-drag[0])<5){const box=s.getBoundingClientRect();pos=Math.min(17,Math.max(0,Math.round(((e.clientY-box.top)/box.height*520-59)/23)));draw()}drag=null}
 s.onpointercancel=()=>drag=null
 s.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();stop();if(stage===1&&['ArrowLeft','ArrowRight'].includes(e.key))angle+=e.key==='ArrowLeft'?-.18:.18;else pos=Math.min(max(),Math.max(0,pos+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)));draw()}
 draw()
}
function click(e){
 const b=e.target.closest('button');if(!b)return
 const act=b.dataset.bio
 if(act.startsWith('answer')){
 const correct=act==='answerYes'
 el('.feedback').textContent=(correct?tr('Correct. ','ត្រឹមត្រូវ។ '):tr('Try again. ','សាកម្ដងទៀត។ '))+el('.feedback').dataset.why
 return
 }
 if(act==='play')return play()
 stop()
 if(act==='minus'||act==='plus'){pos=Math.min(max(),Math.max(0,pos+(act==='minus'?-1:1)));draw();return}
 const prev=stage
 stage=act==='reset'?1:act==='next'?(stage+1)%5:Number(act.slice(3))
 pos=act==='reset'?7:([1,2].includes(stage)?([1,2].includes(prev)?pos:7):0)
 angle=-1;drag=null;render()
 el('[data-bio="tab'+stage+'"]').focus({preventScroll:true})
 if(panel.getBoundingClientRect().top<0)panel.scrollIntoView({block:'start'})
}
function refresh(){
 const h=location.hash,legacy=location.pathname==='/biology',km=/[ក-៿]/.test($(legacy?'main h1':'.sixBar a')?.textContent||'')
 if(location.pathname==='/launchpad'){
   for(const a of document.querySelectorAll('a[href="https://www.kh.emb-japan.go.jp/itpr_en/jis_mext.html"]'))a.href='https://www.kh.emb-japan.go.jp/itpr_en/11_000001_01278.html'
   for(const a of document.querySelectorAll('a[href="https://kh.usembassy.gov/education-culture/fulbright-program/"]'))a.href='https://kh.usembassy.gov/fulbright-foreign-student-program/'
   return
 }
 const point=legacy?$('main h1'):$('.courses .cxNav')
 if((!legacy&&h!==dest)||!point||$('.courses .cxPlay')){
 if(panel?.isConnected)panel.remove()
 stop();return
 }

 if(panel?.isConnected&&lang===km)return
 if(!panel?.isConnected){
 panel=node('div','sccDNA');panel.id='dna-lab';panel.style.scrollMarginTop='80px'
 if(legacy)panel.style.cssText='width:100%;max-width:1040px;margin:18px auto;text-align:left;scroll-margin-top:88px'
 ui=panel.attachShadow({mode:'open'});ui.addEventListener('click',click);point.after(panel)
 }
 lang=km;render()
}
let queued=false
function queue(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh()})}
new MutationObserver(queue).observe($('#root'),{childList:true,subtree:true})
window.addEventListener('hashchange',queue);refresh()
})()
