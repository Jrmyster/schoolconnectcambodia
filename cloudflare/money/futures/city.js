let wage=60000,cityIndex=1,autos=[20,50,20,30,10,10,20,40,20,10],share=25,pass=50,shock=0,era=5,exhibit=1
let fixed=600000,quantity=100,variable=4000,waste=10
let mix=[4,2,2,1,1],weather=0
function cityLab(){
 if(sub===1){
  const [year,name,meaning]=eras[era]
  scene={era,amount:era/10}
  view(year+' · '+name,
   pick(t('Travel through time','ធ្វើដំណើរតាមពេល'),eras.map(a=>a[0]+' · '+a[1]),era,n=>era=n)+
   step(t('Era','សម័យ'),era+1,1,9,1,n=>era=n-1)+
   note(era<6?t('History · Approximate world milestones, with different dates in different places.','ប្រវត្តិ · ព្រឹត្តិការណ៍ពិភពលោកប្រហាក់ប្រហែល ខុសគ្នាតាមទីកន្លែង។'):t('Scenario · A possibility, with no fixed arrival date.','សេណារីយ៉ូ · លទ្ធភាពមួយ គ្មានកាលកំណត់។'))+p(meaning),
   t('Follow a village as the tools change. Compare where food comes from, how people travel and what children might need to learn.','តាមដានភូមិពេលឧបករណ៍ប្រែប្រួល។ ប្រៀបធៀបប្រភពអាហារ ការធ្វើដំណើរ និងអ្វីដែលកុមារត្រូវរៀន។')+p(t('The buildings illustrate a story. For a fair comparison, separate changes in tools from changes in law, trade and access to school.','អគារបង្ហាញរឿងសន្មត។ ដើម្បីប្រៀបធៀបយុត្តិធម៌ ត្រូវបែងចែកការប្រែប្រួលឧបករណ៍ពីច្បាប់ ពាណិជ្ជកម្ម និងសិទ្ធិចូលរៀន។')))
  return
 }
 if(sub===2){
  scene={object:'tech',kind:exhibit}
  const i=readiness[exhibit],next=(exhibit+1)%tech.length
  view(tech[exhibit][0],
   pick(t('Exhibit','វត្ថុតាំង')+' '+(exhibit+1)+' / 15',tech.map(r=>r[0]),exhibit,n=>exhibit=n)+
   `<strong class="fxBadge b${i}">● ${maturity[i]}</strong>`+p(tech[exhibit][1])+row(btn('←',()=>exhibit=(exhibit+14)%15,null,false,t('Previous exhibit','វត្ថុមុន')),btn(t('Next exhibit →','បន្ទាប់ →'),()=>exhibit=next)),
   t('These moving models illustrate ideas. The label refers to the application shown. A lab demonstration is different from a service that a village can use.','គំរូចលនាទាំងនេះបង្ហាញគំនិត។ ស្លាកសំដៅលើការប្រើប្រាស់ដែលបង្ហាញ។ ការបង្ហាញក្នុងមន្ទីរពិសោធន៍ខុសពីសេវាដែលភូមិអាចប្រើ។')+
   p([t('Pick a tool that could help your school. Name one job a person still does.','ជ្រើសឧបករណ៍ជួយសាលា។ ប្រាប់ការងារមួយដែលមនុស្សនៅតែធ្វើ។'),t('Compare two exhibits. What would you measure to decide which saves more time?','ប្រៀបធៀបវត្ថុពីរ។ តើវាស់អ្វីដើម្បីដឹងមួយណាសន្សំពេលច្រើន?'),t('Sketch the energy, materials and information entering and leaving this system. Find one bottleneck.','គូសលំហូរថាមពល សម្ភារៈ និងព័ត៌មាន។ រកចំណុចកកស្ទះមួយ។'),t('Define a control group, a failure threshold and evidence that would change this maturity label.','កំណត់ក្រុមប្រៀបធៀប កម្រិតបរាជ័យ និងភស្តុតាងដែលអាចប្ដូរស្លាកនេះ។')][L]))
  return
 }
 if(sub===3){
  scene={focus:1,amount:quantity/1000}
  let mat=variable/(1-waste/100),avg=fixed/quantity+mat
  const cost=n=>fmt(n)+' ៛'
  view(t('One more shirt','អាវមួយទៀត'),
   step(t('Batch size','ចំនួនអាវ'),quantity,10,1000,50,v=>quantity=v)+
   step(t('Material + work per shirt · ៛','សម្ភារៈនិងការងារក្នុងមួយអាវ · ៛'),variable,0,20000,500,v=>variable=v)+
   (L?step(t('Fixed cost · ៛','ថ្លៃថេរ · ៛'),fixed,0,2000000,100000,v=>fixed=v):'')+
   (L>=2?step(t('Input lost · %','ខាតបង់វត្ថុធាតុ · %'),waste,0,80,5,v=>waste=v):'')+
   stats([[t('Average cost','ថ្លៃមធ្យម'),cost(avg)],[t('Next shirt','ថ្លៃអាវបន្ទាប់'),cost(mat)]]),
   t('Average cost = fixed cost ÷ quantity + cost per usable shirt. Each batch costs ','ថ្លៃមធ្យម = ថ្លៃថេរ ÷ ចំនួន + ថ្លៃអាវប្រើបាន។ ថ្លៃថេរ ')+cost(fixed)+t('. We scale all variable inputs by 1 ÷ usable fraction. Loss is ', '។ ថ្លៃប្រែប្រួលចែកនឹងប្រភាគប្រើបាន។ ការខាតបង់ ')+waste+'%.'+
   p(t('Within spare capacity, one more shirt costs only its variable inputs. Doubling demand can use more cloth even if each shirt needs less. This is a rebound effect.','ពេលនៅសល់សមត្ថភាព អាវមួយទៀតចំណាយតែថ្លៃប្រែប្រួល។ បើតម្រូវការកើនទ្វេ អាចប្រើក្រណាត់សរុបច្រើនទោះអាវមួយប្រើតិច។ នេះជាឥទ្ធិពលត្រឡប់។'))+
   (L===3?note(t('Sensitivity · doubling this batch lowers the average by ','ភាពប្រែប្រួល · បង្កើនចំនួនទ្វេបន្ថយថ្លៃមធ្យម ')+cost(fixed/(2*quantity))+t('. At what point would another machine add a new fixed cost?','។ ពេលណាដែលត្រូវការម៉ាស៊ីនថ្មីបន្ថែមថ្លៃថេរ?')):''))
  return
 }
 if(sub===4){
  const types=names('Solar|សូឡា|Wind|ខ្យល់|Hydro|ទឹក|Biogas|ជីវឧស្ម័ន|Battery|ថ្ម')
  const [a,b,c,d,e]=mix,day=a*(weather===1?2:5)+b*(weather===2?1:3)+c*(weather===3?1:3)+4*d,night=b*(weather===2?1:2)+c*(weather===3?1:3)+4*d
  const demand=20,base=14,stored=Math.min(e*5,Math.max(0,day-demand)),out=.8*stored,miss=Math.max(0,demand-day)+Math.max(0,base-night-out),cost=a+b+2*c+3*d+e
  scene={focus:7,amount:Math.min(1,(day+night)/50)}
  view(t('Power a school and clinic','ផ្គត់ផ្គង់ភ្លើងដល់សាលានិងគ្លីនិក'),
   pick(t('Weather','អាកាសធាតុ'),names('Clear|មេឃស្រឡះ|Clouds|ពពក|Low wind|ខ្យល់ខ្សោយ|Drought|រាំងស្ងួត'),weather,v=>weather=v)+
   mix.map((n,i)=>step(types[i],n,0,12,1,v=>mix[i]=v)).join('')+
   note((miss?t('Unserved energy','ខ្វះថាមពល')+' '+fmt(miss)+' kWh':t('Demand covered','ផ្គត់ផ្គង់គ្រប់'))+' · '+t('Cost ','ចំណាយ ')+cost+(L>=2?'/15 '+(cost>15?t('over budget','លើសថវិកា'):'✓'):'')),
   stats([[t('Day','ថ្ងៃ'),day+' / 20 kWh'],[t('Night','យប់'),fmt(night+out)+' / 14 kWh'],[t('Storage loss','បាត់បង់ក្នុងថ្ម'),fmt(stored-out)+' kWh']])+
   p(t('Use surplus daylight to charge batteries. Energy is conserved, yet losses as heat leave less useful energy. Entropy helps explain why repeated conversions cannot be perfectly reversed.','ផ្ទុកថាមពលថ្ងៃលើសក្នុងថ្ម។ ថាមពលត្រូវបានរក្សា ប៉ុន្តែកម្ដៅខាតបង់ធ្វើឱ្យថាមពលប្រើបានតិច។ អង់ត្រូពីជួយពន្យល់ថាហេតុអ្វីមិនអាចបញ្ច្រាសគ្រប់បម្លែងទាំងស្រុង។'))+
   p(t('Fictional kWh per unit, day/night: solar 5/0, wind 3/2, hydro 3/3, biogas 4/4. Clouds cut solar to 2. Low wind or drought cuts the affected source to 1/1. Each battery takes 5 and returns 80%. Costs in order: 1, 1, 2, 3, 1.','គំរូ kWh ក្នុងមួយឯកតាថ្ងៃ/យប់៖ សូឡា 5/0 ខ្យល់ 3/2 ទឹក 3/3 ជីវឧស្ម័ន 4/4។ ពពកបន្ថយសូឡាមក 2។ ខ្យល់ខ្សោយឬរាំងស្ងួតបន្ថយប្រភពនោះមក 1/1។ ថ្មផ្ទុក 5 ផ្ដល់វិញ 80%។ ថ្លៃរៀងគ្នា 1, 1, 2, 3, 1។'))+
   link('https://www.unicef.org/cambodia/stories/unicef-solar-water-supply-upgrades-climate-smart-energy-childrens-care',t('Solar water systems in Cambodia · UNICEF','ទឹកប្រើសូឡានៅកម្ពុជា · UNICEF')))
  return
 }
 const a=autos.reduce((a,b)=>a+b,0)/1000
 const jobs=100-50*a+10*a*share/100,prices=100-45*a*pass/100+shock
 const income=jobs*wage/60000+60*a*share/100,real=income/prices*100,capacity=100+80*a,sales=Math.min(real,capacity)
 scene={auto:autos,focus:cityIndex,amount:a}
 const budget=autos.reduce((a,b)=>a+b,0)/10
 view(industry[cityIndex][0],pick(t('Select an industry','ជ្រើសវិស័យ'),industry.map(r=>r[0]),cityIndex,v=>cityIndex=v)+p(industry[cityIndex][1])+
 step(t('Tasks automated · %','ភារកិច្ចស្វ័យប្រវត្តិ · %'),autos[cityIndex],0,100,10,v=>autos[cityIndex]=v)+
 row(...[0,50,100].map(n=>btn(t('All ','ទាំងអស់ ')+n+'%',()=>autos.fill(n))))+
 step(t('Savings shared · %','ចែកការសន្សំ · %'),share,0,100,L?10:25,v=>share=v)+
 (L?step(t('Daily wage · ៛','ប្រាក់ឈ្នួលប្រចាំថ្ងៃ · ៛'),wage,0,120000,5000,v=>wage=v):'')+
 (L?step(t('Price pass-through · %','ចំណែកបញ្ចុះតម្លៃ · %'),pass,0,100,10,v=>pass=v):'')+
 (L>=2?step(t('Import cost shock · points','ថ្លៃនាំចូលកើន · ពិន្ទុ'),shock,0,40,5,v=>shock=v):'')+
 note(t('Automation across the city · ','ស្វ័យប្រវត្តិកម្មទូទាំងក្រុង · ')+fmt(budget)+'%<br>'+t('Buying power','អំណាចទិញ')+' '+fmt(real)+' · '+t('Capacity','សមត្ថភាព')+' '+fmt(capacity)+(L>=2?t(' · Target: stay under 60% and raise buying power.',' · គោលដៅ៖ ក្រោម 60% និងបង្កើនអំណាចទិញ។'):'')),
 stats([[t('Paid jobs / 100','ការងារ / 100'),fmt(jobs)],[t('Daily pay per job','ឈ្នួលក្នុងមួយថ្ងៃ'),fmt(wage)+' ៛'],[t('Living costs','ថ្លៃរស់នៅ'),fmt(prices)],[t('Production limit','សមត្ថភាពផលិត'),fmt(capacity)],[t('Buying power','អំណាចទិញ'),fmt(real)],[t('Sales','លក់'),fmt(sales)],[t('Owner share','ចំណែកម្ចាស់'),(100-share)+'%'],[t('Hours freed / 100 jobs','ម៉ោងទំនេរ / 100 ការងារ'),fmt(8*(100-jobs))],[t('Essentials covered','តម្រូវការចាំបាច់'),fmt(Math.min(100,real))+'%'],[t('Material use','ការប្រើសម្ភារៈ'),fmt(sales*(1-.3*autos[8]/100))],[t('Energy use index','សន្ទស្សន៍ថាមពល'),fmt(sales*(1+.4*a))],[t('Income index','សន្ទស្សន៍ចំណូល'),fmt(income)]])+
 p(t('Start at 100. The starting daily wage is 60,000 riel. This model assumes machines use more energy per sale and recycling saves materials. If many shifts vanish, demand can lag behind capacity. Time without a job can mean hardship. Try sharing the gains.','ចាប់ពី 100។ ប្រាក់ឈ្នួលដើម 60,000 រៀល។ គំរូសន្មតថាម៉ាស៊ីនប្រើថាមពលកាន់តែច្រើន ហើយការកែច្នៃជួយសន្សំសម្ភារៈ។ បើវេនបាត់ច្រើន តម្រូវការអាចទាបជាងសមត្ថភាព។ គ្មានការងារអាចពិបាក។ សាកចែកផលចំណេញ។'))+
 (L>=2?p(t('Let a, s, p be automation, sharing and price pass-through as fractions. Jobs = 100 − 50a + 10as. Income = jobs × daily wage ÷ 60,000 + 60as. Prices = 100 − 45ap + shock. Sales are capped by capacity and buying power. The coefficients are invented. Each district has equal weight.','a, s, p ជាប្រភាគស្វ័យប្រវត្តិ ការចែក និងការបញ្ចុះតម្លៃ។ ការងារ = 100 − 50a + 10as។ ចំណូល = ការងារ × ឈ្នួល ÷ 60000 + 60as។ តម្លៃ = 100 − 45ap + ថ្លៃកើន។ ការលក់កំណត់ដោយសមត្ថភាពនិងអំណាចទិញ។ មេគុណសន្មត។ តំបន់មានទម្ងន់ស្មើគ្នា។')):''))
}
