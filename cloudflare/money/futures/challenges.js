const checks=[
 [6,60,7000,30],[2,25,20,12],[10000,30,40,20],[60,80,6,40],[24,200,10000,100],[10,7,2,10]
]
const tasks=[
 table(`
At 10,000 riel per shirt, how many can 60,000 buy?|អាវមួយ 10000 រៀល 60000 ទិញបានប៉ុន្មាន?
60,000 riel of fixed cost is spread across 1,000 shirts. Fixed cost per shirt?|ថ្លៃថេរ 60000 រៀល សម្រាប់អាវ 1000។ ថ្លៃថេរក្នុងមួយអាវ?
Fixed cost 600,000, batch 300, unit inputs 4,000, loss 20%. Find average cost in riel.|ថ្លៃថេរ 600000 ចំនួន 300 ថ្លៃអថេរ 4000 ខាត 20%។ គណនាថ្លៃមធ្យម។
Compare two trials. When automation is 50%, raising the shared fraction from 0 to 1 adds how much dividend income (60as), excluding jobs?|ប្រៀបធៀបពីរដង។ ពេលស្វ័យប្រវត្តិ 50% ប្ដូរការចែកពី 0 ទៅ 1 បន្ថែមភាគលាភ 60as ប៉ុន្មាន ដោយមិនរាប់ការងារ?
`),
 table(`
If 6 families need food and 4 have it, how many still need it?|គ្រួសារ 6 ត្រូវការអាហារ 4 មាន។ នៅខ្វះប៉ុន្មាន?
Access rises from 40 to 50. Find the percentage increase, relative to 40.|ការទទួលកើនពី 40 ទៅ 50។ រកភាគរយកើនធៀបនឹង 40។
A policy adds 30 access points and loses 10 output points. Find the net change with equal unit weights, before averaging.|គោលនយោបាយបន្ថែមលទ្ធភាពទទួល 30 បាត់ផល 10។ រកបម្រែបម្រួលសរុបមុនយកមធ្យម។
A supplies 90, grants access 30. B supplies 60, grants access 60. With 70% weight on access how many points does B lead by?|ក ផល 90 ទទួល 30។ ខ ផល 60 ទទួល 60។ ទម្ងន់ការទទួល 70% ខ នាំមុខប៉ុន្មាន?
`),
 table(`
One percent of a million residents is how many people?|1% នៃមនុស្សមួយលាននាក់ស្មើប៉ុន្មាននាក់?
Share 45% and spend 25% on services. What percentage remains?|ចែក 45% និងប្រើ 25% លើសេវា។ នៅសល់ប៉ុន្មានភាគរយ?
A system spends 60% of its surplus. If all the rest is reinvested, what percentage funds capital?|ប្រព័ន្ធចាយផលលើស 60%។ តើវិនិយោគឡើងវិញប៉ុន្មានភាគរយ?
Two scenarios produce 70 and 90 access points. What is the range width? Name the assumption that changed.|សេណារីយ៉ូពីរទទួល 70 និង 90 ពិន្ទុ។ គម្លាតប៉ុន្មាន? ប្រាប់សម្មតិកម្មដែលប្ដូរ។
`),
 table(`
If 40 of 100 food units are lost, how many remain?|បាត់អាហារ 40 ក្នុង 100។ នៅសល់ប៉ុន្មាន?
A 30% light loss plus 10 reserve units leaves how many model food units from 100?|បាត់ពន្លឺ 30% មានស្តុក 10។ អាហារពី 100 នៅសល់ប៉ុន្មាន?
Local supply 10, gap 90, zero backups. How many of the six links must open to reach 100?|ផ្គត់ផ្គង់ក្នុងស្រុក 10 ខ្វះ 90 គ្មានបម្រុង។ បើកប៉ុន្មានខ្សែដើម្បីបាន 100?
If a crop’s response is half as sensitive as the simple model, a light loss of 80% costs what percentage of growth? Explain one limitation.|បើដំណាំឆ្លើយតបពាក់កណ្ដាលគំរូ បាត់ពន្លឺ 80% បាត់ការលូតលាស់ប៉ុន្មានភាគរយ? រៀបរាប់ដែនកំណត់មួយ។
`),
 table(`
How many hours can you allocate in one day?|ក្នុងមួយថ្ងៃអាចបែងចែកប៉ុន្មានម៉ោង?
A message travels 100 light-years. How many years for an immediate reply to arrive?|ចម្ងាយ 100 ឆ្នាំពន្លឺ។ តើសារឆ្លើយភ្លាមមកដល់ប៉ុន្មានឆ្នាំ?
At 1% of light speed, how many years for a one-way 100 light-year journey, ignoring acceleration?|ល្បឿន 1% នៃពន្លឺ ឆ្លង 100 ឆ្នាំពន្លឺមួយជើងប្រើប៉ុន្មានឆ្នាំ បើមិនគិតសំទុះ?
If usable power falls from 100% to 1% of installed power, by what factor must installed power grow for the same service?|ថាមពលប្រើបានពី 100% មក 1%។ ត្រូវបង្កើនថាមពលដំឡើងប៉ុន្មានដងដើម្បីសេវាដដែល?
`),
 table(`
How many decisions take you to 2100?|សម្រេចចិត្តប៉ុន្មានដងទើបដល់ 2100?
A starter budget of 10 loses three tokens. How many remain?|ថវិកា 10 បាត់ 3។ នៅសល់ប៉ុន្មាន?
A shock costs five points. Strong resilience saves three. How many points are lost?|វិបត្តិដក 5 ពិន្ទុ។ ភាពធន់សន្សំ 3។ ខាតពិន្ទុប៉ុន្មាន?
An 8-point shock is raised by 2 with no protections. What is the new loss? Test whether your final ranking changes.|វិបត្តិ 8 កើន 2 គ្មានការការពារ។ ខាតថ្មីប៉ុន្មាន? ពិនិត្យចំណាត់ថ្នាក់ចុងក្រោយ។
`)]
const reasoning=[['60000 ÷ 10000','60000 ÷ 1000','600000 ÷ 300 + 4000 ÷ 0.8','60 × 0.5 × (1 − 0)'],['6 − 4','100 × (50 − 40) ÷ 40','30 − 10','0.7 × 30 − 0.3 × 30'],['1000000 × 0.01','100 − 45 − 25','100 − 60','90 − 70'],['100 − 40','100 − 30 + 10','6 × (100 − 10) ÷ 90','80 × 0.5'],['2 × 12','100 × 2','100 ÷ 0.01','100 ÷ 1'],['5 + 5','10 − 3','5 − 3','8 + 2']]
function challenge(){
 const ans=checks[tab][L],key=tab+'-'+L
 const choices=[ans+1,ans,Math.max(0,ans-2)]
 if(tab%2)choices.reverse()
 const shift=tab%3;choices.push(...choices.splice(0,shift))
 $('#fxCheck').innerHTML=`<strong>${levels[L]} · ${t('Check your reasoning','ផ្ទៀងផ្ទាត់ហេតុផល')}</strong>${p(tasks[tab][L][0])}<form>${L?'<input type="number" required aria-label="'+t('Answer','ចម្លើយ')+'" min="0" inputmode="numeric"><button>'+t('Check answer','ពិនិត្យចម្លើយ')+'</button>':choices.map(n=>'<button type="submit" value="'+n+'">'+n+'</button>').join('')}</form><div role="status"></div>`
 $('#fxCheck form').onsubmit=e=>{
  e.preventDefault()
  const n=+(L?e.target.querySelector('input').value:e.submitter.value)
  $('#fxCheck [role=status]').textContent=(n===ans?t('Correct · ','ត្រឹមត្រូវ · '):t('Try this calculation · ','សាកគណនានេះ · '))+reasoning[tab][L]+(n===ans?' = '+ans:'')
  if(n===ans){answers[key]=true;moduleSeen|=1<<(L*6+tab);save('visited',moduleSeen);refreshNav()}
 }
}
