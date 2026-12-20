// School Connect Cambodia • Chemistry studio
;(()=>{
'use strict'
const root=document.getElementById('root')
if(!root||document.getElementById('scc-chem-setup'))return
const directory=[["#matter/motion","Particle motion","ចលនាភាគល្អិត","kinetic energy gases gas law molecules temperature pressure matter chemistry 3D ឧស្ម័ន"],["#reactions","Organic reactions","ប្រតិកម្មសរីរាង្គ","70 organic chemistry reactions carbonyl aldol substitution elimination គីមីសរីរាង្គ"],["#instruments","Analytical instruments","ឧបករណ៍វិភាគ","20 chemistry instruments HPLC GC spectroscopy NMR mass chromatography IR Raman pH lab ឧបករណ៍"]]
const routes=directory.map(r=>r[0])
const reactions=`Alkene hydrogenation|CH₂=CH₂|CH₃–CH₃|Each carbon gains a hydrogen. A single bond replaces the double bond.|កាបូននីមួយៗទទួល H មួយ។ សម្ព័ន្ធទ្វេក្លាយជាសម្ព័ន្ធទោល។
Alkene hydration|CH₂=CH₂|CH₃–CH₂OH|H and OH add across the double bond to form an alcohol.|H និង OH ភ្ជាប់ទៅកាបូនទាំងពីរបង្កើតអាល់កុល។
Markovnikov addition|CH₃–CH=CH₂|CH₃–CHBr–CH₃|In this HBr addition, Br joins the more substituted carbon.|ក្នុងឧទាហរណ៍នេះ Br ភ្ជាប់ទៅកាបូនកណ្ដាល។
Anti-Markovnikov hydration|CH₃–CH=CH₂|CH₃–CH₂–CH₂OH|The OH ends up on the less substituted end of the double bond.|ក្រុម OH ភ្ជាប់ទៅកាបូននៅចុងខ្សែ។
Alkene bromination|CH₂=CH₂|BrCH₂–CH₂Br|The two bromines end up on adjacent carbons.|អាតូម Br ទាំងពីរភ្ជាប់លើកាបូនជាប់គ្នា។
Halohydrin formation|CH₃–CH=CH₂|CH₃–CH(OH)–CH₂Br|Neighboring carbons acquire OH and Br rather than two identical groups.|កាបូនពីរជាប់គ្នាទទួលក្រុម OH និង Br។
Syn dihydroxylation|CH₂=CH₂|HOCH₂–CH₂OH|Both OH groups arrive on the same face of the alkene.|ក្រុម OH ទាំងពីរចូលពីផ្ទៃតែមួយនៃអាល់កែន។
Epoxidation|CH₂=CH₂|Oxirane · C₂H₄O|One oxygen bridges the two carbons in a three-membered ring.|អុកស៊ីសែនមួយភ្ជាប់កាបូនទាំងពីរជាវង់មានបីអាតូម។
Alkyne partial hydrogenation|CH₃–C≡C–CH₃|cis-CH₃–CH=CH–CH₃|Adding one pair of H atoms to the same face leaves a cis alkene.|ការបន្ថែម H ពីរនៅផ្ទៃតែមួយបង្កើតអាល់កែន cis។
Alkyne hydration|CH₃–C≡CH|CH₃–CO–CH₃|An intermediate enol rearranges to the more stable ketone in this example.|អេណុលប្ដូរទៅជាកេតូនដែលមានស្ថិរភាពជាង។
SN2 substitution|CH₃CH₂Br|CH₃CH₂OH|The new C–O bond forms as the C–Br bond breaks in one step.|សម្ព័ន្ធ C–O កើតឡើងពេល C–Br បែកក្នុងជំហានតែមួយ។
SN1 substitution|(CH₃)₃CCl|(CH₃)₃COH|Chloride leaves before the new bond forms at the central carbon.|Cl ចាកចេញមុនពេលកើតសម្ព័ន្ធថ្មីលើកាបូនកណ្ដាល។
Williamson ether synthesis|CH₃CH₂O⁻ + CH₃I|CH₃CH₂OCH₃|Oxygen connects two carbon groups to form an ether.|អុកស៊ីសែនភ្ជាប់ក្រុមកាបូនពីរបង្កើតអេទែ។
Alcohol to alkyl halide|CH₃CH₂OH|CH₃CH₂Cl|A chlorine replaces the alcohol functional group.|Cl ជំនួសក្រុម OH របស់អាល់កុល។
Amine alkylation|CH₃NH₂ + CH₃I|(CH₃)₂NH|Nitrogen gains a carbon group. The neutral product is shown after proton loss.|អាសូតទទួលក្រុមកាបូនថ្មី រួចបាត់បង់ប្រូតុង។
Epoxide ring opening|Oxirane · C₂H₄O|HOCH₂–CH₂OH|Opening a strained three-membered ring with water gives a diol.|វង់បីអាតូមបើកដោយទឹកបង្កើតអាល់កុលមាន OH ពីរ។
E2 elimination|CH₃CHBrCH₃|CH₃–CH=CH₂|Loss of H and Br from adjacent carbons forms a double bond in one step.|H និង Br ចាកចេញក្នុងជំហានតែមួយ បង្កើតសម្ព័ន្ធទ្វេ។
E1 elimination|(CH₃)₃CBr|(CH₃)₂C=CH₂|A carbocation forms first, then proton loss creates the double bond.|កាបូកាត្យុងកើតមុន រួចបាត់ប្រូតុងបង្កើតសម្ព័ន្ធទ្វេ។
Alcohol dehydration|CH₃CH₂OH|CH₂=CH₂|The alcohol loses the elements of water and becomes an alkene.|អាល់កុលបាត់បង់ទឹកមួយម៉ូលេគុលហើយក្លាយជាអាល់កែន។
Ether cleavage|CH₃–O–CH₂CH₃|CH₃I + CH₃CH₂OH|Cleaving one C–O bond separates the two carbon groups.|ការផ្ដាច់សម្ព័ន្ធ C–O មួយបំបែកក្រុមកាបូនទាំងពីរ។
Primary alcohol oxidation|CH₃CH₂OH|CH₃CHO|The carbon bearing OH loses hydrogen as a carbonyl forms.|កាបូនដែលមាន OH បាត់បង់ H ពេលកើតក្រុមកាបូនីល។
Secondary alcohol oxidation|CH₃CH(OH)CH₃|CH₃COCH₃|Two carbon neighbors remain attached to the new carbonyl carbon.|កាបូនពីរនៅតែភ្ជាប់ទៅនឹងកាបូនកាបូនីលថ្មី។
Aldehyde oxidation|CH₃CHO|CH₃COOH|The aldehyde gains oxygen and becomes a carboxylic acid.|អាល់ដេអ៊ីតទទួលអុកស៊ីសែនបង្កើតអាស៊ីតកាបុកស៊ីលិច។
Aldehyde reduction|CH₃CHO|CH₃CH₂OH|The carbonyl carbon gains H and a primary alcohol forms.|កាបូនកាបូនីលទទួល H ហើយបង្កើតអាល់កុលទីមួយ។
Ketone reduction|CH₃COCH₃|CH₃CH(OH)CH₃|The C=O group becomes CHOH while the carbon chain stays intact.|ក្រុម C=O ប្ដូរទៅ CHOH ដោយរក្សាខ្សែកាបូន។
Carboxylic acid reduction|CH₃COOH|CH₃CH₂OH|The acid carbon becomes the terminal carbon of an alcohol.|កាបូនរបស់ក្រុមអាស៊ីតក្លាយជាកាបូនចុងនៃអាល់កុល។
Ester reduction|CH₃COOCH₃|CH₃CH₂OH + CH₃OH|The acyl and alkoxy parts end up in separate alcohols.|ផ្នែកទាំងពីរនៃអេស្ទែបង្កើតអាល់កុលពីរផ្សេងគ្នា។
Amide reduction|CH₃CONH₂|CH₃CH₂NH₂|The carbonyl oxygen is removed while the C–N bond remains.|អុកស៊ីសែនចាកចេញ ហើយសម្ព័ន្ធ C–N នៅដដែល។
Alkene oxidative cleavage|CH₃CH=CHCH₃|2 CH₃CHO|Splitting the double bond gives two equal carbonyl fragments in this example.|ការកាត់សម្ព័ន្ធទ្វេនេះផ្ដល់បំណែកកាបូនីលស្មើគ្នាពីរ។
Benzylic oxidation|C₆H₅CH₃|C₆H₅COOH|Oxidation affects the side chain while the aromatic ring remains.|អុកស៊ីតកម្មលើខ្សែចំហៀងរក្សាវង់អារ៉ូម៉ាទិច។
Carbonyl hydration|CH₃CHO|CH₃CH(OH)₂|Water addition places two OH groups on a single carbon in equilibrium.|ការបន្ថែមទឹកធ្វើឱ្យកាបូនតែមួយមាន OH ពីរក្នុងលំនឹង។
Hemiacetal formation|CH₃CHO + CH₃OH|CH₃CH(OH)OCH₃|The former carbonyl carbon now carries both OH and OR.|កាបូនកាបូនីលដើមមានក្រុម OH និង OR។
Acetal formation|CH₃CHO + 2 CH₃OH|CH₃CH(OCH₃)₂|Two alkoxy groups replace the carbonyl oxygen in the net change.|ក្រុមអាល់កុកស៊ីពីរជំនួសអុកស៊ីសែនកាបូនីល។
Imine formation|CH₃CHO + CH₃NH₂|CH₃CH=NCH₃|A primary amine and a carbonyl form a C=N bond with water loss.|អាមីននិងកាបូនីលបង្កើតសម្ព័ន្ធ C=N ហើយបញ្ចេញទឹក។
Enamine formation|CH₃CHO + (CH₃)₂NH|CH₂=CHN(CH₃)₂|A secondary amine gives a double bond adjacent to nitrogen.|អាមីនទីពីរផ្ដល់សម្ព័ន្ធទ្វេក្បែរអាសូត។
Oxime formation|CH₃COCH₃ + NH₂OH|(CH₃)₂C=NOH|A C=N group carrying OH replaces the carbonyl.|ក្រុម C=N ភ្ជាប់នឹង OH ជំនួសកាបូនីល។
Grignard addition|CH₃CHO + CH₃MgBr|CH₃CH(OH)CH₃|A methyl group joins the carbonyl carbon. The final alcohol is shown.|ក្រុមមេទីលភ្ជាប់ទៅកាបូនកាបូនីល ផលចុងក្រោយជាអាល់កុល។
Wittig olefination|CH₃CHO + Ph₃P=CH₂|CH₃CH=CH₂|A new C=C replaces C=O and extends the chain by one carbon here.|សម្ព័ន្ធ C=C ជំនួស C=O និងបន្ថែមកាបូនមួយ។
Keto–enol tautomerism|CH₃COCH₃|CH₂=C(OH)CH₃|A proton shifts and a double bond moves. The enol is a minor form here.|ប្រូតុងនិងសម្ព័ន្ធទ្វេប្ដូរទីតាំង។ ទម្រង់អេណុលមានតិច។
Reductive amination|CH₃CHO + CH₃NH₂|CH₃CH₂NHCH₃|Reduction of the imine intermediate gives a new amine.|រេដុកម្មនៃអ៊ីមីនផ្ដល់អាមីនថ្មី។
Fischer esterification|CH₃COOH + CH₃CH₂OH|CH₃COOCH₂CH₃|An acid and alcohol form an ester and water reversibly.|អាស៊ីតនិងអាល់កុលបង្កើតអេស្ទែនិងទឹកដោយប្រតិកម្មច្រាសបាន។
Ester hydrolysis|CH₃COOCH₂CH₃|CH₃COOH + CH₃CH₂OH|Water splits the ester into an acid and an alcohol.|ទឹកបំបែកអេស្ទែជាអាស៊ីតនិងអាល់កុល។
Saponification|CH₃COOCH₃ + OH⁻|CH₃COO⁻ + CH₃OH|Basic hydrolysis forms a carboxylate ion and an alcohol.|អ៊ីដ្រូលីសក្នុងបាសបង្កើតអ៊ីយ៉ុងកាបុកស៊ីឡាតនិងអាល់កុល។
Transesterification|CH₃COOCH₃ + CH₃CH₂OH|CH₃COOCH₂CH₃|The ester exchanges its methoxy group for ethoxy.|អេស្ទែប្ដូរក្រុមមេតុកស៊ីទៅជាអេតុកស៊ី។
Acyl chloride hydrolysis|CH₃COCl|CH₃COOH|Water replaces the chlorine on the acyl carbon with OH.|ទឹកផ្ដល់ OH ជំនួស Cl នៅកាបូនអាស៊ីល។
Acyl chloride aminolysis|CH₃COCl + NH₃|CH₃CONH₂|Nitrogen replaces chlorine and forms an amide.|អាសូតជំនួសក្លរបង្កើតអាមីត។
Anhydride hydrolysis|(CH₃CO)₂O|2 CH₃COOH|Water splits the anhydride into two acid molecules.|ទឹកបំបែកអង់អ៊ីឌ្រីតទៅជាម៉ូលេគុលអាស៊ីតពីរ។
Amide hydrolysis|CH₃CONH₂|CH₃COOH + NH₄⁺|Acidic hydrolysis splits the C–N bond next to the carbonyl.|អ៊ីដ្រូលីសក្នុងអាស៊ីតផ្ដាច់ C–N ក្បែរកាបូនីល។
Lactone formation|HO(CH₂)₃COOH|γ-Butyrolactone|An OH group joins the acid end of the same molecule to make a cyclic ester.|ក្រុម OH ភ្ជាប់នឹងចុងអាស៊ីតនៃម៉ូលេគុលដដែល បង្កើតអេស្ទែវង់។
Peptide bond formation|2 H₂NCH₂COOH|H₂NCH₂CONHCH₂COOH|Two glycine units connect by a C–N amide bond in this net model.|គ្លីស៊ីនពីរភ្ជាប់គ្នាដោយសម្ព័ន្ធអាមីត C–N។
Aromatic bromination|C₆H₆|C₆H₅Br|A ring hydrogen is replaced by bromine and aromaticity is restored.|Br ជំនួស H នៅលើវង់ ហើយលក្ខណៈអារ៉ូម៉ាទិចកើតឡើងវិញ។
Aromatic sulfonation|C₆H₆|C₆H₅SO₃H|A sulfonic acid group replaces one ring hydrogen.|ក្រុមអាស៊ីតស៊ុលហ្វូនិចជំនួស H មួយលើវង់។
Friedel–Crafts alkylation|C₆H₆|C₆H₅CH₂CH₃|The ring gains a carbon side chain through a new C–C bond.|វង់ទទួលខ្សែចំហៀងតាមសម្ព័ន្ធ C–C ថ្មី។
Friedel–Crafts acylation|C₆H₆|C₆H₅COCH₃|An acyl group attaches directly to the ring to give a ketone.|ក្រុមអាស៊ីលភ្ជាប់ផ្ទាល់ទៅវង់បង្កើតកេតូន។
Aromatic hydrogenation|C₆H₆|Cyclohexane · C₆H₁₂|The six-carbon ring becomes saturated and loses aromaticity.|វង់កាបូនប្រាំមួយក្លាយជាឆ្អែត និងបាត់លក្ខណៈអារ៉ូម៉ាទិច។
Allylic bromination|CH₂=CHCH₃|CH₂=CHCH₂Br|Br replaces H next to a double bond while the double bond remains.|Br ជំនួស H នៅជិតសម្ព័ន្ធទ្វេដែលនៅដដែល។
Benzylic bromination|C₆H₅CH₃|C₆H₅CH₂Br|The side chain gains bromine instead of the ring.|Br ភ្ជាប់លើខ្សែចំហៀងនៃវង់។
Radical chlorination|CH₄|CH₃Cl|In the first substitution, a chlorine atom takes the place of one hydrogen.|ក្នុងការជំនួសដំបូង Cl ជំនួស H មួយ។
Phenol deprotonation|C₆H₅OH|C₆H₅O⁻|The phenol loses a proton. Resonance stabilizes the negative ion.|ផេណុលបាត់ប្រូតុង។ រេសូណង់ធ្វើឱ្យអ៊ីយ៉ុងអវិជ្ជមានមានស្ថិរភាព។
Suzuki coupling|C₆H₅Br + C₆H₅B(OH)₂|C₆H₅–C₆H₅|Two aromatic rings join through a single carbon–carbon bond.|វង់អារ៉ូម៉ាទិចពីរភ្ជាប់គ្នាដោយសម្ព័ន្ធទោល C–C។
Aldol addition|2 CH₃CHO|CH₃CH(OH)CH₂CHO|Two carbonyl molecules join to give a beta-hydroxy aldehyde.|ម៉ូលេគុលកាបូនីលពីរភ្ជាប់គ្នាបង្កើតអាល់ដេអ៊ីតមាន OH នៅទីតាំង β។
Aldol condensation|CH₃CH(OH)CH₂CHO|CH₃CH=CHCHO|Water loss from an aldol gives a double bond conjugated with the carbonyl.|ការបាត់ទឹកបង្កើតសម្ព័ន្ធទ្វេឆ្លាស់ជាមួយកាបូនីល។
Claisen condensation|2 CH₃COOEt|CH₃COCH₂COOEt|The product has two carbonyl groups separated by a single carbon.|ផលិតផលមានកាបូនីលពីរដែលខណ្ឌដោយកាបូនមួយ។
Michael addition|CH₂=CHCOCH₃ + Nu–H|NuCH₂CH₂COCH₃|A nucleophile bonds to the beta carbon. The carbonyl remains.|នុយក្លេអូភីលភ្ជាប់កាបូន β ហើយកាបូនីលនៅដដែល។
Diels–Alder cycloaddition|CH₂=CHCH=CH₂ + CH₂=CH₂|Cyclohexene · C₆H₁₀|Four diene carbons and two alkene carbons form a six-membered ring.|កាបូនបួនពីឌីអែន និងពីរពីអាល់កែនបង្កើតវង់ប្រាំមួយ។
Alkene metathesis|2 CH₃CH=CH₂|CH₃CH=CHCH₃ + CH₂=CH₂|The two alkenes exchange the groups at their double bonds.|អាល់កែនពីរផ្លាស់ប្ដូរក្រុមនៅសម្ព័ន្ធទ្វេ។
Addition polymerization|n CH₂=CH₂|[–CH₂–CH₂–]ₙ|Many double bonds open to build a long polyethylene chain.|សម្ព័ន្ធទ្វេជាច្រើនបើកភ្ជាប់ជាខ្សែប៉ូលីអេទីឡែនវែង។
Polyester formation|n HO–R–COOH|[–O–R–CO–]ₙ|Ester links join repeating units. Water is released as links form.|សម្ព័ន្ធអេស្ទែភ្ជាប់ឯកតាដដែលៗ ហើយបញ្ចេញទឹក។
Decarboxylation|CH₃COCH₂COOH|CH₃COCH₃ + CO₂|The acid group leaves as carbon dioxide and the chain shortens.|ក្រុមអាស៊ីតចាកចេញជា CO₂ ហើយខ្សែកាបូនខ្លីជាងមុន។
Cannizzaro disproportionation|2 C₆H₅CHO|C₆H₅COO⁻ + C₆H₅CH₂OH|One aldehyde is oxidized while the other is reduced.|អាល់ដេអ៊ីតមួយរងអុកស៊ីតកម្ម និងមួយទៀតរងរេដុកម្ម។`.split('\n').map(r=>r.split('|'))
const instruments=`UV–Vis|Light absorption|ការស្រូបពន្លឺ|Lamp → sample → photodiode|λ · nm|Concentration|កំហាប់|μM|10|100|0.012|0|AU|A dilute dye absorbs selected colors. Doubling concentration doubles absorbance in this model.|សូលុយស្យុងពណ៌ស្រូបពន្លឺខ្លះ។ កំហាប់ទ្វេដងធ្វើឱ្យអាប់ស័របង់ទ្វេដងក្នុងគំរូនេះ។
FTIR|Infrared spectroscopy|វិសាលគមអ៊ីនហ្វ្រារ៉េដ|IR → interferometer → sample → sensor|cm⁻¹|Film thickness|កម្រាស់ស្រទាប់|μm|5|50|0.018|0|AU|Molecular vibrations absorb infrared light. A thicker film increases absorbance at the same bands.|រំញ័រម៉ូលេគុលស្រូបពន្លឺអ៊ីនហ្វ្រារ៉េដ។ ស្រទាប់ក្រាស់ស្រូបកាន់តែច្រើន។
Raman|Light scattering|ការខ្ចាត់ពន្លឺ|Laser → sample → spectrometer|Δν · cm⁻¹|Exposure|រយៈពេលទទួលពន្លឺ|s|1|10|305|0|counts|Scattered photons exchange energy with vibrations. More exposure collects more photons.|ពន្លឺខ្ចាត់ប្ដូរថាមពលជាមួយរំញ័រ។ ពេលយូរជាងទទួលបានផូតុងច្រើន។
Fluorimeter|Fluorescence|ការបញ្ចេញពន្លឺ|Excitation → sample ↗ detector|λ · nm|Concentration|កំហាប់|nM|1|50|18|0|RFU|A dilute fluorescent sample emits light after excitation. Compare the emission peak heights.|សំណាកបញ្ចេញពន្លឺបន្ទាប់ពីទទួលថាមពល។ ប្រៀបធៀបកម្ពស់កំពូល។
¹H NMR|Proton environments|បរិស្ថានប្រូតុង|Magnet → radio pulse → receiver|δ · ppm|Magnetic field|ដែនម៉ាញេទិច|T|2|20|42.58|0|MHz|Field strength changes the proton resonance frequency. Chemical shifts stay nearly fixed on the ppm scale.|ដែនម៉ាញេទិចប្ដូរប្រេកង់រេសូណង់។ ទីតាំងកំពូលលើខ្នាត ppm ស្ទើរតែថេរ។
MS|Mass spectrometry|ម៉ាស់ស្ប៉ិចត្រូម៉ែត្រ|Ion source → analyzer → detector|m/z|Charge number|ចំនួនបន្ទុក|z|1|4|0|0|m/z|The analyzer sorts ions by mass per charge. Compare hypothetical 240 Da ions at different charge states.|ឧបករណ៍បែងចែកអ៊ីយ៉ុងតាមម៉ាស់ធៀបនឹងបន្ទុក។ ប្ដូរបន្ទុករបស់អ៊ីយ៉ុង 240 Da។
AAS|Atomic absorption|ការស្រូបដោយអាតូម|Line source → atoms → sensor|λ · nm|Concentration|កំហាប់|mg/L|1|10|0.082|0|AU|Free atoms absorb light at characteristic wavelengths. A calibration line connects absorbance to concentration.|អាតូមសេរីស្រូបពន្លឺតាមជំហានរលកជាក់លាក់។ ការក្រិតខ្នាតភ្ជាប់ការស្រូបទៅកំហាប់។
ICP–OES|Atomic emission|ការបញ្ចេញពន្លឺដោយអាតូម|Plasma → optics → detector|λ · nm|Concentration|កំហាប់|μg/L|1|80|120|0|counts|Excited atoms and ions emit light. Peak position identifies a line and intensity tracks abundance.|អាតូមនិងអ៊ីយ៉ុងបញ្ចេញពន្លឺ។ ទីតាំងកំពូលសម្គាល់បន្ទាត់ កម្ពស់បង្ហាញបរិមាណ។
XRF|X-ray fluorescence|ពន្លឺរស្មីអ៊ិច|X-rays → sample → detector|E · keV|Mass fraction|ប្រភាគម៉ាស|%|1|20|65|0|counts|Elements emit characteristic X-rays. This simplified model ignores absorption within the sample.|ធាតុបញ្ចេញរស្មីអ៊ិចជាក់លាក់។ គំរូសាមញ្ញនេះមិនគិតការស្រូបក្នុងសំណាក។
XRD|Crystal diffraction|ឌីប្រាក់ស្យុងគ្រីស្តាល់|X-rays → crystal → detector|2θ · °|Plane spacing|ចម្ងាយរវាងប្លង់|Å|1|5|0|0|°|Bragg’s law relates plane spacing to peak angle. Wavelength is fixed at 1.54 Å for first order.|ច្បាប់ Bragg ភ្ជាប់ចម្ងាយប្លង់ទៅមុំកំពូល។ ជំហានរលកថេរ 1.54 Å។
HPLC|Liquid chromatography|ក្រូម៉ាតូក្រាហ្វីរាវ|Pump → column → UV detector|t · min|Flow rate|អត្រាលំហូរ|mL/min|1|5|0|0|min|Solutes interact differently with a column. At fixed retention volume a faster flow reduces retention time.|សារធាតុផ្លាស់ទីខុសគ្នាក្នុងជួរឈរ។ លំហូរកាន់តែលឿន ពេលរក្សាទុកកាន់តែខ្លី។
GC|Gas chromatography|ក្រូម៉ាតូក្រាហ្វីឧស្ម័ន|Carrier gas → column → detector|t · min|Column length|ប្រវែងជួរឈរ|m|5|40|0.3|0|min|Volatile compounds travel with a carrier gas. Longer columns increase time at fixed linear speed.|ឧស្ម័នដឹកសារធាតុងាយហើរ។ ជួរឈរវែងត្រូវការពេលច្រើននៅល្បឿនដដែល។
GC–MS|Separation and identification|ការបំបែកនិងកំណត់អត្តសញ្ញាណ|GC column → ion source → MS|t · min|Sample amount|បរិមាណសំណាក|ng|1|50|91|0|counts|A gas chromatograph separates compounds in time. Mass spectra help identify each peak.|ក្រូម៉ាតូក្រាហ្វីបំបែកតាមពេល។ វិសាលគមម៉ាស់ជួយសម្គាល់កំពូលនីមួយៗ។
LC–MS|Liquid separation and mass|ការបំបែករាវនិងម៉ាស់|LC column → ion source → MS|t · min|Concentration|កំហាប់|ng/mL|1|100|55|0|counts|The detector follows a chosen ion over time. The selected peak grows with concentration in this model.|ឧបករណ៍តាមដានអ៊ីយ៉ុងតាមពេល។ កំពូលដែលជ្រើសរើសកើនតាមកំហាប់។
Ion chromatography|Separating ions|ការបំបែកអ៊ីយ៉ុង|Eluent → ion exchange → conductivity|t · min|Ion concentration|កំហាប់អ៊ីយ៉ុង|mg/L|1|25|0.42|0|μS/cm|Ions interact with charged sites in the column. The detector measures changes in conductivity.|អ៊ីយ៉ុងមានអន្តរកម្មជាមួយបន្ទុកក្នុងជួរឈរ។ ឧបករណ៍វាស់ការចម្លងអគ្គិសនី។
pH meter|Acidity|ភាពអាស៊ីត|Glass electrode → meter|pH|Solution pH|តម្លៃ pH|pH|0|14|-59.16|414.12|mV|At 25 °C this ideal electrode reads zero at pH 7. Each pH step changes potential by about 59 mV.|នៅ 25 °C អេឡិចត្រូតគំរូនេះវាស់សូន្យនៅ pH 7។ មួយកម្រិត pH ប្ដូរប្រហែល 59 mV។
Conductivity meter|Ionic conduction|ការចម្លងដោយអ៊ីយ៉ុង|Electrodes → current → readout|c · mM|Salt concentration|កំហាប់អំបិល|mM|0|10|125|0|μS/cm|Mobile ions carry charge through a solution. A dilute salt solution is modeled as approximately linear.|អ៊ីយ៉ុងចល័តដឹកបន្ទុកក្នុងសូលុយស្យុង។ គំរូនេះប្រើទំនាក់ទំនងលីនេអ៊ែរ។
Polarimeter|Optical rotation|ការបង្វិលពន្លឺប៉ូលារីសេ|Polarizer → sample → analyzer|c · g/L|Sugar concentration|កំហាប់ស្ករ|g/L|0|100|0.0665|0|°|A chiral solution rotates polarized light. This sucrose example uses a fixed 1 dm path.|សូលុយស្យុងស្ករបង្វិលពន្លឺប៉ូលារីសេ។ ផ្លូវពន្លឺមានប្រវែង 1 dm។
DSC|Differential scanning calorimetry|ការវាស់កម្ដៅប្រៀបធៀប|Sample + reference → heat sensor|T · °C|Sample mass|ម៉ាសសំណាក|mg|1|20|0.5|0|mW|A melting transition absorbs heat. At fixed scan rate the peak area scales with sample mass.|ការរលាយស្រូបកម្ដៅ។ ផ្ទៃក្រោមកំពូលកើនតាមម៉ាសសំណាកនៅអត្រាដដែល។
TGA|Thermogravimetry|ការវាស់ម៉ាសតាមកម្ដៅ|Furnace → balance → recorder|T · °C|Volatile fraction|ប្រភាគងាយហើរ|%|0|80|-1|100|%|A balance tracks mass during heating. Compare the final plateau with the starting mass.|ជញ្ជីងតាមដានម៉ាសពេលកម្ដៅ។ ប្រៀបធៀបម៉ាសចុងក្រោយនិងដំបូង។`.split('\n').map(r=>r.split('|'))
const $=s=>ui.querySelector(s),t=(a,b)=>km?b:a
let km=false,active=-1,host,ui,frame=0,langKey='',ri=0,ii=0,group=-1,query='',answered=false,hits=new Set(),v=null,ref=null
const setup=document.createElement('style')
setup.id='scc-chem-setup'
setup.textContent='main.scc-lab-open > :not(#scc-labs){display:none!important} main.scc-lab-open{display:block!important} #scc-labs,#scc-lab-links{display:block;min-width:0;width:100%;grid-column:1/-1;scroll-margin-top:95px}'
document.head.append(setup)
const styles=`
:host{color-scheme:dark;container-type:inline-size}
*{box-sizing:border-box;min-width:0}section{--mint:#64edcf;--gold:#ffd68c;--pale:#bcd2e0;--line:#34546b;background:radial-gradient(ellipse at 12% 0%,#124555 0,transparent 50%),#0a2031;color:#f1fbff;border:1px solid #427186;border-radius:22px;padding:clamp(12px,2.4cqw,28px);font:16px/1.56 system-ui,'Noto Sans Khmer',sans-serif;text-align:left;overflow-wrap:anywhere;margin:14px auto;max-width:1150px}
section:lang(km){line-height:1.94}
a,button,input,select{font:inherit;color:inherit}a{text-decoration:none}button,select,input:not([type=range]),nav a{background:#133448;border:1px solid #456479;border-radius:11px;font-weight:600;padding:9px 13px;font-size:14px;min-height:44px;max-width:100%}
button,select,a,input[type=range]{cursor:pointer}button:hover,nav a:hover,.card:hover{background:#1a4860;border-color:var(--mint)}button.on,nav a[aria-current],button.go{background:var(--mint);color:#052636;border-color:var(--mint)}
:focus-visible{outline:3px solid var(--gold);outline-offset:2px}h1,h2,h3,p{margin:0}h1{font-size:clamp(24px,3.6cqw,40px);line-height:1.4;letter-spacing:-.02em}h2{font-size:clamp(20px,2.8cqw,28px);line-height:1.42}h3{font-size:17px}p{margin-top:11px}
small,.small{color:var(--pale);font-size:13px}strong,.accent,summary,.back{color:var(--mint)}strong{font-size:clamp(17px,2cqw,24px)}.cap{font-weight:750;letter-spacing:.08em;font-size:12px;color:var(--mint);text-transform:uppercase}
nav,.row,.controls,.stats,.cardset{display:flex;gap:9px;flex-wrap:wrap;align-items:center}.space{justify-content:space-between}nav{margin:15px 0}nav a{flex:auto;text-align:center}.back{font-size:14px;font-weight:700}
.grid{display:grid;grid-template-columns:1.3fr 1fr;gap:18px;align-items:start}.pane,.stat,.card,details{border-radius:16px;border:1px solid var(--line);background:#0e2b40;padding:clamp(11px,1.8cqw,20px)}
.cardset{margin-top:12px;align-items:stretch}.card{background:linear-gradient(148deg,#173d51,#0a2031);flex:1 1 185px;display:block}.card b{display:block;color:#fff;font-size:17px}.card svg{width:100%;height:88px}.card i{color:var(--gold);float:right;font-style:normal}
.stats{margin:10px 0;align-items:stretch}.stat{flex:1 1 114px;padding:10px}.stat small,.stat strong{display:block}.stat strong{font-variant-numeric:tabular-nums}.stat:nth-child(2) strong{color:var(--gold)}
canvas,.chart{width:100%;display:block;background:#071d2f;border-radius:12px;border:1px solid #274b60;margin:10px 0}
label{display:block;margin-top:12px}input[type=range]{width:100%;margin:0;accent-color:var(--mint);height:36px;display:block}input[type=search],select{display:block;width:100%}input[type=search]::placeholder{color:#b8ccda}output{color:var(--gold);font-weight:700}summary{cursor:pointer}details{margin-top:14px;font-size:14px}details a{color:#9de8ff;text-decoration:underline}
.rule{border-top:1px solid var(--line);margin:15px 0}.path{color:#baf9f1;background:#072131;border-radius:10px;padding:12px;font-size:14px;line-height:1.8;margin-top:13px}.pick{width:100%;text-align:left;margin-top:8px}.molecule{font-size:clamp(18px,2.85cqw,32px);font-weight:700;text-align:center;line-height:1.6;background:#071d2f;border-radius:12px;padding:19px 9px;margin-top:12px;color:var(--gold)}.molecule span{display:block;color:var(--mint)}.notice{border-left:3px solid var(--mint);padding:8px 12px;margin:12px 0;background:#163a4d}.controls>*{flex:1 1 135px}.stack>*+*{margin-top:12px}button:disabled{opacity:.55;cursor:default}button.chosen{border-color:var(--gold);color:var(--gold)}.small b{color:#fff}
@container(max-width:720px){.grid{grid-template-columns:1fr;gap:12px}.controls>*{flex:1 1 118px}nav a{padding:9px 7px;font-size:13px}section{border-radius:16px}.stat{flex:1 1 105px}.card{display:grid;grid-template-columns:85px 1fr;gap:12px;align-items:center;flex-basis:100%}.card svg{height:68px}}
`
const titles=()=>directory.map(r=>r[km?2:1])
const family=()=>t(['Addition','Substitution & elimination','Oxidation & reduction','Carbonyl chemistry','Acyl transfer','Aromatic & radical chemistry','Building carbon skeletons'],['ការបូក','ការជំនួស និងការដក','អុកស៊ីតកម្ម និងរេដុកម្ម','ក្រុមកាបូនីល','ការផ្ទេរអាស៊ីល','អារ៉ូម៉ាទិច និងរ៉ាឌីកាល់','ការបង្កើតខ្សែកាបូន'])
const btn=(id,label,cls='')=>'<button data-do="'+id+'" class="'+cls+'">'+label+'</button>'
const tag=(a,b)=>'<div class="cap">'+t(a,b)+'</div>'
const opt=(i,label,key)=>'<option value="'+i+'" '+(i===key?'selected':'')+'>'+label+'</option>'
const stat=(k,u)=>'<div class="stat"><small>'+k+'</small><strong>'+u+'</strong></div>'
const range=(id,key,x,lo,hi,unit,step=1)=>'<label><span class="row space"><b>'+key+'</b><output id="'+id+'out">'+x+' '+unit+'</output></span><input aria-label="'+key+'" type="range" id="'+id+'" min="'+lo+'" max="'+hi+'" value="'+x+'" step="'+step+'"></label>'
const more=(desc,source,url)=>'<details><summary>'+t('Model notes and source','ការពន្យល់ និងប្រភព')+'</summary><p>'+desc+'</p><a href="'+url+'" target="_blank" rel="noopener noreferrer">'+source+' ↗</a></details>'
const num=x=>Number(x.toFixed(2)).toLocaleString('en-US')
const icon=(i)=>'<svg aria-hidden="true" viewBox="0 0 188 84"><g stroke="#36586b" opacity=".45">'+[1,2,3,4,5,6,7,8,9].map(n=>'<path d="M'+n*19+' 0v84"/>').join('')+'</g>'+[
 [[35,33],[60,64],[85,22],[115,47],[148,18],[153,68]].map(([x,y],j)=>'<path d="M'+(x-23)+' '+(y+11)+'l23 -11" stroke="#7ce0de" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="'+(6+j%3*2)+'" fill="'+(j%3?'#65efd1':'#ffcb77')+'"/>').join(''),
 '<path d="M37 24l28 16v30L37 84 9 70V40zM37 24V6M65 40l26-16M97 45h34l-9-9m9 9-9 9M143 54l18-23 18 23" fill="none" stroke="#63eacc" stroke-width="4" transform="translate(0 -3)"/><circle cx="161" cy="28" r="8" fill="#ffcb77"/>',
 '<path d="M8 70h172M9 7v64" fill="none" stroke="#80b3c4"/><path d="M10 68Q39 68 41 63T48 37Q52 68 61 68H79Q84 68 88 12Q91 68 99 68H123Q132 68 136 24Q138 68 147 68H179" fill="none" stroke="#61efca" stroke-width="3"/><circle cx="88" cy="12" r="5" fill="#ffcb77"/>'][i]+'</svg>'
function shelf(){
 return '<style>'+styles+'</style><section lang="'+(km?'km':'en')+'">'+tag('Interactive chemistry','គីមីវិទ្យាអន្តរកម្ម')+'<div class="cardset">'+routes.map((r,i)=>'<a class="card" href="'+r+'">'+icon(i)+'<div><b><i>↗</i>'+titles()[i]+'</b><small>'+t(['Explore gas particles in 3D','70 examples · Predict the product','20 models · Read the signal'],['ស្វែងយល់ពីឧស្ម័ន 3D','៧០ ឧទាហរណ៍ · ទាយផលិតផល','២០ គំរូ · អានសញ្ញា'])[i]+'</small></div></a>').join('')+'</div></section>'
}
let T=300,gas=1,vol=10,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,rot=0.46,tilt=-.22,dots=[],trail=[]
const masses=[4.003,28.014,39.948,44.01],gasNames=['He','N₂','Ar','CO₂']
function initDots(){
 dots=Array.from({length:82},(_,i)=>{let a=i*2.39996,z=1-2*(i+.5)/82,r=Math.sqrt(1-z*z),s=.48+(i*37%82)/79
 return {p:[0,1,2].map(()=>Math.random()*1.92-.96),v:[r*Math.cos(a)*s,r*Math.sin(a)*s,z*s]}})
 trail=[]
}
function motion(){
 return '<div class="grid"><div class="pane">'+tag('01   /   Ideal gas • 1 mol','០១   /   ឧស្ម័នឧត្តមគតិ • 1 mol')+'<canvas width="840" height="618" aria-label="'+t('Gas particles in a rotatable box','ភាគល្អិតឧស្ម័នក្នុងប្រអប់អាចបង្វិលបាន')+'" tabindex="0" style="touch-action:pan-y"></canvas><div class="row space">'+btn('pause',paused?t('Play','ចាប់ផ្ដើម'):t('Pause','ផ្អាក'))+btn('turn',t('Rotate view','បង្វិលមើល'))+btn('reset',t('Reset','កំណត់ឡើងវិញ'))+'</div><p class="small">'+t('Drag sideways or use ← →. Follow the gold particle as it bounces off the walls.','អូសទៅចំហៀង ឬប្រើ ← → ។ តាមដានភាគល្អិតពណ៌មាសពេលវាបុកជញ្ជាំង។')+'</p><div id="values" class="stats"></div></div><div class="pane"><h2>'+t('What makes a gas move faster?','តើអ្វីធ្វើឱ្យឧស្ម័នផ្លាស់ទីលឿនជាងមុន?')+'</h2><label>'+t('Gas','ឧស្ម័ន')+'<select id="gas">'+gasNames.map((g,i)=>opt(i,g+' · '+masses[i]+' g/mol',gas)).join('')+'</select></label>'+range('temp',t('Temperature','សីតុណ្ហភាព'),T,150,900,'K',10)+range('vol',t('Volume','មាឌ'),vol,5,30,'L')+'<div class="notice">'+t('Double the temperature from 300 to 600 K. The average translational energy doubles, but the RMS speed grows by only √2.','បង្កើនសីតុណ្ហភាពពី 300 ទៅ 600 K។ ថាមពលចលនាមធ្យមកើនទ្វេដង តែល្បឿន RMS កើនត្រឹម √2 ដង។')+'</div><p>'+t('Try helium at the same temperature. Lighter particles move faster even though their average translational energy is the same.','សាកល្បងហេល្យូមនៅសីតុណ្ហភាពដដែល។ ភាគល្អិតស្រាលជាងផ្លាស់ទីលឿនជាង ទោះបីថាមពលចលនាមធ្យមស្មើគ្នា។')+'</p></div></div>'+more(t('P = nRT/V · E = 3RT/2 per mole · vᵣₘₛ = √(3RT/M), M in kg/mol. The dots illustrate motion at slowed speeds and elastic wall collisions. Intermolecular forces and phase changes are omitted.','P = nRT/V · E = 3RT/2 ក្នុងមួយម៉ូល · vᵣₘₛ = √(3RT/M)។ M គិតជា kg/mol។ គំរូបង្ហាញចលនាយឺត មិនគិតកម្លាំងរវាងម៉ូលេគុលនិងការប្ដូរផាស។'),'OpenStax · Chemistry 2e, 9.5','https://openstax.org/books/chemistry-2e/pages/9-5-the-kinetic-molecular-theory')
}
function gasValues(){
 $('#values').innerHTML=stat(t('RMS speed','ល្បឿន RMS'),Math.round(Math.sqrt(24943.39*T/masses[gas]))+' m/s')+stat(t('Mean energy','ថាមពលមធ្យម'),num(1.5*8.31446*T/1000)+' kJ/mol')+stat(t('Pressure','សម្ពាធ'),num(8.31446*T/vol)+' kPa')
 $('#tempout').textContent=T+' K';$('#volout').textContent=vol+' L'
}
function animate(){
 const canvas=$('canvas'),c=canvas.getContext('2d')
 let last=0,drag
 if(!dots.length)initDots()
 gasValues()
 function paint(now){
  const speed=Math.sqrt(T/300*28/masses[gas]),size=Math.cbrt(vol/30),dt=Math.min(.04,(now-last)/1000)
  last=now
  if(!paused&&dt>0&&!document.hidden){
   dots.forEach(d=>d.p.forEach((x,i)=>{x+=d.v[i]*dt*.45*speed/size;if(Math.abs(x)>1){x=Math.sign(x)*2-x;d.v[i]*=-1}d.p[i]=x}))
   trail.push(dots[0].p.slice());if(trail.length>25)trail.shift()
  }
  const a=Math.cos(rot),b=Math.sin(rot),e=Math.cos(tilt),f=Math.sin(tilt)
  function proj([x,y,z]){const X=x*a+z*b,Z=z*a-x*b,Y=y*e-Z*f;return [420+181*size*X,309+181*size*Y,Z*e+y*f]}
  c.clearRect(0,0,840,618)
  const heat=(T-150)/750,halo=c.createRadialGradient(420,309,22,420,309,402)
  halo.addColorStop(0,'rgba(92,199,255,'+(.27*(1-heat))+')')
  halo.addColorStop(.56,'rgba(255,103,22,'+(.38*heat)+')')
  halo.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=halo;c.fillRect(0,0,840,618)
  c.fillStyle='#fff4d9';c.font='bold 20px system-ui';c.fillText(T+' K',22,35)
  const cube=Array.from({length:8},(_,i)=>proj([1,2,4].map(j=>i&j?1:-1)))
  c.strokeStyle='rgb('+Math.round(116+139*heat)+','+Math.round(211-57*heat)+','+Math.round(254-169*heat)+')';c.lineWidth=2
  cube.forEach(([x,y],i)=>{for(let j of [1,2,4])if(!(i&j)){c.beginPath();c.moveTo(x,y);c.lineTo(...cube[i|j].slice(0,2));c.stroke()}})
  c.strokeStyle='#ffcd77c9';c.lineWidth=3+5*heat;c.beginPath();trail.forEach(p=>c.lineTo(...proj(p).slice(0,2)));c.stroke()
  dots.map((d,i)=>[...proj(d.p),i]).sort((a,b)=>a[2]-b[2]).forEach(([x,y,z,i])=>{
   const radius=(i?8:14)*(1+.22*z),g=c.createRadialGradient(x-radius*.28,y-radius*.33,0,x,y,radius)
   g.addColorStop(0,'#fff');g.addColorStop(.4,i?'#60f6de':'#ffdb81');g.addColorStop(1,i?'#087d95':'#ec8227');c.globalAlpha=i?.74+z*.14:1;c.fillStyle=g;c.beginPath();c.arc(x,y,radius,0,Math.PI*2);c.fill()
  });c.globalAlpha=1
 }
 function update(now){if(!canvas.isConnected)return;paint(now);if(!paused)frame=requestAnimationFrame(update)}
 canvas.onpointerdown=e=>{drag=[e.clientX,rot];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag){rot=drag[1]+(e.clientX-drag[0])*.014;if(paused)paint(performance.now())}}
 canvas.onpointerup=canvas.onpointercancel=()=>drag=null
 canvas.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();rot+=e.key==='ArrowRight'?.22:-.22;paint(performance.now())}}
 $('#gas').onchange=e=>{gas=+e.target.value;gasValues()}
 $('#temp').oninput=e=>{T=+e.target.value;gasValues();if(paused)paint(performance.now())}
 $('#vol').oninput=e=>{vol=+e.target.value;gasValues();if(paused)paint(performance.now())}
 canvas.redraw=()=>{cancelAnimationFrame(frame);update(performance.now())};canvas.redraw()
}
function library(){
 return '<div class="controls"><label>'+t('Reaction family','ក្រុមប្រតិកម្ម')+'<select id="group">'+opt(-1,t('All 70 reactions','ប្រតិកម្មទាំង ៧០'),group)+family().map((g,i)=>opt(i,g,group)).join('')+'</select></label><label>'+t('Find a reaction','រកប្រតិកម្ម')+'<input id="search" type="search" placeholder="Aldol, OH, អាល់កុល…"></label></div><label><span class="row space"><b>'+t('Choose an example','ជ្រើសរើសឧទាហរណ៍')+'</b><small id="count"></small></span><select id="rx"></select></label><div id="example" style="margin-top:15px"></div>'+more(t('These are conceptual transformations. Only selected reactants and products are shown. They are not balanced equations or laboratory instructions. R = organic group, Et = ethyl, Ph = phenyl, Nu = nucleophile.','នេះជាគំរូប្ដូររចនាសម្ព័ន្ធដែលបង្ហាញតែសារធាតុចម្បង មិនមែនសមីការដែលថ្លឹងរួចទេ។ R = ក្រុមសរីរាង្គ Et = អេទីល Ph = ផេនីល Nu = នុយក្លេអូភីល។'),'OpenStax · Organic Chemistry','https://openstax.org/books/organic-chemistry/pages/preface')
}
const normalize=s=>s.toLowerCase().replace(/[₀-₉]/g,a=>a.charCodeAt(0)-8320).replace(/[–—-]/g,'')
function chooseRx(){
 const matches=reactions.map((r,i)=>i).filter(i=>(group<0||Math.floor(i/10)===group)&&normalize(reactions[i].join(' ')).includes(normalize(query.trim())))
 $('#count').textContent=matches.length+' / 70'
 $('#rx').disabled=!matches.length
 if(!matches.length){$('#rx').innerHTML='';$('#example').innerHTML='<p>'+t('No matches. Clear the search or select another family.','រកមិនឃើញ។ សូមលុបពាក្យស្វែងរក ឬជ្រើសក្រុមផ្សេង។')+'</p>'+btn('all',t('Show all','បង្ហាញទាំងអស់'));return}
 if(!matches.includes(ri))ri=matches[0]
 $('#rx').innerHTML=matches.map(i=>opt(i,(i+1)+'. '+reactions[i][0],ri)).join('')
 const [name,src,dst,en,kh]=reactions[ri],set=[dst]
 for(let j=1;set.length<3;j++){let d=reactions[(ri+j*19)%70][2];if(!set.includes(d)&&d!==src)set.push(d)}
 const answers=[0,1,2].map(i=>set[(i+ri)%3])
 $('#example').innerHTML='<div class="grid"><div class="pane">'+tag('Example ','ឧទាហរណ៍ ').replace('</div>',(ri+1)+' · '+family()[Math.floor(ri/10)]+'</div>')+'<h2>'+name+'</h2><div class="molecule">'+src+'<span>↓</span>'+(answered?dst:'?')+'</div><p class="small">'+t('Selected structures only · Main product highlighted','រចនាសម្ព័ន្ធសំខាន់ៗ · ផលិតផលចម្បង')+'</p><div class="rule"></div><div class="row space">'+btn('prev','← '+t('Previous','មុន'))+btn('next',t('Next','បន្ទាប់')+' →','go')+'</div></div><div class="pane"><small>'+t('Correct predictions this visit','ចម្លើយត្រឹមត្រូវលើកនេះ')+' · '+hits.size+' / 70</small><h3>'+t('Which product fits this change?','តើផលិតផលមួយណាត្រូវនឹងការប្ដូរនេះ?')+'</h3>'+answers.map((a,i)=>btn('ans'+i,a,'pick '+(answered&&a===dst?'on':''))).join('')+'<div role="status" id="answer">'+(answered?'<p class="notice">'+t(en,kh)+'</p>':'')+'</div>'+btn('reveal',answered?t('Try again','សាកឡើងវិញ'):t('Show explanation','បង្ហាញការពន្យល់'))+'</div></div>'
 for(let k of ['prev','next'])$('[data-do="'+k+'"]').disabled=matches.length<2
 answers.forEach((a,i)=>{$('[data-do="ans'+i+'"]').onclick=()=>{
 if(answered)return
 if(a===dst){hits.add(ri);answered=true;chooseRx();$('#answer').insertAdjacentHTML('afterbegin','<strong>'+t('Correct!','ត្រឹមត្រូវ!')+'</strong>')}
 else{$('[data-do="ans'+i+'"]').classList.add('chosen');$('#answer').innerHTML='<p>'+t('Try again. Look at the functional groups and the reaction name.','សូមសាកម្ដងទៀត។ មើលក្រុមនាទី និងឈ្មោះប្រតិកម្ម។')+'</p>'}
 }})
}
function wireRx(){
 $('#search').value=query
 $('#search').oninput=e=>{query=e.target.value;answered=false;chooseRx()}
 $('#rx').onchange=e=>{ri=+e.target.value;answered=false;chooseRx()}
 $('#group').onchange=e=>{group=+e.target.value;ri=group<0?0:group*10;answered=false;chooseRx()}
 chooseRx()
}
const metrics=()=>t(['Absorbance','Absorbance','Signal','Emission','Frequency','Mass / charge','Absorbance','Line intensity','Peak intensity','Peak angle','Retention time','Retention time','Ion signal','Ion signal','Conductivity','Potential','Conductivity','Rotation','Heat flow','Mass left'],['អាប់ស័របង់','អាប់ស័របង់','សញ្ញា','ការបញ្ចេញពន្លឺ','ប្រេកង់','ម៉ាស់ / បន្ទុក','អាប់ស័របង់','អាំងតង់ស៊ីតេ','កម្ពស់កំពូល','មុំកំពូល','ពេលរក្សាទុក','ពេលរក្សាទុក','សញ្ញាអ៊ីយ៉ុង','សញ្ញាអ៊ីយ៉ុង','ការចម្លងអគ្គិសនី','ប៉ូតង់ស្យែល','ការចម្លងអគ្គិសនី','មុំបង្វិល','លំហូរកម្ដៅ','ម៉ាសសល់'])
function instrument(){
 const d=instruments[ii],low=+d[8],high=+d[9],step=[9,10].includes(ii)?.1:1
 if(v===null)v=Math.round((low+high)/2)
 return '<div class="controls"><label>'+t('Choose an instrument','ជ្រើសឧបករណ៍')+'<select id="inst">'+instruments.map((r,i)=>opt(i,(i+1)+'. '+r[0]+' · '+r[km?2:1],ii)).join('')+'</select></label></div><div class="grid" style="margin-top:16px"><div class="pane">'+tag('Simulated data','ទិន្នន័យគំរូ')+'<h2>'+d[0]+'</h2><div id="plot"></div><div id="metrics" class="stats"></div><p class="small">'+t('Teal · current reading. Gold · saved comparison.','បៃតង · តម្លៃបច្ចុប្បន្ន។ មាស · តម្លៃសម្រាប់ប្រៀបធៀប។')+'</p></div><div class="pane"><h3>'+d[km?2:1]+'</h3><div class="path">'+d[3]+'</div>'+range('parameter',d[km?6:5],v,low,high,d[7],step)+'<div class="row">'+btn('pin',t('Save comparison','រក្សាតម្លៃប្រៀបធៀប'),'go')+btn('clear',t('Reset','កំណត់ឡើងវិញ'))+'</div><p>'+d[km?14:13]+'</p><p class="small">'+t('Save the first reading, then change the input. Does the peak move, change height, or stay still?','រក្សាតម្លៃដំបូង រួចប្ដូរធាតុចូល។ តើកំពូលផ្លាស់ទី ប្ដូរកម្ពស់ ឬនៅដដែល?')+'</p><div class="rule"></div><div class="row space">'+btn('backinst','← '+t('Previous','មុន'))+btn('nextinst',t('Next','បន្ទាប់')+' →')+'</div></div></div>'+more(t('Illustrative signals with fixed scales for comparison. Noise and matrix effects are omitted. The response factors are example values, not calibration data.','សញ្ញាគំរូប្រើខ្នាតថេរសម្រាប់ប្រៀបធៀប។ មេគុណគឺជាឧទាហរណ៍ មិនមែនទិន្នន័យក្រិតខ្នាតពិតទេ។'),'Chemistry LibreTexts · Instrumental Analysis','https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Instrumental_Analysis_%28LibreTexts%29')
}
function signal(){
 const d=instruments[ii],lo=+d[8],hi=+d[9]
 const val=x=>ii===5?240/x:ii===9?360/Math.PI*Math.asin(.77/x):ii===10?8/x:x*(+d[10])+(+d[11])
 const fixed=[4,5,9,10,11].includes(ii),linear=ii>=15&&ii<=17
 const bounds=[[350,750],[4000,400],[0,2000],[380,740],[10,0],[0,300],[275,300],[200,600],[0,20],[0,110],[0,10],[0,15],[0,10],[0,10],[0,10],[0,14],[0,10],[0,100],[20,200],[20,800]][ii]
 const points=[[[.48,1,.1],[.14,.28,.04]],[[.21,.7,.065],[.64,1,.018],[.79,.48,.025],[.84,.34,.012]],[[.17,.3],[.32,.7],[.54,1],[.8,.45]],[[.6,1,.09]],[[.27,.7],[.57,.35],[.58,.5],[.59,.35],[.82,.7],[.83,1],[.84,.7]],[],[[.42,1,.007]],[[.1,.35],[.32,1],[.62,.74],[.835,.3]],[[.28,.72],[.34,1],[.62,.38]],[],[],[],[[.14,.55],[.45,1],[.78,.4]],[[.32,.3],[.67,1]],[[.24,.4],[.51,.8],[.75,1]],[],[],[],[[.55,1,.046]],[]][ii]
 const pos=x=>(val(x)-bounds[0])/(bounds[1]-bounds[0])
 const y=(x,q)=>{if(linear)return ii===15?1-q:q
 if(ii===19)return 1-x/100/(1+Math.exp(-33*(q-.51)))
 const peaks=fixed&&ii!==4?[[pos(x),1,ii===5?.004:.013]]:points
 return peaks.reduce((sum,[at,h,width=.008])=>sum+h*Math.exp(-.5*((q-at)/width)**2),0)*(fixed?1:x/hi)}
 const sx=q=>42+366*q,sy=q=>185-151*q
 const mark=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+c+'" stroke="#0b2c3d"/>'
 const trace=(x,c)=>'<path d="'+Array.from({length:501},(_,i)=>(i?'L':'M')+sx(i/500).toFixed(1)+','+sy(y(x,i/500)).toFixed(1)).join('')+'" fill="none" stroke="'+c+'" stroke-width="2.6"/>'+(linear?mark(sx(x/hi),sy(y(x,x/hi)),c):'')
 $('#plot').innerHTML='<svg class="chart" role="img" aria-label="'+d[0]+' · '+d[4]+'" viewBox="0 0 440 236"><g stroke="#26485e">'+[0,.25,.5,.75,1].map(q=>'<path d="M42 '+sy(q)+'H408M'+sx(q)+' 34V185"/>').join('')+'</g><g font-size="13" fill="#bbd5e5"><text x="42" y="20">'+(linear?d[12]:ii===19?'%':t('Relative signal','សញ្ញាធៀប'))+'</text><text x="42" y="208">'+bounds[0]+'</text><text x="408" text-anchor="end" y="208">'+bounds[1]+'</text><text x="225" y="222" text-anchor="middle">'+d[4]+'</text><text x="35" y="39" text-anchor="end">'+(linear?num(Math.max(val(hi),val(lo))):ii===19?100:1)+'</text><text x="35" y="189" text-anchor="end">'+(ii===15?'−414':'0')+'</text></g>'+(ref===null?'':trace(ref,'#ffd485'))+trace(v,'#62ebd1')+'</svg>'
 $('#parameterout').textContent=v+' '+d[7]
 $('#metrics').innerHTML=stat(metrics()[ii],num(val(v))+' '+d[12])+(ref===null?'':stat(t('Saved','បានរក្សា')+' · '+ref+' '+d[7],num(val(ref))+' '+d[12]))
}
function render(){
 cancelAnimationFrame(frame)
 ui.innerHTML='<style>'+styles+'</style><section lang="'+(km?'km':'en')+'"><div class="row space"><a class="back" href="#chemistry">← '+t('Chemistry','គីមីវិទ្យា')+'</a>'+btn('lang',km?'English':'ខ្មែរ')+'</div><h1>'+titles()[active]+'</h1><nav>'+routes.map((r,i)=>'<a href="'+r+'" '+(active===i?'aria-current="page"':'')+'>'+(i+1)+' · '+titles()[i]+'</a>').join('')+'</nav>'+[motion,library,instrument][active]()+'</section>'
 if(active===0)animate()
 if(active===1)wireRx()
 if(active===2){
 $('#inst').onchange=e=>{ii=+e.target.value;v=ref=null;render()}
 $('#parameter').oninput=e=>{v=+e.target.value;signal()}
 signal()
 }
}
function handle(e){
 const a=e.target.closest('button')?.dataset.do
 if(!a||a.startsWith('ans'))return
 if(a==='lang'){km=!km;render();return}
 if(a==='pause'||a==='turn'){
 if(a==='pause')paused=!paused;else rot+=Math.PI/6
 $('[data-do="pause"]').textContent=paused?t('Play','ចាប់ផ្ដើម'):t('Pause','ផ្អាក');$('canvas').redraw();return}
 if(a==='reset'){T=300;vol=10;gas=1;rot=.46;initDots();render();return}
 if(a==='reveal'){answered=!answered;chooseRx();return}
 if(a==='all'){group=-1;query='';answered=false;render();return}
 if(a==='next'||a==='prev'){const s=$('#rx');s.selectedIndex=(s.selectedIndex+(a==='prev'?-1:1)+s.length)%s.length;ri=+s.value;answered=false;chooseRx();return}
 if(a==='pin'){ref=v;signal();return}
 if(a==='clear'){ref=v=null;render();return}
 if(a==='backinst'||a==='nextinst'){ii=(ii+(a==='backinst'?19:1))%20;v=ref=null;render()}
}
let shelfHost,queued=false
function refresh(){
 const main=root.querySelector('main'),id=location.hash,l=routes.indexOf(id)
 const key=/[ក-៿]/.test((document.querySelector('.sixBar a')||document.querySelector('aside nav a'))?.textContent||'')?'km':'en'
 const changed=langKey!==key
 if(changed){langKey=key;km=key==='km'}
 if(!main)return
 if(l!==-1){
  shelfHost?.remove()
  const attach=!host?.isConnected||host.parentElement!==main
  if(attach){host?.remove();host=document.createElement('div');host.id='scc-labs';ui=host.attachShadow({mode:'open'});ui.addEventListener('click',handle);main.prepend(host)}
  if(attach||active!==l||changed){
   const previous=active;active=l;render();main.classList.add('scc-lab-open')
   if(previous!==l)requestAnimationFrame(()=>host?.scrollIntoView({block:'start'}))
  }else if(!main.classList.contains('scc-lab-open'))main.classList.add('scc-lab-open')
  return
 }
 if(active!==-1){active=-1;cancelAnimationFrame(frame);host?.remove();main.classList.remove('scc-lab-open');km=key==='km'}
 if(!['#chemistry','#learn/physical','#learn/physical/general-chemistry','#learn/physical/organic-chemistry','#learn/physical/analytical-chemistry','#learn/physical/physical-chemistry'].includes(id)){shelfHost?.remove();return}
 const target=main.querySelector('h1')
 if(target&&(!shelfHost?.isConnected||changed||shelfHost.dataset.key!==id+key)){
 shelfHost?.remove();shelfHost=document.createElement('div');shelfHost.id='scc-lab-links';shelfHost.dataset.key=id+key
 shelfHost.attachShadow({mode:'open'}).innerHTML=shelf()
 const point=main.querySelector('.cxFind')||main.querySelector('.cxNav')||target
 point.after(shelfHost)
 }
}
function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh()})}
new MutationObserver(schedule).observe(root,{childList:true,subtree:true})
addEventListener('hashchange',schedule);addEventListener('pageshow',schedule);refresh()
})()
