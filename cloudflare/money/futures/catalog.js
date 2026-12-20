// Each row pairs English and Khmer, column by column. The numbers used in
// scenarios are classroom assumptions, independent of the historical sources.
const table=s=>s.trim().split('\n').map(r=>r.split('|').filter((v,i)=>i%2===+km))
const names=s=>table(s)[0]
const stages=table(`
Automation city|ទីក្រុងស្វ័យប្រវត្តិ|Who benefits when a machine takes a shift?|តើអ្នកណាទទួលផលពេលម៉ាស៊ីនជំនួសវេនការងារ?
Six futures|អនាគតប្រាំមួយ|One city, six possible paths|ទីក្រុងមួយ ផ្លូវអនាគតប្រាំមួយ
Sharing resources|ការចែកធនធាន|Design an economy for a million people|រៀបចំសេដ្ឋកិច្ចសម្រាប់មនុស្សមួយលាននាក់
War & survival|សង្គ្រាម និងការរស់រាន|When supply lines break|ពេលខ្សែផ្គត់ផ្គង់ដាច់
Space & purpose|អវកាស និងអត្ថន័យ|What is progress for?|តើការរីកចម្រើនមានន័យអ្វី?
Civilization 2100|អរិយធម៌ ២១០០|Guide Cambodia from 2026 to 2100|ដឹកនាំកម្ពុជាពីឆ្នាំ ២០២៦ ដល់ ២១០០
`)
const levels=names('Lower secondary|មធ្យមសិក្សាបឋមភូមិ|Upper secondary|មធ្យមសិក្សាទុតិយភូមិ|Undergraduate|បរិញ្ញាបត្រ|Research|ស្រាវជ្រាវ')
const tabs=[
 names('Districts|តំបន់|Timeline|ប្រវត្តិ|Museum|សារមន្ទីរ|Shirt costs|ថ្លៃផលិតអាវ|Power Cambodia|ថាមពលកម្ពុជា'),
 names('Explore a world|ស្វែងយល់ពីពិភពមួយ|Compare two|ប្រៀបធៀបពីរ'),
 names('100-year experiment|សាកល្បង ១០០ ឆ្នាំ|Design the rules|រៀបចំច្បាប់'),
 names('Trade globe|ពាណិជ្ជកម្មពិភពលោក|History|ប្រវត្តិសាស្ត្រ|Nuclear winter|រដូវរងានុយក្លេអ៊ែរ|Protect Earth|ការពារផែនដី'),
 names('Energy scale|កម្រិតថាមពល|Life in 2075|ជីវិតឆ្នាំ ២០៧៥|Thinkers|អ្នកគិត'),
 names('Play|លេង|History|ប្រវត្តិ|Residents|អ្នកស្រុក|Economy|សេដ្ឋកិច្ច|City projects|គម្រោងក្រុង')]
