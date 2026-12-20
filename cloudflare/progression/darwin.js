// An oral examination, with self-assessment separate from the graded quiz.
function darwinSeminar(host,km,choose,opened){
 const root=host.shadowRoot, t=(en,kh)=>km?kh:en, $=id=>root.getElementById(id)
 const book=/*BOOK*/
 const origin='https://darwin-online.org.uk/converted/pdf/1859_Origin_F373.pdf'
 const genetics='https://plato.stanford.edu/entries/population-genetics/'
 const plants='https://pmc.ncbi.nlm.nih.gov/articles/PMC10504567/'
 const cases=[
 [
 t('Darwin’s argument','អំណះអំណាងរបស់ដាវីន'),
 t('Charles Darwin opens On the Origin of Species (1859) with domestic varieties. A pigeon breeder chooses parents. In a wild population there is no breeder.','ឆាល ដាវីន ចាប់ផ្ដើមសៀវភៅ «ដើមកំណើតនៃប្រភេទ» (១៨៥៩) ដោយលើកពីពូជសត្វនិងរុក្ខជាតិស្រុក។ អ្នកចិញ្ចឹមព្រាបជ្រើសរើសមេបា។ នៅក្នុងធម្មជាតិ គ្មានអ្នកចិញ្ចឹមជាអ្នកជ្រើសរើសទេ។'),
 t('Where does the analogy break down?','តើការប្រៀបធៀបនេះមានដែនកំណត់ត្រង់ណា?'),
 t('Reconstruct the argument in chapters I, III and IV. Identify a necessary premise the pigeon case alone cannot establish. What observation would separate natural selection from a change caused by nutrition?','ចងក្រងអំណះអំណាងឡើងវិញតាមជំពូក I, III និង IV។ តើមានលក្ខខណ្ឌចាំបាច់អ្វីដែលឧទាហរណ៍ព្រាបតែមួយមិនអាចបញ្ជាក់បាន? តើការសង្កេតអ្វីអាចបែងចែកជម្រើសធម្មជាតិពីការប្រែប្រួលដោយសារអាហារូបត្ថម្ភ?'),
 t('Breeding shows that inherited differences can accumulate. In nature, show that a pre-existing trait predicts relative reproductive success in that environment and is transmitted to descendants. Compare families under similar diets. A shift that vanishes under matched diets weakens a genetic explanation.','ការបង្កាត់ពូជបង្ហាញថាភាពខុសគ្នាតាមតំណពូជអាចប្រមូលផ្តុំបាន។ ក្នុងធម្មជាតិ ត្រូវបង្ហាញថាលក្ខណៈដែលមានស្រាប់អាចព្យាករចំនួនកូនប្រៀបធៀបក្នុងបរិស្ថាននោះ និងផ្ទេរទៅកូនចៅ។ ប្រៀបធៀបគ្រួសារដែលមានរបបអាហារស្រដៀងគ្នា។ បើភាពខុសគ្នាបាត់ទៅ ការពន្យល់តាមហ្សែននឹងខ្សោយចុះ។'),
 t('Why might parents and offspring resemble each other even without genetic transmission of that trait?','ហេតុអ្វីមេបានិងកូនអាចស្រដៀងគ្នា ទោះលក្ខណៈនោះមិនបានផ្ទេរតាមហ្សែន?'),
 'Darwin · 1859 · I, III, IV',origin],
 [
 t('Darwin & Wallace','ដាវីន និង វ៉ាឡេស'),
 t('In 1858, texts by Darwin and Alfred Russel Wallace were presented together. Wallace’s original manuscript is lost. The printed essay survives.','នៅឆ្នាំ ១៨៥៨ ស្នាដៃរបស់ដាវីន និង អាល់ហ្វ្រេដ រ៉ាសែល វ៉ាឡេស ត្រូវបានបង្ហាញរួមគ្នា។ សំណៅដើមរបស់វ៉ាឡេសបានបាត់ ប៉ុន្តែអត្ថបទបោះពុម្ពនៅសល់។'),
 t('Did they propose the same mechanism?','តើអ្នកទាំងពីរបានស្នើយន្តការដូចគ្នាឬទេ?'),
 t('Compare Wallace’s account of varieties with Darwin’s treatment of competition in chapter III. Cite one passage from each. Distinguish a shared prediction from a claim about who first conceived it.','ប្រៀបធៀបការពន្យល់របស់វ៉ាឡេសអំពីវ៉ារ្យ៉ង់ជាមួយការពន្យល់របស់ដាវីនអំពីការប្រកួតប្រជែងក្នុងជំពូក III។ យោងមួយវគ្គពីអត្ថបទនីមួយៗ។ បែងចែកការព្យាកររួមពីការអះអាងថានរណាគិតឃើញមុន។'),
 t('Both accounts allow an advantageous variety to increase under limited resources. Trace the role of competition and reproduction in each passage. Similar predictions alone cannot establish priority. Date each surviving draft or letter and distinguish the 1858 presentation from the 1859 book.','ការពន្យល់ទាំងពីរអនុញ្ញាតឱ្យវ៉ារ្យ៉ង់ដែលមានគុណសម្បត្តិកើនឡើងពេលធនធានមានកំណត់។ វិភាគតួនាទីនៃការប្រកួតប្រជែងនិងការបន្តពូជក្នុងវគ្គនីមួយៗ។ ការព្យាករស្រដៀងគ្នាមិនអាចបញ្ជាក់ថានរណាគិតមុនទេ។ កំណត់កាលបរិច្ឆេទនៃសំណៅ ឬសំបុត្រ ហើយបែងចែកការបង្ហាញឆ្នាំ ១៨៥៨ ពីសៀវភៅឆ្នាំ ១៨៥៩។'),
 t('What could a newly dated letter settle, and what would remain uncertain?','តើសំបុត្រដែលទើបកំណត់កាលបរិច្ឆេទបានអាចបញ្ជាក់អ្វី ហើយអ្វីនៅតែមិនច្បាស់?'),
 'Wallace · 1858 · Cambridge','https://www.darwinproject.ac.uk/people/about-darwin/origin-species/alfred-russel-wallace-s-essay-varieties'],
 [
 t('Divergence','ការបែកសាខា'),
 t('Chapter IV includes Darwin’s branching diagram. Imagine a related group of island birds with few intermediate beak sizes.','ជំពូក IV មានគំនូសបែកសាខារបស់ដាវីន។ ស្រមៃពីក្រុមបក្សីលើកោះដែលមានបុព្វបុរសរួម ហើយកម្រមានចំពុះទំហំមធ្យម។'),
 t('Can an empty gap reveal a cause?','តើចន្លោះទទេអាចប្រាប់ពីមូលហេតុបានទេ?'),
 t('Contrast competition favoring extreme beak sizes with extinction of intermediate lineages. Derive a prediction for reproductive success when a beak type is rare. Which evidence could discriminate between the histories?','ប្រៀបធៀបការប្រកួតប្រជែងដែលអនុគ្រោះចំពុះតូចឬធំខ្លាំង ជាមួយការផុតពូជនៃខ្សែពូជចំពុះមធ្យម។ ព្យាករជោគជ័យបន្តពូជពេលប្រភេទចំពុះមួយកម្រ។ តើភស្តុតាងអ្វីអាចបែងចែកប្រវត្តិទាំងពីរ?'),
 t('If competition is strongest among similar feeders, a rare type using an abundant resource may leave more offspring. Compare its success across frequencies while accounting for food supply. Dated remains may instead document lost branches. Either process can leave a gap today.','បើការប្រកួតប្រជែងខ្លាំងបំផុតរវាងបក្សីដែលស៊ីអាហារដូចគ្នា ប្រភេទកម្រដែលប្រើធនធានសម្បូរអាចមានកូនច្រើន។ ប្រៀបធៀបជោគជ័យតាមប្រេកង់ ដោយគិតពីបរិមាណអាហារ។ សំណល់ដែលដឹងអាយុអាចបង្ហាញសាខាដែលបាត់។ ដំណើរការទាំងពីរអាចបង្កើតចន្លោះ។'),
 t('Would competition alone explain why two groups stop interbreeding?','តើការប្រកួតប្រជែងតែមួយមុខអាចពន្យល់ថាហេតុអ្វីក្រុមពីរឈប់បង្កាត់ជាមួយគ្នាបានទេ?'),
 'Darwin · 1859 · IV',origin],
 [
 t('Missing fossils','ផូស៊ីលដែលបាត់'),
 t('In chapter IX Darwin addresses gaps in the geological record. Suppose a lineage occurs in ten successive beds. Each bed has an independent 20% chance of yielding a fossil of it.','ក្នុងជំពូក IX ដាវីនពិភាក្សាពីចន្លោះក្នុងកំណត់ត្រាភូគព្ភសាស្ត្រ។ សន្មតថាខ្សែពូជមួយមានក្នុងស្រទាប់ថ្ម ១០ ជាប់គ្នា។ ស្រទាប់នីមួយៗមានឱកាសឯករាជ្យ ២០% ក្នុងការរកឃើញផូស៊ីលរបស់វា។'),
 t('How surprising is a complete absence?','តើការរកមិនឃើញសោះគួរឱ្យភ្ញាក់ផ្អើលប៉ុណ្ណា?'),
 t('Calculate the probability of zero finds if the lineage persisted. Compare this with local absence throughout. How would shared preservation conditions affect your inference?','គណនាប្រូបាប៊ីលីតេនៃការរកមិនឃើញសោះ បើខ្សែពូជនៅតែមាន។ ប្រៀបធៀបនឹងករណីដែលវាអវត្តមានរហូតនៅតំបន់នោះ។ តើលក្ខខណ្ឌរក្សាផូស៊ីលដូចគ្នាប៉ះពាល់ដល់ការសន្និដ្ឋានយ៉ាងណា?'),
 t('P(no finds | present) = 0.8¹⁰ ≈ 0.107. With no false positives, P(no finds | absent) = 1. The likelihood ratio favors absence by about 9.3 to 1. Posterior odds also require prior odds. Correlated preservation failures could make an empty sequence more likely.','P(រកមិនឃើញ | មាន) = 0.8¹⁰ ≈ 0.107។ បើគ្មានលទ្ធផលវិជ្ជមានក្លែងក្លាយ P(រកមិនឃើញ | គ្មាន) = 1។ ផលធៀបលទ្ធភាពគាំទ្រអវត្តមានប្រហែល 9.3 ទល់នឹង 1។ ដើម្បីរកអត្រាក្រោយឃើញទិន្នន័យ យើងត្រូវការអត្រាមុនផងដែរ។ បើការបាត់ផូស៊ីលជាប់ទាក់ទងគ្នា ចន្លោះនេះអាចកើតញឹកញាប់ជាងមុន។'),
 t('What could fossils of similar species tell you about the 20% assumption?','តើផូស៊ីលប្រភេទស្រដៀងគ្នាអាចប្រាប់អ្វីអំពីការសន្មត ២០%?'),
 'Darwin · 1859 · IX',origin],
 [
 t('Finch competition','ការប្រកួតរបស់បក្សីហ្វីនច៍'),
 t('Grant and Grant documented a shift toward smaller beaks in Geospiza fortis on Daphne Major after a large competitor arrived and a drought depleted food.','ហ្គ្រាន និង ហ្គ្រាន បានកត់ត្រាថាចំពុះរបស់ Geospiza fortis នៅកោះ Daphne Major ប្រែទៅតូចជាងមុន ក្រោយគូប្រជែងធំមួយមកដល់ ហើយគ្រោះរាំងស្ងួតធ្វើឱ្យអាហារខ្វះខាត។'),
 t('Was the competitor decisive?','តើគូប្រជែងជាកត្តាសម្រេចឬទេ?'),
 t('Define the counterfactual needed to isolate the effect of competition from drought. Use historical island records to propose a comparison. Which variables would you adjust for, and which lie on the causal path?','កំណត់ស្ថានភាពសន្មតសម្រាប់ញែកឥទ្ធិពលនៃការប្រកួតប្រជែងចេញពីគ្រោះរាំងស្ងួត។ ស្នើការប្រៀបធៀបដោយប្រើកំណត់ត្រាកោះពីអតីតកាល។ តើអថេរណាត្រូវកែតម្រូវ ហើយអថេរណាស្ថិតនៅលើខ្សែហេតុផល?'),
 t('Estimate the change under the same drought without the competitor. Compare changes on matched islands with and without the competitor. Examine earlier trends, rainfall and initial seed supply. Seed depletion after arrival may mediate competition, so adjusting for it can hide part of the total effect.','ប៉ាន់ស្មានការប្រែប្រួលក្រោមគ្រោះរាំងស្ងួតដូចគ្នា បើគ្មានគូប្រជែង។ ប្រៀបធៀបការប្រែប្រួលលើកោះស្រដៀងគ្នាដែលមាននិងគ្មានគូប្រជែង។ ពិនិត្យនិន្នាការមុន បរិមាណភ្លៀង និងគ្រាប់ពូជដំបូង។ ការថយគ្រាប់ពូជក្រោយគូប្រជែងមកដល់អាចជាអន្តរការី។ ការកែតម្រូវវាអាចបាំងឥទ្ធិពលសរុបមួយផ្នែក។'),
 t('Why are hundreds of birds on one island still only one island-level comparison?','ហេតុអ្វីបក្សីរាប់រយក្បាលលើកោះតែមួយ នៅតែតំណាងឱ្យឯកតាតែមួយក្នុងការប្រៀបធៀបកោះ?'),
 'Grant & Grant · 2006','https://pubmed.ncbi.nlm.nih.gov/16840700/'],
 [
 t('Drift or selection?','ចៃដន្យ ឬជម្រើស?'),
 t('In a hypothetical isolated diploid population, an allele rises from 0.40 to 0.46 in one generation. Assume exact frequencies. Under neutral Wright–Fisher sampling, Var(Δp) = p(1 − p) / (2Nₑ).','ក្នុងប្រជាករឌីប្លូអ៊ីតដាច់ដោយឡែកមួយដែលយើងសន្មត ប្រេកង់អាឡែលកើនពី 0.40 ទៅ 0.46 ក្នុងមួយជំនាន់។ សន្មតថាប្រេកង់វាស់បានច្បាស់។ តាមគំរូអព្យាក្រឹត Wright–Fisher មាន Var(Δp) = p(1 − p) / (2Nₑ)។'),
 t('When does the same change look unusual?','តើការប្រែប្រួលដូចគ្នាមើលទៅខុសធម្មតានៅពេលណា?'),
 t('Standardize the shift for effective sizes of 50 and 5,000. What changes if Nₑ is estimated from the same locus? Explain how migration or sampling error could distort a selection claim.','បម្លែងបម្រែបម្រួលនេះជាឯកតាគម្លាតស្តង់ដារ សម្រាប់ទំហំប្រជាករប្រសិទ្ធ ៥០ និង ៥០០០។ តើមានបញ្ហាអ្វីបើប៉ាន់ស្មាន Nₑ ពីទីតាំងហ្សែនដដែល? តើការធ្វើចំណាកស្រុក ឬកំហុសសំណាកអាចប៉ះពាល់ដល់ការអះអាងអំពីជម្រើសធម្មជាតិយ៉ាងណា?'),
 t('The standard deviations are about 0.049 and 0.0049. The change is 1.22 or 12.25 standard deviations. A poor fit to the second neutral model leaves the cause open. Fitting Nₑ to the focal shift can absorb the signal. Seek independent estimates, account for sampling variance and check for incoming ancestry.','គម្លាតស្តង់ដារប្រហែល 0.049 និង 0.0049។ បម្រែបម្រួលស្មើ 1.22 ឬ 12.25 គម្លាតស្តង់ដារ។ គំរូទីពីរមិនសូវស្របនឹងទិន្នន័យ ប៉ុន្តែមូលហេតុនៅមិនទាន់ច្បាស់។ ការប៉ាន់ស្មាន Nₑ ពីការប្រែប្រួលដដែលអាចបាំងសញ្ញា។ ប្រើការប៉ាន់ស្មានឯករាជ្យ គិតពីវ៉ារ្យ៉ង់សំណាក និងពិនិត្យការហូរហ្សែនចូល។'),
 t('Would your conclusion change if this was the largest shift among a million loci?','បើនេះជាការប្រែប្រួលធំបំផុតក្នុងចំណោមទីតាំងហ្សែនមួយលាន តើសេចក្ដីសន្និដ្ឋាននឹងប្រែទេ?'),
 'Stanford · Population Genetics',genetics],
 [
 t('Species boundaries','ព្រំដែនប្រភេទ'),
 t('In chapter VIII Darwin questions the use of sterility as an absolute boundary. Imagine two floodplain plants near Tonlé Sap with distinct flowering times, occasional fertile hybrids and some shared ancestry. This is a fictional case.','ក្នុងជំពូក VIII ដាវីនសួរថាតើភាពអាចបន្តពូជបានអាចកំណត់ព្រំដែនប្រភេទដាច់ខាតឬទេ។ ស្រមៃពីរុក្ខជាតិពីរក្រុមនៅវាលលិចទឹកក្បែរទន្លេសាប ដែលផ្ការីកខុសពេល មានកូនកាត់អាចបន្តពូជបានម្តងម្កាល និងមានបុព្វបុរសរួមមួយផ្នែក។ នេះជាករណីប្រឌិត។'),
 t('How many species would you recognize?','តើអ្នកនឹងបែងចែកជាប៉ុន្មានប្រភេទ?'),
 t('Defend a classification under two species concepts. Compare continuous divergence with gene flow against isolation followed by secondary contact. What pattern in existing historical records would change your verdict?','ការពារការចាត់ថ្នាក់តាមនិយមន័យប្រភេទពីរ។ ប្រៀបធៀបការបែកខុសគ្នាជាបន្តបន្ទាប់ជាមួយលំហូរហ្សែន និងការរស់នៅដាច់ដោយឡែកហើយជួបគ្នាវិញ។ តើលំនាំអ្វីក្នុងកំណត់ត្រាពីមុននឹងប្ដូរមតិអ្នក?'),
 t('Under reproductive isolation, quantify how much flowering time limits exchange. Under a lineage concept, look for persistent independent histories. Fertile hybrids alone settle neither question. Dated distributions showing past separation followed by recent overlap would favor secondary contact, subject to gaps in collecting.','តាមការបំបែកផ្នែកបន្តពូជ ចូរវាស់ថាពេលផ្ការីកកម្រិតការផ្លាស់ប្ដូរហ្សែនប៉ុណ្ណា។ តាមគំនិតខ្សែពូជ ស្វែងរកប្រវត្តិឯករាជ្យដែលបន្តបានយូរ។ កូនកាត់អាចបន្តពូជបានមិនគ្រប់គ្រាន់សម្រាប់សម្រេចទេ។ កំណត់ត្រាទីតាំងដែលបង្ហាញការបែកពីមុននិងការជួបវិញថ្មីៗគាំទ្រការជួបជាលើកទីពីរ តែត្រូវគិតពីចន្លោះទិន្នន័យ។'),
 t('How would flowering times shifting with the flood season affect your argument?','បើពេលផ្ការីកប្រែប្រួលតាមរដូវទឹកឡើង តើវាប៉ះពាល់ដល់ហេតុផលអ្នកយ៉ាងណា?'),
 'Genomics of plant speciation',plants],
 [
 t('Conflicting trees','មែកធាងខ្វែងគ្នា'),
 t('A species tree groups A with B. In 600 hypothetical independent gene trees, 360 group AB, 155 group AC and 85 group BC. Under simple incomplete lineage sorting in a randomly mating ancestral population the two alternatives are equally probable.','មែកធាងប្រភេទដាក់ A ជាមួយ B។ ក្នុងមែកធាងហ្សែនឯករាជ្យសន្មត ៦០០ មាន ៣៦០ ដាក់ AB ជាមួយគ្នា ១៥៥ ដាក់ AC និង ៨៥ ដាក់ BC។ ក្រោមគំរូបែងចែកខ្សែពូជមិនពេញលេញនៃប្រជាករបុព្វបុរសដែលបង្កាត់ដោយចៃដន្យ ជម្រើសទាំងពីរមានប្រូបាប៊ីលីតេស្មើគ្នា។'),
 t('Does discordance prove interbreeding?','តើភាពខ្វែងគ្នាបញ្ជាក់ការបង្កាត់ឆ្លងក្រុមឬទេ?'),
 t('Condition on the discordant trees. Compute the expected counts and Pearson χ². Argue for or against past gene flow between A and C. Challenge the independence assumption and name a rival demographic history.','ពិចារណាតែមែកធាងដែលខ្វែងគ្នា។ គណនាចំនួនរំពឹងទុក និង Pearson χ²។ ផ្ដល់ហេតុផលគាំទ្រ ឬជំទាស់នឹងលំហូរហ្សែនកាលពីមុនរវាង A និង C។ វាយតម្លៃសម្មតិកម្មឯករាជ្យ និងស្នើប្រវត្តិប្រជាករផ្សេងទៀត។'),
 t('Of 240 conflicting trees, expect 120 of each. χ² = 2 × 35² / 120 ≈ 20.42 with one degree of freedom. This challenges symmetry. Ancestral population structure can also favor AC. Linked regions may repeat one history, overstating precision. Compare independent genomic blocks and the ages of shared ancestors.','ក្នុងមែកធាងខ្វែងគ្នា ២៤០ រំពឹង ១២០ ក្នុងមួយក្រុម។ χ² = 2 × 35² / 120 ≈ 20.42 ជាមួយសេរីភាពមួយកម្រិត។ លទ្ធផលនេះប្រឆាំងនឹងស៊ីមេទ្រី។ រចនាសម្ព័ន្ធប្រជាករបុព្វបុរសក៏អាចអនុគ្រោះ AC។ តំបន់ហ្សែនជាប់គ្នាអាចបង្ហាញប្រវត្តិដដែល ធ្វើឱ្យយើងជឿលើភាពច្បាស់លាស់ហួសកម្រិត។ ប្រៀបធៀបប្លុកហ្សែនឯករាជ្យ និងអាយុបុព្វបុរសរួម។'),
 t('Can these counts alone tell you the direction of gene flow? Defend your answer.','តើចំនួនទាំងនេះគ្រប់គ្រាន់ដើម្បីប្រាប់ទិសលំហូរហ្សែនឬទេ? ចូរការពារចម្លើយ។'),
 'Hibbins & Hahn · 2022','https://pmc.ncbi.nlm.nih.gov/articles/PMC9208645/']
 ]
 const prefix='scc.darwin.v1.'
 const restore=(key,def='')=>{try{return sessionStorage.getItem(prefix+key)??def}catch{return def}}
 const persist=(key,v)=>{try{sessionStorage.setItem(prefix+key,v);return true}catch{return false}}
 const data=cases.map((_,i)=>({draft:restore('d'+i),reviewed:restore('r'+i)==='1'}))
 let i=Number(restore('index','0'));if(!cases[i])i=0
 const levelNames=km?['មធ្យមសិក្សាបឋមភូមិ','មធ្យមសិក្សាទុតិយភូមិ','បរិញ្ញាបត្រ','ស្រាវជ្រាវ']:['Lower secondary','Upper secondary','Undergraduate','Research']
 root.innerHTML=`<style>${css}
 details{background:#0c2532;line-height:${km?1.9:1.55};border-color:#628074}
 summary{background:linear-gradient(120deg,#154d43,#0c3134);padding:15px 19px}
 .exam{display:grid;grid-template-columns:minmax(230px,28%) minmax(0,1fr)}
 aside{padding:20px;background:radial-gradient(ellipse at 0 0,#38624f,transparent 62%),#0b3636;border-right:1px solid #497064}
 .shelf{display:flex;align-items:center;gap:16px;margin-bottom:20px}
 img{width:clamp(76px,9cqw,119px);height:auto;transform:rotate(-3deg);box-shadow:2px 5px 12px #001c23b8;border-radius:3px}
 a{color:#9af6e1;text-underline-offset:4px;overflow-wrap:anywhere;font-weight:650}
 a:focus-visible{outline:2px solid gold}
 .shelf a{display:block;color:#ffebba;font:italic 600 clamp(18px,2cqw,25px)/1.3 Georgia,serif;margin:6px 0}
 .shelf small{font-size:13px;color:#e1f3dc}
 #list{display:grid;gap:4px;margin:12px 0 0}
 #list button{display:flex;align-items:center;text-align:left;gap:10px;padding:7px 10px;background:transparent;border-color:transparent}
 #list button span{font:14px ui-monospace,monospace;color:#b6dcd1}
 #list button:hover,#list button[aria-current=true]{color:#142f32;background:#ffe2a3}
 #list button:is(:hover,[aria-current=true]) span{color:inherit}
 article{min-width:0;padding:clamp(16px,3cqw,38px);background:linear-gradient(135deg,#153940,#0b2434 58%)}
 h2{color:#fff2ce;font:600 clamp(24px,3cqw,35px)/${km?1.7:1.15} Georgia,"Noto Sans Khmer",serif;margin:10px 0 16px;scroll-margin:95px}
 h3{font-size:16px;margin:0 0 6px;color:#ffe1a5}
 p{margin:10px 0 16px;max-width:76ch}
 #context{border-left:3px solid #91e9ce;background:#0924309c;border-radius:0 12px 12px 0;padding:14px 16px}
 #num,#count{color:#97f1d4;font-weight:750;letter-spacing:${km?'0':'.06em'}}
 #prompt{font-size:1.1em}
 #cite{display:inline-block;margin-bottom:16px}
 textarea{padding:11px 13px;resize:vertical;min-height:104px;cursor:text;margin-top:6px;line-height:1.65}
 textarea::placeholder{color:#accaCA;opacity:1}
 #info{margin:5px 0 16px}
 #review{background:#ffe1a0;color:#102d31}
 #sample{margin:14px 0;padding:16px;border:1px solid #618575;border-radius:14px;background:#103b3d}
 #sample p:last-child{margin-bottom:0}
 .foot{border-top:1px solid #39605f;padding-top:15px;display:flex;justify-content:space-between;gap:8px;margin-top:16px}
 #pick,.mobile{display:none}
 @container(max-width:850px){.exam{display:block}aside{border:0;padding:14px 16px}.shelf{margin-bottom:12px}.shelf img{width:67px}.shelf a{font-size:20px}#list{display:none}.mobile,#pick{display:block}#pick{margin-top:6px}#count{display:none}.shelf small{font-size:13px}#review,#mark{width:100%}}
 </style>
 <details ${opened?'open':''} lang="${km?'km':'en'}"><summary><span>${t('Darwin and the origin of species','ដាវីន និងដើមកំណើតនៃប្រភេទ')}<small>${t('Research · PhD seminar · 8 questions','ស្រាវជ្រាវ · សិក្ខាសាលាថ្នាក់បណ្ឌិត · ៨ សំណួរ')}</small></span></summary>
 <nav id="levels"></nav>
 <div class="exam"><aside>
 <div class="shelf"><img width="259" height="400" alt="" src="data:image/webp;base64,${book}"><div><small>Charles Darwin</small><a target="_blank" rel="noopener noreferrer" href="${origin}">On the Origin of Species ↗</a><small>${t('Read the 1859 text · PDF','អានអត្ថបទឆ្នាំ ១៨៥៩ · PDF')}</small></div></div>
 <small id="count"></small><div id="list"></div>
 <label class="mobile" for="pick">${t('Choose a question','ជ្រើសរើសសំណួរ')}</label><select id="pick"></select>
 </aside><article>
 <small id="num"></small><h2 id="title" tabindex="-1"></h2>
 <p id="context"></p><p id="prompt"></p><a id="cite" rel="noopener noreferrer" target="_blank"></a>
 <label for="draft">${t('Defend your answer','ការពារចម្លើយរបស់អ្នក')}</label>
 <textarea id="draft" rows="3" maxlength="12000" placeholder="${t('State your claim, cite evidence and explain what could change your mind.','បង្ហាញការអះអាង យោងភស្តុតាង និងពន្យល់អ្វីដែលអាចប្ដូរមតិអ្នក។')}"></textarea>
 <small id="info"></small>
 <div class="row"><button id="review" aria-controls="sample" aria-expanded="false"></button><button id="mark"></button></div>
 <section id="sample" hidden><h3>${t('One defensible argument','អំណះអំណាងមួយដែលអាចការពារបាន')}</h3><p id="reason"></p><h3>${t('Oral defense','ការការពារផ្ទាល់មាត់')}</h3><p id="oral"></p></section>
 <div class="foot"><button id="prev">← ${t('Previous','មុន')}</button><button id="next">${t('Next question','សំណួរបន្ទាប់')} →</button></div>
 </article></div></details>`
 function levels(){
  $('levels').innerHTML=levelNames.map((name,j)=>'<button aria-pressed="'+(j===3)+'">'+(get('path.v1.41.'+j,false)?'✓ ':'')+name+'</button>').join('')
  Array.from($('levels').children).forEach((b,j)=>b.onclick=()=>{if(j!==3)choose(41,j)})
 }
 levels()
 const reviewed=t('Reviewed','បានពិនិត្យ')
 function status(){
  const amount=data.filter(d=>d.reviewed).length
  const count=reviewed+' · '+amount+' / '+cases.length
  $('count').textContent=count
  $('num').textContent=t('QUESTION ','សំណួរ ')+(i+1)+' / '+cases.length+'   ·   '+count
  cases.forEach(([name],j)=>{
   const btn=$('list').children[j],flag=data[j].reviewed?'✓ ':''
   btn.innerHTML='<span>0'+(j+1)+'</span>'+flag+esc(name)
   btn.setAttribute('aria-current',String(j===i))
   $('pick').options[j].text=flag+(j+1)+' · '+name
  })
  $('pick').selectedIndex=i
  $('mark').textContent=data[i].reviewed?'✓ '+reviewed:t('Mark reviewed','សម្គាល់ថាបានពិនិត្យ')
  $('mark').setAttribute('aria-pressed',String(data[i].reviewed))
  $('mark').disabled=!data[i].reviewed&&($('sample').hidden||!data[i].draft.trim())
 }
 function review(show){
  $('sample').hidden=!show
  $('review').setAttribute('aria-expanded',String(show))
  $('review').textContent=show?t('Hide discussion','លាក់ការពិភាក្សា'):t('Compare reasoning','ប្រៀបធៀបហេតុផល')
  status()
 }
 function info(ok){
  $('info').textContent=(ok?t('Drafts stay in this tab.','សេចក្ដីព្រាងរក្សាទុកក្នុងផ្ទាំងនេះ។'):t('Storage unavailable. Copy your notes before leaving.','មិនអាចរក្សាទុកបានទេ។ ចម្លងកំណត់ត្រាមុនពេលចាកចេញ។'))+' '+t('Write and compare to mark reviewed. Self-assessment only.','សរសេរនិងប្រៀបធៀប ដើម្បីសម្គាល់ថាបានពិនិត្យ។ វាយតម្លៃដោយខ្លួនឯង។')
 }
 function show(j,focus=true){
  if(!cases[j])return
  i=j
  const [,context,title,prompt,reason,oral,source,url]=cases[i]
  for(const [key,value] of Object.entries({title,context,prompt,reason,oral}))$(key).textContent=value
  $('cite').href=url
  $('cite').textContent=t('Read · ','អាន · ')+source+' ↗'
  $('draft').value=data[i].draft
  $('prev').disabled=i===0
  $('next').disabled=i===cases.length-1
  info(persist('index',i))
  review(false)
  if(focus){$('title').focus({preventScroll:true});$('title').scrollIntoView({block:'start'})}
 }
 cases.forEach((_,j)=>{
  const btn=document.createElement('button')
  btn.onclick=()=>show(j)
  $('list').append(btn)
  $('pick').add(new Option('',j))
 })
 $('pick').onchange=()=>show($('pick').selectedIndex)
 $('prev').onclick=()=>show(i-1)
 $('next').onclick=()=>show(i+1)
 $('draft').oninput=()=>{
  data[i].draft=$('draft').value
  info(persist('d'+i,data[i].draft))
  status()
 }
 $('review').onclick=()=>review($('sample').hidden)
 $('mark').onclick=()=>{
  data[i].reviewed=!data[i].reviewed
  if(!persist('r'+i,+data[i].reviewed))info(false)
  status()
 }
 show(i,false)
}
