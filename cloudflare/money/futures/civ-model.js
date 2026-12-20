// The ten original policy choices are canonical. Every scene, preview and
// household can be reconstructed from a prefix of the original saved moves.
const places=table(`
Phnom Penh|ភ្នំពេញ|Sophea · garment worker|សុភា · កម្មការិនីកាត់ដេរ|My pay covers rent more easily. I can put something aside for school.|ខ្ញុំបង់ថ្លៃផ្ទះបានងាយជាងមុន ហើយអាចសន្សំសម្រាប់ការសិក្សា។|Rent and school supplies compete for the same pay. Which cost would you change?|ខ្ញុំត្រូវជ្រើសរើសរវាងថ្លៃផ្ទះនិងសម្ភារៈសិក្សា។ តើអ្នកនឹងកែថ្លៃមួយណា?
Battambang|បាត់ដំបង|Dara · rice farmer|ដារ៉ា · កសិករ|We have more rice left to sell after feeding the family.|យើងមានស្រូវសល់ច្រើនជាងមុនសម្រាប់លក់ ក្រោយផ្គត់ផ្គង់គ្រួសារ។|Our harvest barely covers what we need. How can we protect the next crop?|ផលដំណាំយើងស្ទើរមិនគ្រប់។ តើយើងអាចការពារដំណាំរដូវក្រោយដូចម្ដេច?
Siem Reap|សៀមរាប|Bopha · teacher|បុប្ផា · គ្រូបង្រៀន|My students can test ideas with new tools. We still check the answers together.|សិស្សខ្ញុំអាចសាកគំនិតជាមួយឧបករណ៍ថ្មី។ យើងនៅតែពិនិត្យចម្លើយជាមួយគ្នា។|We share equipment between classes. Who gets to practise first?|យើងចែកគ្នាប្រើសម្ភារៈរវាងថ្នាក់។ តើអ្នកណាបានហាត់មុន?
Kampong Chhnang|កំពង់ឆ្នាំង|Vanna · fishing family|វណ្ណា · គ្រួសារនេសាទ|Our river supports more fish. We can plan for the dry season.|ទន្លេយើងមានត្រីច្រើនជាងមុន។ យើងអាចត្រៀមសម្រាប់រដូវប្រាំង។|Our catch varies. Can a safer water supply help both farms and fish?|ការនេសាទមិនទៀងទាត់។ តើទឹកគ្រប់គ្រាន់ជួយស្រែនិងត្រីបានទេ?
Sihanoukville|ក្រុងព្រះសីហនុ|Rith · port mechanic|រិទ្ធ · ជាងនៅកំពង់ផែ|Parts arrive on time more often. We can keep boats moving.|គ្រឿងបន្លាស់មកទាន់ពេលញឹកញាប់។ យើងអាចឱ្យទូកដំណើរការបាន។|A missing spare part can stop a boat. What could we make here?|បើខ្វះគ្រឿងបន្លាស់មួយ ទូកអាចឈប់។ តើយើងអាចផលិតអ្វីនៅទីនេះ?
Kratie|ក្រចេះ|Srey Mom · nurse|ស្រីមុំ · គិលានុបដ្ឋាក|The clinic can serve more neighbours. How do we reach families farther away?|គ្លីនិកអាចបម្រើមនុស្សច្រើនឡើង។ តើធ្វើដូចម្ដេចដើម្បីជួយគ្រួសារនៅឆ្ងាយ?|Families travel a long way for care. What would help us stay open?|គ្រួសារធ្វើដំណើរឆ្ងាយដើម្បីព្យាបាល។ តើអ្វីជួយឱ្យយើងបើកគ្លីនិកបាន?
`)
const civSites=[[104.92,11.56],[103.2,13.1],[103.86,13.37],[104.67,12.25],[103.51,10.63],[106.02,12.49]]
const civDest=[0,2,1,5,4,3,4,5,0,2]
const civKinds=['market','bot','park','school','lab','court','silo','canal','truck','solar','plant','reuse','hub','coop','store','gauge','tank','marsh','pier','workshop','home','clinic','research','garden','hall','office','college','dish','scope','shelter']
const projects=table(`
Workers’ market|ផ្សារកម្មករ|A profit share helps workers buy goods, leaving less for research.|ចែកចំណេញឱ្យកម្មករអាចទិញទំនិញបាន តែប្រាក់ស្រាវជ្រាវថយ។
Robot workshop|រោងជាងរ៉ូបូត|Machines increase capacity. Families without shares may lose income.|ម៉ាស៊ីនបង្កើនសមត្ថភាពផលិត។ គ្រួសារគ្មានភាគហ៊ុនអាចបាត់ចំណូល។
Community park|សួនសហគមន៍|Workers have more free time. Fewer construction hours slow housing growth.|កម្មករមានពេលទំនេរច្រើន។ ម៉ោងសាងសង់តិចធ្វើឱ្យផ្ទះកើនយឺត។
Connected school|សាលាឌីជីថល|More classes can use AI, but the rollout draws on emergency reserves.|ថ្នាក់ច្រើនអាចប្រើ AI ប៉ុន្តែត្រូវចំណាយថវិកាបម្រុង។
Pilot lab|មន្ទីរពិសោធន៍សាកល្បង|Two towns test new ideas first. Other students wait.|ពីរក្រុងសាកគំនិតថ្មីមុន។ សិស្សកន្លែងផ្សេងត្រូវរង់ចាំ។
Review centre|មជ្ឈមណ្ឌលត្រួតពិនិត្យ|Independent checks protect students. Experiments start later.|ការត្រួតពិនិត្យឯករាជ្យការពារសិស្ស។ ការពិសោធន៍ចាប់ផ្ដើមយឺត។
Rice silos|ឃ្លាំងស្រូវ|Families receive rice now. A second drought would find fewer reserves.|គ្រួសារទទួលអង្ករឥឡូវ។ បើរាំងស្ងួតម្ដងទៀតស្តុកនឹងតិច។
Irrigation channel|ប្រឡាយស្រោចស្រព|Water reaches the fields. Diverting it leaves less for wetlands.|ទឹកទៅដល់ស្រែ។ ការបង្វែរទឹកធ្វើឱ្យតំបន់ដីសើមមានទឹកតិច។
Supply depot|មជ្ឈមណ្ឌលផ្គត់ផ្គង់|Regional deliveries fill a gap. Transport costs hit poorer families harder.|ការដឹកពីតំបន់ផ្សេងជួយបំពេញកង្វះ។ ថ្លៃដឹកប៉ះពាល់គ្រួសារក្រីក្រខ្លាំងជាង។
Clinic microgrid|បណ្ដាញភ្លើងគ្លីនិក|Solar storage keeps the clinic lit at night. Research equipment must wait.|ថ្មសូឡាជួយបំភ្លឺគ្លីនិកពេលយប់។ ឧបករណ៍ស្រាវជ្រាវត្រូវរង់ចាំ។
Battery plant|រោងចក្រថ្ម|New production supports construction but uses land and materials.|ផលិតកម្មថ្មីជួយការសាងសង់ តែប្រើដីនិងវត្ថុធាតុ។
Recovery plant|រោងចក្រកែច្នៃ|Recovering materials reduces waste. Housing funds are tighter.|ការប្រមូលសម្ភារៈមកប្រើវិញបន្ថយសំណល់។ ថវិកាលំនៅឋានថយ។
Service centre|មជ្ឈមណ្ឌលសេវា|Families keep access to housing and care. The emergency fund shrinks.|គ្រួសារនៅមានផ្ទះនិងការថែទាំ។ មូលនិធិបន្ទាន់ថយ។
Co-op market|ផ្សារសហករណ៍|Producers pool income and share food. New equipment comes later.|អ្នកផលិតប្រមូលចំណូលរួមនិងចែកអាហារ។ ឧបករណ៍ថ្មីមកយឺត។
Reserve warehouse|ឃ្លាំងបម្រុង|Savings protect a future recovery. Families get less help today.|ប្រាក់សន្សំជួយស្តារអនាគត។ ថ្ងៃនេះគ្រួសារទទួលជំនួយតិច។
River station|ស្ថានីយទន្លេ|Neighbours share measurements. Some water leaves the local fields.|ប្រទេសជិតខាងចែកទិន្នន័យគ្នា។ ទឹកស្រែក្នុងតំបន់ថយខ្លះ។
Water towers|ប៉មទឹក|Storage protects crops in dry months. Neighbours question the allocation.|ស្តុកទឹកការពារដំណាំរដូវប្រាំង។ អ្នកជិតខាងសួរពីការបែងចែក។
Wetland sanctuary|តំបន់ដីសើមអភិរក្ស|Fish gain habitat. Less land is available for new housing.|ត្រីមានទីជម្រកកាន់តែច្រើន។ ដីសម្រាប់លំនៅឋានថ្មីថយ។
Civilian pier|ផែស៊ីវិល|Food deliveries resume. Keeping a route open needs resources.|ការដឹកអាហារបន្ត។ ការរក្សាផ្លូវបើកត្រូវការធនធាន។
Local repair yard|រោងជាងជួសជុល|Apprentices repair equipment locally. Building homes takes longer.|កូនជាងជួសជុលឧបករណ៍ក្នុងស្រុក។ ការសង់ផ្ទះចំណាយពេលយូរ។
Welcome homes|ផ្ទះទទួលគ្រួសារ|Displaced neighbours find shelter. Food supplies are shared more widely.|អ្នកផ្លាស់ទីមានទីជម្រក។ អាហារត្រូវចែកឱ្យមនុស្សច្រើន។
Community clinic|គ្លីនិកសហគមន៍|Care reaches more families. Maintaining services draws on reserves.|ការថែទាំទៅដល់គ្រួសារច្រើន។ ការបន្តសេវាប្រើប្រាក់បម្រុង។
Research institute|វិទ្យាស្ថានស្រាវជ្រាវ|Researchers test the evidence. Access to the treatment is delayed.|អ្នកស្រាវជ្រាវសាកល្បងភស្តុតាង។ ការទទួលការព្យាបាលយឺត។
Health garden|សួនសុខភាព|Prevention supports health and learning. Less goes to construction.|ការបង្ការជួយសុខភាពនិងការសិក្សា។ ថវិកាសាងសង់តិច។
Appeals hall|សាលាបណ្ដឹង|People can challenge decisions. Software upgrades take longer.|ប្រជាជនអាចតវ៉ាសេចក្ដីសម្រេច។ ការកែលម្អកម្មវិធីចំណាយពេលយូរ។
Public review office|ការិយាល័យពិនិត្យ|Checking unfair decisions takes time. Housing approvals slow down.|ពិនិត្យការសម្រេចអយុត្តិធម៌ចំណាយពេល។ ការអនុម័តផ្ទះយឺត។
Training college|មជ្ឈមណ្ឌលបណ្ដុះបណ្ដាល|Trained staff reopen housing applications at a cost to reserves.|បុគ្គលិកបានបណ្ដុះបណ្ដាលបើកពាក្យផ្ទះម្ដងទៀត ដោយចំណាយស្តុក។
Satellite link|តំណផ្កាយរណប|Shared observations improve cooperation. Data rules need scrutiny.|ការចែកទិន្នន័យបង្កើនកិច្ចសហការ។ ត្រូវពិនិត្យច្បាប់ទិន្នន័យ។
Observatory|ស្ថានីយតារាសាស្ត្រ|Better instruments sharpen measurements. Public outreach receives less.|ឧបករណ៍ល្អធ្វើឱ្យការវាស់ច្បាស់។ ការផ្សព្វផ្សាយទទួលថវិកាតិច។
Community shelter|ទីជម្រកសហគមន៍|Practice improves readiness. Fewer resources go to new instruments.|ការហាត់សមបង្កើនការត្រៀមខ្លួន។ ធនធានសម្រាប់ឧបករណ៍ថ្មីថយ។
`)
// Relative changes per policy in output, paid work, household purchasing
// power and adoption of technology. The original goals stay reproducible.
const civEffects=[
 [2,3,9,1],[12,-7,-4,12],[-1,2,2,0],
 [3,4,4,8],[6,1,0,10],[0,2,1,2],
 [1,0,5,0],[9,4,3,4],[4,1,-1,1],
 [2,2,5,6],[10,5,1,9],[4,4,2,6],
 [0,2,8,0],[4,5,6,1],[2,-3,-3,1],
 [3,1,0,6],[6,3,4,3],[3,4,4,0],
 [6,3,4,2],[4,7,2,6],[2,4,2,1],
 [4,3,6,2],[2,3,-1,9],[3,2,3,2],
 [3,4,5,0],[0,1,2,0],[2,5,3,3],
 [3,1,1,5],[4,3,0,10],[1,3,4,1]]
