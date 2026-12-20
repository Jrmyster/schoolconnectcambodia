let pathA=0,pathB=2,prevent=false,stress=10
const paths=[[80,75,86,80],[92,65,52,83],[98,34,43,60],[84,73,47,16],[25,29,32,39],[0,0,0,0]]
const measures=names('Production|ផលិតកម្ម|Access|ការទទួលបាន|Ecosystems|ប្រព័ន្ធអេកូឡូស៊ី|Freedom|សេរីភាព')
const labels=names('Output|ទិន្នផល|Access|លទ្ធភាពប្រើប្រាស់|Nature|ធម្មជាតិ|Hours free|ម៉ោងទំនេរ')
function worldsLab(){
 const f=pathA,other=pathB,base=paths[f],v=worlds[f]
 const pressure=L>=2?stress:0
 const scores=(i,improve)=>paths[i].map((val,j)=>clip(val+(improve?[[ -4,13,7,0],[-6,19,-2,6],[-5,33,0,9],[-2,0,0,42],[23,30,5,7],[56,60,59,74]][i][j]:0)-(j===1?pressure:0),0,100))
 const A=scores(f,prevent),B=scores(other,false)
 scene={world:prevent&&f===5?0:f,amount:A[0]/100}
 if(prevent&&f!==5)scene.world=[0,0,1,1,2][f]
 view(v[0],pick(t('Your world','ពិភពរបស់អ្នក'),worlds.map(r=>r[0]),f,n=>{pathA=n;prevent=false;if(pathB===n)pathB=(n+1)%6})+
 (sub?pick(t('Compare against','ប្រៀបធៀបនឹង'),worlds.map(r=>r[0]),other,n=>pathB=n):'')+p(v[1])+
 row(btn(prevent?t('Undo decision','ដកសេចក្ដីសម្រេច'):v[2],()=>prevent=!prevent,prevent))+
 (L>=2?step(t('Supply disruption','ការរាំងស្ទះផ្គត់ផ្គង់'),stress,0,40,5,n=>stress=n):'')+
 (f===5?note(t('An empty city is an illustration. No one returns from extinction. Rewind changes the earlier history.','ទីក្រុងទទេជារូបតំណាង។ មនុស្សមិនអាចត្រឡប់ក្រោយការផុតពូជទេ។ ការថយក្រោយប្ដូរប្រវត្តិមុននោះ។')):''),
 p(v[0]+(sub?' / '+worlds[other][0]:'')+' · '+t('Story scores, 0–100','ពិន្ទុសាច់រឿង 0–100'))+
 bars(measures,A,sub?B:null)+p(t('These scores illustrate a trade-off. Would you give freedom and output the same weight? Compare again after one intervention.','ពិន្ទុបង្ហាញការដោះដូរ។ តើសេរីភាពនិងផលិតកម្មគួរមានទម្ងន់ស្មើទេ? សាកប្រៀបធៀបក្រោយកែប្រែមួយ។')))
}
// Ownership, public services, environmental safeguards, non-cash allocation,
// health and housing priority, work condition, installed automation.
const presets=[[10,10,30,0,40,1,50],[24,42,62,0,60,0,50],[62,12,32,0,35,0,50],[10,64,53,1,74,0,50],[60,17,47,0,43,1,50],[55,21,48,0,53,0,50],[6,73,76,2,70,0,50],[18,58,61,2,65,1,50],[43,41,82,2,57,0,90],[40,32,52,1,52,0,50]]
// Each ownership example sets an editable split of surplus. No owner has a hidden productivity bonus.
const owners=names('Private investors|វិនិយោគិនឯកជន|Workers|កម្មករ|Public trust|មូលនិធិសាធារណៈ|Mixed|ចម្រុះ')
const defaultOwners=[0,3,3,2,1,2,2,2,3,3]
let owner=defaultOwners[4]
let model=4,rules=presets[model].slice(),years=100,growth=12,resource=90,reference=null
function economy(r,years,rate){
 let [shared,publicPart,protection,mode,care,work,bots]=r.map(x=>x/100)
 mode=r[3];work=r[5]
 let capital=50,nature=resource,access=60,output=70,free=0,trend=[]
 for(let y=0;y<=years;y++){
  output=Math.min(150,(40+capital*.65)*(1+bots*.65)*(.54+.005*nature))
  let supply=output*(.42+shared*.47+publicPart*.52+.1*work)
  access=clip(supply+Math.min(care,1-care)*20-6-(mode===2?4:0)-work*9,0,100)
  free=clip(2+5*bots-2*work+publicPart,0,8)
  if(y%10===0)trend.push([y,Math.round(output),Math.round(access),Math.round(nature)])
  if(y===years)break
  capital=clip(capital+(1-shared-publicPart)*rate/10+access*.008-.45,0,125)
  nature=clip(nature+.22+protection*.83-output*.006,0,100)
 }
 return {values:[output,access,nature,free],trend}
}
function shareLab(){
 let [sh,pub,green,mode,care,work,bots]=rules
 const e=economy(rules,years,growth),V=e.values
 scene={amount:bots/100,world:V[2]>78?0:V[2]<28?4:V[1]<45?2:1}
 const edit=(i,v)=>{rules[i]=v;if(i===0||i===1)rules[1-i]=Math.min(rules[1-i],100-v)}
 const changes=pick(t('Who owns the machines?','តើអ្នកណាជាម្ចាស់ម៉ាស៊ីន?'),owners,owner,n=>{
  owner=n
  const [cash,services]=[[10,10],[60,17],[20,60],[40,32]][n]
  rules[0]=cash;rules[1]=services
 })+p(t('Each owner starts with a different proposal. Edit it below. Ownership alone does not set the outcome.','ម្ចាស់នីមួយៗមានសំណើខុសគ្នា។ កែវាខាងក្រោម។ ភាពជាម្ចាស់តែមួយមុខមិនកំណត់លទ្ធផលទេ។'))+
 step(t('Share of surplus to people · %','ចែកផលលើសដល់មនុស្ស · %'),sh,0,100,5,n=>edit(0,n))+
 step(t('Public services · %','សេវារដ្ឋ · %'),pub,0,100,5,n=>edit(1,n))+
 note(t('Left to reinvest · ','នៅសល់វិនិយោគ · ')+(100-sh-pub)+'%')+
 step(t('Automation · %','ស្វ័យប្រវត្តិកម្ម · %'),bots,0,100,10,n=>edit(6,n))
 const menu=pick(t('Starting system','ប្រព័ន្ធដើម'),models.map(r=>r[0]),model,n=>{model=n;owner=defaultOwners[n];rules=presets[n].slice()})
 view(models[model][0],menu+p(models[model][1])+(sub?changes+
 pick(t('Allocation','ការចែកចាយ'),names('Money|ប្រាក់|Cash + services|ប្រាក់និងសេវា|Needs register|បញ្ជីតម្រូវការ'),mode,n=>edit(3,n))+
 pick(t('Work required for access?','ត្រូវធ្វើការទើបទទួលបាន?'),names('No|ទេ|Yes|បាទ'),work,n=>edit(5,n))+
 step(t('Housing share of care budget · %','ថវិកាផ្ទះ · %'),care,0,100,10,n=>edit(4,n))+p(t('Healthcare · ','សុខាភិបាល · ')+(100-care)+'%')+
 step(t('Environmental safeguards','ការការពារធម្មជាតិ'),green,0,100,10,n=>edit(2,n)):
 step(t('Years elapsed','ឆ្នាំកន្លង'),years,0,100,L?10:25,n=>years=n)+
 (L>0?step(t('Initial resources','ធនធានដំបូង'),resource,20,100,10,n=>resource=n):'')+
 (L>=2?step(t('Investment efficiency','ប្រសិទ្ធភាពវិនិយោគ'),growth,2,24,2,n=>growth=n):'')+
 row(btn(t('Edit rules','កែច្បាប់'),()=>sub=1)))+
 row(btn(t('Keep for comparison','រក្សាទុកប្រៀបធៀប'),()=>reference=[model,years,...V,owner]),btn(t('Restore preset','ត្រឡប់ដើម'),()=>{owner=defaultOwners[model];rules=presets[model].slice()})),
 p(t('Machine owners · ','ម្ចាស់ម៉ាស៊ីន · ')+owners[owner])+stats(labels.map((n,i)=>[n,fmt(V[i])]))+
 p(t('Access estimate · ','ប៉ាន់ស្មានលទ្ធភាពទទួល · ')+fmt(V[1]*10000)+' / 1,000,000 · '+years+' '+t('years','ឆ្នាំ'))+
 (reference?note(t('Saved · ','បានរក្សា · ')+models[reference[0]][0]+' · '+reference[1]+'y · '+owners[reference[6]]+' · '+reference.slice(2,6).map(n=>fmt(n)).join(' / ')):'')+
 trend(e.trend,labels.slice(0,3))+
 p(t('Each line starts at year zero. More reinvestment can increase output. Heavy production can drain natural resources. Direct services improve access. Housing competes with health. The rules are invented, so compare the same year and change one input at a time.','ខ្សែនីមួយចាប់ពីឆ្នាំសូន្យ។ វិនិយោគអាចបង្កើនផល តែផលិតច្រើនអាចបង្ហិនធនធាន។ សេវាបង្កើនលទ្ធភាពទទួល។ ផ្ទះនិងសុខភាពប្រើថវិការួម។ ច្បាប់សន្មត ដូច្នេះប្រៀបធៀបឆ្នាំដូចគ្នាហើយប្ដូរម្ដងមួយ។'))+
 p(t('Output is an index. Nature and access are scores out of 100. We assume a four-point delay for a needs register. Cash and mixed exchange otherwise share a baseline. Work rules increase production participation while excluding some households.','ផលជាសន្ទស្សន៍។ ធម្មជាតិនិងលទ្ធភាពទទួលមានពិន្ទុ 100។ បញ្ជីតម្រូវការសន្មតថាយឺត 4 ពិន្ទុ។ ប្រាក់និងប្រព័ន្ធចម្រុះមានមូលដ្ឋានដូចគ្នា។ ច្បាប់ការងារជួយការចូលរួម តែផាត់គ្រួសារខ្លះ។'))+
 (L===3?note(t('Year-end access when investment efficiency varies by ±2','លទ្ធភាពទទួលចុងឆ្នាំ ពេលប្រសិទ្ធភាពប្រែ ±2')+' · '+[growth-2,growth+2].map(n=>fmt(economy(rules,years,n).values[1])).join(' ↔ ')):''))
}
let open=4,backup=1,historyIndex=0,shade=20,buffer=10,hazard=0,protect=Array(10).fill(0),century=1
const safeguards=names('Health|សុខភាព|Clean power|ថាមពលស្អាត|Readiness|ការត្រៀម|AI safety|សុវត្ថិភាព AI|Diplomacy|ការទូត|Asteroid survey|តាមដានអាចម៍ផ្កាយ|Food reserves|ស្តុកអាហារ|Biodiversity|ជីវចម្រុះ|Science education|អប់រំវិទ្យាសាស្ត្រ|Space research|ស្រាវជ្រាវអវកាស')
function riskLab(){
 scene={globe:true}
 if(!sub){
  scene.trade=true;scene.open=open
  const c=open/6,b=backup*8
  view(t('Six illustrative trade links','ផ្លូវពាណិជ្ជកម្មសន្មតប្រាំមួយ'),
  step(t('Open routes','ផ្លូវបើក'),open,0,6,1,n=>open=n)+step(t('Local backups','ប្រភពបម្រុង'),backup,0,4,1,n=>backup=n)+
  row(btn(t('Ports close','បិទកំពង់ផែ'),()=>open=0),btn(t('Negotiate +2','ចរចា +2'),()=>open=Math.min(6,open+2),null,open===6))+
  p(t('Solid routes carry goods. Dashed routes are interrupted. Reopening is a possible result of diplomacy, never a guarantee.','ខ្សែជាប់ដឹកទំនិញ។ ខ្សែដាច់គឺផ្អាក។ ការចរចាអាចបើកផ្លូវឡើងវិញ តែមិនធានាទេ។')),
  bars(names('Power|ភ្លើង|Parts|គ្រឿងបន្លាស់|Food|អាហារ|Medical supplies|សម្ភារៈពេទ្យ|School supplies|សម្ភារៈសិក្សា'),[45,10,60,25,35].map(n=>Math.min(100,n+(100-n)*c+b)))+
  p(t('Availability out of 100 = local supply + import gap × open fraction + eight per backup, capped at 100. Shipping lines represent connections, not actual routes. Which shortage would stop the workshop first?','សម្ភារៈមានក្នុង 100 = ផ្គត់ផ្គង់ក្នុងស្រុក + ចំណែកនាំចូល × ភាគផ្លូវបើក + 8 ក្នុងមួយប្រភពបម្រុង។ ខ្សែគ្រាន់ជាទំនាក់ទំនងសន្មត។ អ្វីខ្វះធ្វើឱ្យរោងចក្រឈប់មុន?')))
 }else if(sub===1){
  const h=historyLessons[historyIndex]
  view(t('The machinery of war and peace','យន្តការសង្គ្រាមនិងសន្តិភាព'),pick(t('Historical lens','មើលប្រវត្តិ'),historyLessons.map(r=>r[0]),historyIndex,n=>historyIndex=n)+p(h[1])+row(btn(t('Next chapter →','បន្ទាប់ →'),()=>historyIndex=(historyIndex+1)%historyLessons.length)),
   p(t('Separate a documented event from an imagined outcome. Whose voice is missing? What could protect civilian life? You may skip any case.','បែងចែកហេតុការណ៍មានឯកសារពីលទ្ធផលស្រមៃ។ ខ្វះសំឡេងអ្នកណា? តើអ្វីអាចការពារជីវិតស៊ីវិល? អាចរំលងករណីណាក៏បាន។'))+
   link('https://legal.un.org/AVL/HA/abunac/abunac.html','UN · Cambodia')+link('https://www.iwm.org.uk/sites/default/files/press-release/Fashion%20on%20the%20Ration%20release%20FINAL.pdf','IWM · 1941 (PDF)')+link('https://www.icrc.org/en/article/faq-ai-decision-support-systems-armed-conflict','ICRC · AI'))
 }else if(sub===2){
  scene.light=1-shade/120;scene.haze=shade
  const food=100-shade
  view(t('Less light, less food?','ពន្លឺតិច អាហារតិច?'),p(t('Soot from large fires could block sunlight, cool the surface and disrupt rainfall. Less light can slow photosynthesis. Crops can fail far from the conflict.','ផ្សែងខ្មៅពីភ្លើងធំអាចរារាំងពន្លឺ បន្ថយសីតុណ្ហភាព និងរំខានភ្លៀង។ ពន្លឺតិចអាចបន្ថយរស្មីសំយោគ។ ដំណាំឆ្ងាយក៏អាចខូច។'))+
   step(t('Illustrative sunlight loss · %','ការបាត់ពន្លឺសន្មត · %'),shade,0,80,10,n=>shade=n)+step(t('Food reserve units','ឯកតាស្បៀងបម្រុង'),buffer,0,50,5,n=>buffer=n),
   bars(names('Light|ពន្លឺ|Growth proxy|គំរូលូតលាស់|Food with reserves|អាហារបូកស្តុក'),[food,food,Math.min(100,food+buffer)])+
   p(t('This toy model assumes growth follows light alone. It cannot estimate casualties, extinction, actual crop yields or war outcomes. Real climate studies also model temperature, growing seasons and trade.','គំរូនេះសន្មតថាការលូតលាស់អាស្រ័យតែពន្លឺ។ វាមិនអាចប៉ាន់ស្មានការស្លាប់ ការផុតពូជ ទិន្នផលពិត ឬលទ្ធផលសង្គ្រាមទេ។ ការសិក្សាពិតគិតពីសីតុណ្ហភាព រដូវ និងពាណិជ្ជកម្ម។'))+
   link('https://pubmed.ncbi.nlm.nih.gov/37118594/','Xia et al. · Nature Food, 2022'))
 }else{
  const sum=protect.reduce((a,b)=>a+b,0),hits=[[4,6],[1,7],[7,8],[3,8],[5,9],[0,4],[2,6],[1,2],[2,8]]
  const score=i=>Math.min(100,20*hits[i].reduce((a,b)=>a+protect[b],0))
  view(t('Protect Earth for 1,000 years','ការពារផែនដី ១០០០ ឆ្នាំ'),pick(t('Risk to examine','ហានិភ័យសិក្សា'),hazards.map(h=>h[0]),hazard,n=>hazard=n)+p(hazards[hazard][1])+
  note(t('Tokens left · ','នៅសល់ · ')+(12-sum)+' / 12')+safeguards.map((a,i)=>step(a,protect[i],0,Math.min(4,protect[i]+12-sum),1,n=>protect[i]=n)).join('')+
  row(btn(t('Clear budget','សម្អាតថវិកា'),()=>protect.fill(0))),
  note(t('Century ','សតវត្ស ')+century+' / 10 · '+hazards[(century-1)%9][0]+' · '+score((century-1)%9)+'/100')+
  row(btn(century===10?t('Start again','ចាប់ម្ដងទៀត'):t('Advance 100 years','បន្ត ១០០ ឆ្នាំ'),()=>century=century%10+1))+
  bars(hazards.map(h=>h[0]),hazards.map((_,i)=>score(i)))+
  p(t('Each matching investment adds 20 preparedness points. The order is fictional. These are coverage scores, never odds of survival. For this case invest in ','ការវិនិយោគត្រូវប្រភេទបន្ថែម 20 ពិន្ទុត្រៀម។ លំដាប់សន្មត។ នេះជាពិន្ទុការគ្របដណ្ដប់ គ្មានន័យជាប្រូបាបរស់ទេ។ ករណីនេះវិនិយោគលើ ')+hits[hazard].map(i=>safeguards[i]).join(' + '))+
  p(t('Recession means shrinking activity. Money can lose its functions. Governments can fail. Societies can lose institutions. A global catastrophe can affect many countries. Extinction alone means no humans survive. These are different possibilities, not inevitable steps.','វិបត្តិសេដ្ឋកិច្ចធ្វើឱ្យសកម្មភាពថយ។ ប្រាក់អាចបាត់មុខងារ។ រដ្ឋអាចដួលរលំ។ សង្គមអាចបាត់ស្ថាប័ន។ មហន្តរាយពិភពលោកប៉ះពាល់ប្រទេសច្រើន។ ការផុតពូជគឺគ្មានមនុស្សនៅរស់។ ទាំងនេះមិនមែនជាដំណាក់កាលចៀសមិនរួចទេ។'))+
  link('https://internationalaisafetyreport.org/publication/2026-report-extended-summary-policymakers','International AI Safety Report 2026'))
 }
}