const industry=table(`
Rice farm|ស្រែ|A moisture sensor can guide irrigation. Who repairs the pump when it fails?|ឧបករណ៍វាស់សំណើមអាចជួយគ្រប់គ្រងទឹក។ ពេលម៉ាស៊ីនបូមទឹកខូច តើនរណាជួសជុល?
Garments|កាត់ដេរ|A cutter can save cloth while reducing paid hours. Do workers share the savings?|ម៉ាស៊ីនកាត់អាចសន្សំក្រណាត់ តែកាត់ម៉ោងធ្វើការ។ កម្មករទទួលចំណែកដែរឬទេ?
Construction|សំណង់|A printer lays walls. Safe homes still need land, plumbing and inspection.|ម៉ាស៊ីនបោះពុម្ពអាចសង់ជញ្ជាំង។ ផ្ទះមានសុវត្ថិភាពនៅតែត្រូវការដី បំពង់ទឹក និងការត្រួតពិនិត្យ។
Transport|ដឹកជញ្ជូន|Driverless delivery saves time. Who is responsible if a sensor fails in rain?|ការដឹកជញ្ជូនស្វ័យប្រវត្តិសន្សំពេល។ នរណាទទួលខុសត្រូវបើឧបករណ៍ចាប់សញ្ញាខូចពេលភ្លៀង?
School|សាលារៀន|A tutor can give instant practice. Ask a teacher to check confusing answers.|គ្រូជំនួយ AI អាចផ្ដល់លំហាត់ភ្លាម។ សូមឱ្យគ្រូពិនិត្យចម្លើយដែលមិនច្បាស់។
Health centre|មណ្ឌលសុខភាព|Robots can move supplies. Which decisions need a trained person and consent?|រ៉ូបូតអាចដឹកសម្ភារៈ។ តើការសម្រេចចិត្តណាត្រូវការអ្នកជំនាញនិងការយល់ព្រម?
Market|ផ្សារ|Stock sensors help prevent waste. What happens to cashiers and customer privacy?|ការវាស់ស្តុកអាចកាត់បន្ថយកាកសំណល់។ តើអ្នកគិតលុយ និងឯកជនភាពអតិថិជនយ៉ាងណា?
Clean energy|ថាមពលស្អាត|Automatic controls balance supply. A battery shifts energy in time but loses some as heat.|ប្រព័ន្ធបញ្ជាអាចរក្សាតុល្យភាព។ ថ្មផ្ទុកថាមពល តែបាត់បង់មួយផ្នែកជាកម្ដៅ។
Recycling|កែច្នៃឡើងវិញ|Sorting robots recover material. Mixed and worn fibres can still be hard to reuse.|រ៉ូបូតបែងចែកវត្ថុធាតុបាន។ សរសៃលាយឬសឹកនៅតែពិបាកប្រើឡើងវិញ។
Water|ទឹកស្អាត|Remote sensors flag leaks. Clean water also needs a source and maintenance.|ឧបករណ៍ចាប់សញ្ញារកការលេចធ្លាយ។ ទឹកស្អាតក៏ត្រូវការប្រភពទឹកនិងការថែទាំ។
`)
const eras=table(`
c. 10,000 BCE|ប្រហែល ១០០០០ មុន គ.ស.|Cultivation|កសិកម្ម|In some regions, storing harvests helped settlements grow. Who keeps the grain?|តំបន់ខ្លះស្តុកផលដំណាំដើម្បីពង្រីកភូមិ។ តើនរណារក្សាស្រូវ?
c. 3,000 BCE|ប្រហែល ៣០០០ មុន គ.ស.|Written accounts|បញ្ជីជាលាយលក្ខណ៍អក្សរ|Early ledgers recorded debts and grain. A written record lets strangers check a claim.|បញ្ជីបុរាណកត់បំណុលនិងគ្រាប់ធញ្ញជាតិ។ កំណត់ត្រាជួយមនុស្សផ្ទៀងផ្ទាត់។
1760–1840|១៧៦០–១៨៤០|Steam & factories|ចំហាយទឹក និងរោងចក្រ|Steam engines drove many looms together. Owners could centralize textile work.|ម៉ាស៊ីនចំហាយបើកកីតម្បាញជាច្រើន។ ម្ចាស់អាចប្រមូលការងារតម្បាញនៅកន្លែងមួយ។
1870–1914|១៨៧០–១៩១៤|Electric production|ផលិតកម្មអគ្គិសនី|Motors let factories rearrange workstations. A stoppage can interrupt an entire line.|ម៉ូទ័រជួយរៀបចំកន្លែងការងារឡើងវិញ។ ការឈប់នៅចំណុចមួយអាចរាំងស្ទះខ្សែផលិតកម្មទាំងមូល។
1950–2000|១៩៥០–២០០០|Networks|បណ្ដាញ|Computers made it cheaper to copy information. Who has access to the network?|កុំព្យូទ័របន្ថយថ្លៃចម្លងព័ត៌មាន។ តើនរណាអាចប្រើបណ្ដាញ?
2000–2025|២០០០–២០២៥|Robotics & AI|រ៉ូបូត និង AI|Software handles some tasks across many jobs. A task is only one part of a job.|កម្មវិធីធ្វើកិច្ចការខ្លះក្នុងមុខរបរច្រើន។ កិច្ចការមួយគឺជាផ្នែកនៃការងារប៉ុណ្ណោះ។
2026–2050|២០២៦–២០៥០|Autonomous services|សេវាស្វយ័ត|Imagine delivery fleets coordinating with farms. What if a network goes down?|ស្រមៃយានដឹកជញ្ជូនសហការជាមួយកសិដ្ឋាន។ ចុះបើបណ្ដាញដាច់?
2050–2100|២០៥០–២១០០|Abundant essentials?|តើរបស់ចាំបាច់សម្បូរទេ?|Cheap energy could lower costs. Prices also depend on ownership and access.|ថាមពលថោកអាចបន្ថយថ្លៃដើម។ តម្លៃក៏អាស្រ័យលើកម្មសិទ្ធិនិងលទ្ធភាពទទួលបាន។
2100+|ក្រោយ ២១០០|Beyond Earth?|ហួសផែនដី?|An orbital workshop might use local rock. How would settlers replace a broken part?|រោងជាងក្នុងគន្លងអាចប្រើថ្មនៅទីនោះ។ តើអ្នករស់នៅនឹងជំនួសគ្រឿងខូចដូចម្ដេច?
`)
const maturity=names('In use|កំពុងប្រើប្រាស់|Emerging|កំពុងរីកចម្រើន|Experimental|ពិសោធន៍|Speculative|សម្មតិកម្ម')
const readiness=[3,1,2,0,2,2,0,2,0,1,0,3,3,3,3]
const tech=table(`
General AI|បញ្ញាសិប្បនិម្មិតទូទៅ|One system might transfer skills between unrelated tasks. Could speed discovery. A wrong goal could spread errors across fields.|ប្រព័ន្ធមួយអាចផ្ទេរជំនាញឆ្លងវិស័យនិងជួយរកឃើញថ្មី។ គោលដៅខុសអាចរាលដាលកំហុស។
Humanoid robots|រ៉ូបូតរាងមនុស្ស|Joint motors follow sensor feedback. Machines can lift loads but may displace workers or lose balance.|ម៉ូទ័រសន្លាក់ឆ្លើយតបនឹងសញ្ញា។ រ៉ូបូតអាចលើកទម្ងន់ តែអាចជំនួសកម្មករឬដួល។
Fusion electricity|អគ្គិសនីពីបន្សំនុយក្លេអ៊ែរ|Light nuclei combine and release energy. Power plants would need to manage extreme heat and cost.|ស្នូលស្រាលបញ្ចូលគ្នាបញ្ចេញថាមពល។ រោងចក្រត្រូវគ្រប់គ្រងកម្ដៅខ្លាំងនិងចំណាយ។
Nanomaterials|សម្ភារៈណាណូ|Tiny particles have much surface per unit mass. Useful coatings need safe handling and disposal.|ភាគល្អិតតូចមានផ្ទៃច្រើនក្នុងមួយឯកតាម៉ាស។ ថ្នាំកូតត្រូវប្រើនិងចោលដោយសុវត្ថិភាព។
Quantum computing|កុំព្យូទ័រកង់ទិច|Interference can help simulate molecules. Noise can erase the useful signal. More qubits alone do not guarantee accuracy.|អន្តរនៃរលកអាចជួយធ្វើគំរូម៉ូលេគុល។ សំឡេងរំខានអាចបំបាត់សញ្ញា។ ចំនួនគុយប៊ីតច្រើនមិនធានាភាពត្រឹមត្រូវទេ។
Brain interfaces|ចំណុចប្រទាក់ខួរក្បាល|Decoding activity may restore communication. Who can read, store or delete the signals?|ការបកស្រាយសកម្មភាពអាចជួយទំនាក់ទំនង។ នរណាអាចអាន រក្សា ឬលុបសញ្ញា?
Genetic medicine|វេជ្ជសាស្ត្រហ្សែន|Some treatments change gene function in specific cells. Access and long-term follow-up matter.|ការព្យាបាលខ្លះកែប្រែមុខងារហ្សែនក្នុងកោសិកាជាក់លាក់។ ត្រូវគិតពីលទ្ធភាពទទួល និងតាមដានយូរអង្វែង។
Artificial womb research|ការស្រាវជ្រាវស្បូនសិប្បនិម្មិត|Researchers study support for extreme prematurity. Full development outside a human body is speculative. Who can consent?|ការស្រាវជ្រាវផ្ដោតលើការកើតមុនខែខ្លាំង។ ការលូតលាស់ទាំងស្រុងក្រៅរាងកាយនៅជាសម្មតិកម្ម។ នរណាអាចយល់ព្រម?
Precision farming|កសិកម្មជាក់លាក់|Field sensors can reduce wasted water. Proprietary tools may leave small farms dependent on a supplier.|ឧបករណ៍ក្នុងស្រែអាចកាត់បន្ថយការខ្ជះខ្ជាយទឹក។ ឧបករណ៍កម្មសិទ្ធិអាចធ្វើឱ្យកសិករពឹងលើអ្នកផ្គត់ផ្គង់។
3D housing|ផ្ទះបោះពុម្ព 3D|A nozzle builds walls in layers. Faster walls still need foundations and safe design.|ក្បាលព្រីនសង់ជញ្ជាំងជាស្រទាប់។ ទោះលឿនក៏ត្រូវការគ្រឹះនិងការរចនាមានសុវត្ថិភាព។
Material recovery|ការប្រមូលវត្ថុធាតុមកវិញ|Sorting and remelting save raw materials. Each cycle uses energy and can lose material.|ការបែងចែកនិងរំលាយឡើងវិញសន្សំវត្ថុធាតុដើម។ វដ្តនីមួយៗប្រើថាមពល និងអាចបាត់បង់វត្ថុធាតុ។
Asteroid mining|រ៉ែអាចម៍ផ្កាយ|A robotic mine might supply space construction. Returning materials costs energy. Who owns them?|រោងរ៉ែរ៉ូបូតអាចជួយសំណង់អវកាស។ ការដឹកត្រឡប់ចំណាយថាមពល។ នរណាជាម្ចាស់?
Space settlements|ទីលំនៅអវកាស|Habitats might recycle air and water. A single failed life-support loop could affect everyone.|ទីលំនៅអាចកែច្នៃខ្យល់និងទឹកឡើងវិញ។ ប្រព័ន្ធទ្រទ្រង់ជីវិតខូចអាចប៉ះពាល់គ្រប់គ្នា។
Superintelligence|បញ្ញាលើសមនុស្ស|Imagine AI exceeding people across most tasks. Faster discovery and loss of oversight are competing possibilities.|ស្រមៃ AI លើសមនុស្សក្នុងការងារភាគច្រើន។ វាអាចជួយការរកឃើញ ឬអាចពិបាកគ្រប់គ្រង។
Radical life extension|ការពន្យារអាយុយ៉ាងច្រើន|Could slowing damage extend healthy years? No proven route to indefinite life exists. Who would have access?|តើការបន្ថយការខូចខាតពន្យារអាយុមានសុខភាពល្អទេ? មិនមានវិធីបញ្ជាក់ថាអាចរស់រហូតទេ។ នរណាអាចទទួលបាន?
`)
const worlds=table(`
Solarpunk city|ទីក្រុងបៃតង|Solar roofs power shared workshops. Repairs need time, copper and people. Who gets power on a cloudy day?|ដំបូលសូឡាផ្គត់ផ្គង់រោងជាងរួម។ ការជួសជុលត្រូវការពេល ទង់ដែង និងមនុស្ស។ នរណាបានអគ្គិសនីពេលមេឃស្រទុំ?|Store surplus power|ផ្ទុកថាមពលលើស
Scientific renaissance|យុគវិទ្យាសាស្ត្ររុងរឿង|Robots free researchers for new questions. Can schools outside the city use the discoveries?|រ៉ូបូតជួយអ្នកស្រាវជ្រាវមានពេលស្វែងរកចម្លើយថ្មី។ តើសាលាជនបទអាចប្រើរបកគំហើញទេ?|Share laboratories|ចែករំលែកមន្ទីរពិសោធន៍
Divided prosperity|ចម្រើនមិនស្មើគ្នា|Factories thrive but owners keep nearly all of the savings. Follow the gap between output and access.|រោងចក្ររីកចម្រើន តែម្ចាស់រក្សាការសន្សំភាគច្រើន។ សង្កេតគម្លាតរវាងផលិតកម្មនិងលទ្ធភាពទិញ។|Pay a dividend|ចែកភាគលាភ
Digital control|ការគ្រប់គ្រងឌីជីថល|An automated permit system blocks people by mistake. How can a person challenge a decision?|ប្រព័ន្ធស្វ័យប្រវត្តិបដិសេធសិទ្ធិដោយច្រឡំ។ តើប្រជាជនអាចតវ៉ាដូចម្ដេច?|Add independent appeals|បន្ថែមការតវ៉ាឯករាជ្យ
Global conflict|ជម្លោះពិភពលោក|Factories lose parts and families lose access to food. What can neighbours restore together?|រោងចក្រខ្វះគ្រឿងបន្លាស់ គ្រួសារខ្វះអាហារ។ តើអ្នកជិតខាងអាចស្ដារអ្វីជាមួយគ្នា?|Restore civilian trade|ស្ដារពាណិជ្ជកម្មស៊ីវិល
An empty Earth|ផែនដីគ្មានមនុស្ស|Extinction means no humans survive. Collapse can leave survivors who rebuild. This imagined scene makes no prediction. Return to an earlier decision to explore prevention.|ការផុតពូជមានន័យថាគ្មានមនុស្សនៅរស់។ ពេលអរិយធម៌ដួលរលំ អ្នករស់អាចស្ដារឡើងវិញ។ នេះជាការស្រមៃ។ ថយទៅពេលមុនដើម្បីសិក្សាការការពារ។|Rewind to prevention|ថយទៅពេលការពារ
`)
const models=table(`
Market economy|សេដ្ឋកិច្ចទីផ្សារ|Private owners invest and sell. What if competition is weak?|ម្ចាស់ឯកជនវិនិយោគនិងលក់។ ចុះបើការប្រកួតខ្សោយ?
Social democracy|ប្រជាធិបតេយ្យសង្គម|Markets fund services through taxes. Which services come first?|ពន្ធពីទីផ្សារផ្គត់ផ្គង់សេវា។ សេវាណាមកមុន?
Basic income|ចំណូលមូលដ្ឋាន|An unconditional payment lets families choose. Will local supply keep up?|ប្រាក់ឥតលក្ខខណ្ឌឱ្យគ្រួសារជ្រើសរើស។ ផ្គត់ផ្គង់គ្រប់ទេ?
Basic services|សេវាមូលដ្ឋាន|Provide essentials directly. What if nearby clinics are full?|ផ្ដល់របស់ចាំបាច់ផ្ទាល់។ បើមណ្ឌលសុខភាពពេញវិញ?
Worker cooperative|សហករណ៍កម្មករ|Members own machines and vote. Who represents nonmembers?|សមាជិកជាម្ចាស់និងបោះឆ្នោត។ នរណាតំណាងអ្នកក្រៅ?
Social dividend|ភាគលាភសង្គម|A public fund distributes returns. What happens in a bad year?|មូលនិធិសាធារណៈចែកចំណេញ។ ចុះបើឆ្នាំអាក្រក់?
Resource-based economy|សេដ្ឋកិច្ចផ្អែកលើធនធាន|Allocate materials by need. Who measures needs and resolves disputes?|ចែកសម្ភារៈតាមតម្រូវការ។ នរណាវាស់តម្រូវការនិងដោះស្រាយវិវាទ?
Cybernetic planning|ផែនការតាមព័ត៌មានត្រឡប់|Feedback from inventory directs production. Delayed data can cause shortages.|ទិន្នន័យស្តុកដឹកនាំផលិតកម្ម។ ទិន្នន័យយឺតអាចបណ្ដាលឱ្យខ្វះ។
Post-scarcity|ក្រោយភាពខ្វះខាត|Assume abundant essentials. How do you allocate a unique riverside plot?|សន្មតថារបស់ចាំបាច់សម្បូរ។ ចែកដីមាត់ទន្លេតែមួយដូចម្ដេច?
Mixed system|ប្រព័ន្ធចម្រុះ|Combine a public floor, wages and shared profits. Who sets the balance?|បញ្ចូលសេវារដ្ឋ ប្រាក់ឈ្នួល និងចំណេញរួម។ នរណាកំណត់តុល្យភាព?
`)
const historyLessons=table(`
1914–1918 · World War I|១៩១៤–១៩១៨ · សង្គ្រាមលោកទី១|Industrial production depended on shipping. In 1917 attacks on merchant ships threatened British food imports. What can a factory do without deliveries?|ឧស្សាហកម្មពឹងលើនាវាដឹកទំនិញ។ ឆ្នាំ១៩១៧ ការវាយប្រហារនាវាគំរាមការនាំចូលអាហារអង់គ្លេស។ បើគ្មានការដឹកជញ្ជូន រោងចក្រធ្វើអ្វីបាន?
1939–1945 · World War II|១៩៣៩–១៩៤៥ · សង្គ្រាមលោកទី២|Britain rationed clothes from 1941. Shoppers needed money and coupons. Would more cash alone have secured another shirt?|អង់គ្លេសកំណត់របបសម្លៀកបំពាក់ពីឆ្នាំ១៩៤១។ អ្នកទិញត្រូវការប្រាក់និងប័ណ្ណ។ មានតែប្រាក់ច្រើនទិញអាវបន្ថែមបានទេ?
Cold War|សង្គ្រាមត្រជាក់|Nuclear deterrence relied partly on fear of retaliation. What could a mistaken warning do? Compare checking a second source with reacting immediately.|ការទប់ស្កាត់នុយក្លេអ៊ែរពឹងលើការភ័យខ្លាចការតបត។ បើការព្រមានខុស? ប្រៀបធៀបការផ្ទៀងផ្ទាត់និងការឆ្លើយភ្លាម។
Cambodian civil war|សង្គ្រាមស៊ីវិលកម្ពុជា|Conflict intensified after 1970 and displaced civilians. How might leaving home interrupt school, farming and community knowledge?|ជម្លោះកាន់តែខ្លាំងក្រោយឆ្នាំ១៩៧០ ហើយធ្វើឱ្យប្រជាជនភៀសខ្លួន។ ការចាកផ្ទះប៉ះពាល់ការសិក្សា កសិកម្ម និងចំណេះសហគមន៍ដូចម្ដេច?
1975–1979 · Khmer Rouge|១៩៧៥–១៩៧៩ · ខ្មែរក្រហម|The Khmer Rouge forcibly displaced families, imposed forced labour and committed mass atrocities. Study survivor testimony and court records with a teacher. No personal story is required.|ខ្មែរក្រហមជម្លៀសគ្រួសារដោយបង្ខំ បង្ខំឱ្យធ្វើការ និងប្រព្រឹត្តអំពើឃោរឃៅទ្រង់ទ្រាយធំ។ សិក្សាសក្ខីកម្មនិងឯកសារតុលាការជាមួយគ្រូ។ មិនចាំបាច់ប្រាប់រឿងផ្ទាល់ខ្លួនទេ។
Automated decisions|ការសម្រេចស្វ័យប្រវត្តិ|Automation bias means trusting a recommendation too readily. If an AI wrongly marks a clinic as empty, who verifies it and protects patients?|ការលម្អៀងទៅរកស្វ័យប្រវត្តិកម្មគឺជឿម៉ាស៊ីនពេក។ បើ AI ច្រឡំថាមណ្ឌលសុខភាពទទេ នរណាផ្ទៀងផ្ទាត់និងការពារអ្នកជំងឺ?
A future crisis?|វិបត្តិអនាគត?|Imagine ports closing after a dispute. Compare dialogue, independent verification and restoring civilian supply links in the globe lab.|ស្រមៃកំពង់ផែបិទក្រោយវិវាទ។ ប្រៀបធៀបការចរចា ផ្ទៀងផ្ទាត់ឯករាជ្យ និងស្ដារផ្លូវផ្គត់ផ្គង់ក្នុងគំរូផែនដី។
`)
const hazards=table(`
Nuclear catastrophe|មហន្តរាយនុយក្លេអ៊ែរ|A food shock could cross borders. Diplomacy and food reserves address different parts of this risk.|កង្វះអាហារអាចឆ្លងព្រំដែន។ ការទូតនិងស្តុកអាហារជួយផ្នែកផ្សេងគ្នា។
Climate change|បម្រែបម្រួលអាកាសធាតុ|Heat and rainfall shifts affect harvests. Compare emissions cuts with adaptation.|កម្ដៅនិងភ្លៀងប៉ះពាល់ដំណាំ។ ប្រៀបធៀបការកាត់បន្ថយឧស្ម័ននិងការបន្ស៊ាំ។
Ecosystem loss|បាត់បង់ប្រព័ន្ធអេកូឡូស៊ី|Loss of pollinators can affect many farms together. Protect habitat diversity.|ការបាត់សត្វលម្អងអាចប៉ះពាល់កសិដ្ឋានច្រើន។ ការពារជម្រកចម្រុះ។
AI oversight|ការត្រួតពិនិត្យ AI|A shared software error can spread widely. Experts disagree about extreme future loss of control. Keep independent human review.|កំហុសកម្មវិធីរួមអាចរាលដាល។ អ្នកជំនាញខ្វែងគំនិតពីការបាត់ការគ្រប់គ្រងធ្ងន់ធ្ងរ។ រក្សាការត្រួតពិនិត្យដោយមនុស្ស។
Asteroid impact|អាចម៍ផ្កាយប៉ះផែនដី|Tracking orbits can provide warning. NASA’s DART test changed a small moon’s orbit.|ការតាមដានគន្លងជួយព្រមាន។ ការសាក DART របស់ NASA បានប្ដូរគន្លងព្រះចន្ទតូចមួយ។
Pandemic|ជំងឺរាតត្បាត|Health services and reliable public information protect communities during disruption.|សេវាសុខភាពនិងព័ត៌មានគួរឱ្យទុកចិត្តការពារសហគមន៍ពេលមានវិបត្តិ។
Volcanic winter|រដូវរងាភ្នំភ្លើង|Some eruptions put light-scattering particles high in the atmosphere. Diversify food supplies.|ការផ្ទុះខ្លះបញ្ជូនភាគល្អិតបំបែកពន្លឺទៅបរិយាកាសខ្ពស់។ ពង្រីកប្រភពអាហារ។
Solar storms|ព្យុះព្រះអាទិត្យ|Rapid magnetic changes can disrupt electrical grids. Planning backup power helps services continue.|ការប្រែប្រួលម៉ាញេទិចលឿនអាចរំខានបណ្ដាញភ្លើង។ ថាមពលបម្រុងជួយរក្សាសេវា។
Network failure|បណ្ដាញដាច់|A shared point of failure can stop many services. Compare one central supply with independent backups.|ចំណុចខូចរួមអាចផ្អាកសេវាច្រើន។ ប្រៀបធៀបប្រភពកណ្ដាលនិងប្រភពបម្រុងឯករាជ្យ។
`)
const thinkers=[
'Jacque Fresco','Buckminster Fuller','Jeremy Rifkin','John Maynard Keynes','Karl Marx','Adam Smith','Friedrich Hayek','Elinor Ostrom','Norbert Wiener','Stafford Beer','Hannah Arendt','Amartya Sen','Nick Bostrom','Stuart Russell','Carl Sagan','Nikolai Kardashev']
const ideas=table(`
Resource-based design|ការរចនាផ្អែកលើធនធាន|Can inventories guide access to housing? Who resolves competing needs?|តើបញ្ជីធនធានអាចដឹកនាំការចែកផ្ទះទេ? នរណាដោះស្រាយតម្រូវការប៉ះគ្នា?
Doing more with less|ធ្វើច្រើនដោយប្រើតិច|Can a lighter structure meet the same human need safely?|តើសំណង់ស្រាលអាចបំពេញតម្រូវការដដែលដោយសុវត្ថិភាពទេ?
Near-zero marginal cost|ថ្លៃបន្ថែមជិតសូន្យ|Compare one more digital book with one more shirt. Which inputs persist?|ប្រៀបធៀបសៀវភៅឌីជីថលនិងអាវមួយទៀត។ អ្វីនៅតែត្រូវការ?
Leisure & technology|ពេលទំនេរ និងបច្ចេកវិទ្យា|If output doubles, who can afford to work less?|បើផលិតផលកើនទ្វេ នរណាអាចធ្វើការតិច?
Ownership of production|កម្មសិទ្ធិផលិតកម្ម|How does owning the machine affect bargaining power?|កម្មសិទ្ធិម៉ាស៊ីនប៉ះពាល់អំណាចចរចាដូចម្ដេច?
Division of labour|ការបែងចែកការងារ|When does specialization improve output or narrow a skill?|ពេលណាឯកទេសបង្កើនផល ឬកម្រិតជំនាញ?
Dispersed knowledge|ចំណេះដឹងរាយប៉ាយ|Which local information might a central planner miss?|តើអ្នករៀបផែនការកណ្ដាលអាចខកព័ត៌មានមូលដ្ឋានអ្វី?
Governing shared resources|គ្រប់គ្រងធនធានរួម|Who agrees to canal rules and checks water use?|នរណាព្រមច្បាប់ប្រឡាយនិងតាមដានការប្រើទឹក?
Cybernetics|វិទ្យាសាស្ត្រប្រព័ន្ធបញ្ជា|How does a delayed signal change a feedback loop?|តើសញ្ញាយឺតប្ដូរវដ្តព័ត៌មានត្រឡប់ដូចម្ដេច?
Management cybernetics|ការគ្រប់គ្រងតាមព័ត៌មានត្រឡប់|Which factory decisions should stay local?|ការសម្រេចណាគួរទុកឱ្យរោងចក្រផ្ទាល់?
Labour, work and action|ពលកម្ម ការងារ និងសកម្មភាព|Is caring for others valued when no wage is paid?|តើការថែទាំគេមានតម្លៃទេបើគ្មានប្រាក់ឈ្នួល?
Human capabilities|សមត្ថភាពមនុស្ស|Does equal income guarantee equal freedom to learn?|ចំណូលស្មើធានាសេរីភាពរៀនស្មើទេ?
Existential risk|ហានិភ័យអត្ថិភាព|What would make a loss irreversible for future generations?|តើការបាត់បង់ណាមិនអាចស្ដារឱ្យមនុស្សជំនាន់ក្រោយ?
Human-compatible AI|AI ស្របនឹងមនុស្ស|When should an uncertain machine ask for guidance?|ពេលណាម៉ាស៊ីនមិនប្រាកដគួរសួរយោបល់?
Planetary responsibility|ទំនួលខុសត្រូវលើភព|What does Earth look like without national boundaries?|តើផែនដីមើលទៅដូចម្ដេចបើគ្មានព្រំដែន?
Civilizations and power|អរិយធម៌ និងថាមពល|Would using more power make a civilization wiser?|តើការប្រើថាមពលច្រើនធ្វើឱ្យអរិយធម៌ឆ្លាតជាងមុនទេ?
`)