const disruptions=[[4,-4,-3,2],[2,-2,0,2],[-6,-2,-6,0],[3,0,1,3],[-8,-5,-5,0],[-1,-1,-1,0],[-7,-4,-5,0],[1,0,0,1],[0,0,-2,0],[0,0,0,0]]
const civMetrics=names('Output|ផលិតកម្ម|Paid work|ការងារមានប្រាក់|Buying power|អំណាចទិញ|Technology|បច្ចេកវិទ្យា')
const localNames=names('Housing access|លទ្ធភាពមានផ្ទះ|Food security|សន្តិសុខស្បៀង|Learning access|ឱកាសសិក្សា|River health|សុខភាពទន្លេ|Trade security|សុវត្ថិភាពពាណិជ្ជកម្ម|Access to care|ការទទួលការថែទាំ')
function civState(moves){
 const r=playState(moves),V=r.score,builds=moves.map((m,j)=>3*j+m)
 const econ=[100,100,100,100]
 builds.forEach((k,j)=>econ.forEach((v,i)=>econ[i]=v+civEffects[k][i]+disruptions[j][i]))
 const local=[[3,5],[4,10],[1,6],[7,9],[9,10],[2,5]].map(([a,b],i)=>clip(Math.round(.6*V[a]+.4*V[b]+builds.filter(k=>civDest[Math.floor(k/3)]===i).length*4),0,100))
 return {...r,econ,builds,local,year:yearsGame[builds.length]}
}

