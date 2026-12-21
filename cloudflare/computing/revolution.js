// Add a case study without shifting the existing lesson and lab indices.
const syncRevolution=(()=>{
 const frStyle=make("style","frStyle");frStyle.textContent=/*REV_CSS*/;document.head.append(frStyle)
 const id=frRow[0],world='#learn/history/world-history',photo='/scc-study/computing-day/bastille.webp'
 const artwork='https://commons.wikimedia.org/wiki/File:Prise_de_la_Bastille.jpg'
 const events=[
 ['5 May 1789','៥ ឧសភា ១៧៨៩','The king calls the Estates-General','ព្រះមហាក្សត្រកោះប្រជុំតំណាងវណ្ណៈទាំងបី',
 'Louis XVI needed money. He called representatives of the clergy, the nobility and everyone else (the Third Estate) to Versailles for the first time since 1614. Before they could agree on taxes, they argued over whose votes would count.',
 'ព្រះបាទល្វីទី១៦ ត្រូវការប្រាក់។ ទ្រង់កោះហៅតំណាងបព្វជិត អភិជន និងប្រជាជនដទៃទៀត (វណ្ណៈទីបី) ទៅប្រជុំនៅវែរសៃ ជាលើកដំបូងចាប់តាំងពីឆ្នាំ១៦១៤។ មុននឹងព្រមព្រៀងលើរឿងពន្ធ ពួកគេបានខ្វែងគំនិតគ្នាអំពីរបៀបរាប់សន្លឹកឆ្នោត។'],
 ['17–20 June 1789','១៧–២០ មិថុនា ១៧៨៩','Who speaks for France?','តើនរណាអាចតំណាងឱ្យបារាំង?',
 'On 17 June, deputies of the Third Estate declared themselves the National Assembly. Three days later, locked out of their usual hall, they gathered in an indoor tennis court and swore to stay together until France had a constitution. They claimed authority to write the rules of government.',
 'ថ្ងៃទី១៧ មិថុនា តំណាងវណ្ណៈទីបីបានប្រកាសបង្កើតរដ្ឋសភា។ បីថ្ងៃក្រោយមក ពេលសាលប្រជុំត្រូវបានចាក់សោ ពួកគេបានជួបគ្នានៅទីលានវាយកូនបាល់ក្នុងអគារ ហើយស្បថថានឹងមិនបែកគ្នារហូតដល់បារាំងមានរដ្ឋធម្មនុញ្ញ។ ពួកគេទាមទារសិទ្ធិកំណត់របៀបគ្រប់គ្រងប្រទេស។'],
 ['14 July 1789','១៤ កក្កដា ១៧៨៩','The Bastille falls','ការដួលរលំនៃបន្ទាយបាស្ទីយ',
 'Royal troops near Paris alarmed residents. A crowd seeking gunpowder stormed the Bastille, a fortress and prison. Its capture showed the king that Parisians could intervene by force. In the countryside, fears of attack also drove peasants to destroy records of dues owed to lords.',
 'វត្តមានទ័ពរាជវាំងជិតទីក្រុងប៉ារីសធ្វើឱ្យប្រជាជនព្រួយបារម្ភ។ ហ្វូងមនុស្សដែលកំពុងស្វែងរករំសេវបានវាយយកបន្ទាយបាស្ទីយ ដែលជាគុកផងដែរ។ ព្រឹត្តិការណ៍នេះបង្ហាញថាអ្នកក្រុងអាចប្រើកម្លាំងធ្វើអន្តរាគមន៍បាន។ នៅជនបទ ការភ័យខ្លាចការវាយប្រហារក៏បានជំរុញឱ្យកសិករបំផ្លាញបញ្ជីកាតព្វកិច្ចដែលពួកគេជំពាក់ម្ចាស់ដី។'],
 ['4–26 August 1789','៤–២៦ សីហា ១៧៨៩','Privilege and rights','ឯកសិទ្ធិ និងសិទ្ធិ',
 'On 4 August, deputies began dismantling feudal privileges. Some dues took years to disappear. On 26 August, the Declaration of the Rights of Man and of the Citizen proclaimed equality in rights and located sovereignty in the nation. Who would actually get a vote?',
 'នៅថ្ងៃទី៤ សភាបានចាប់ផ្ដើមលុបបំបាត់ឯកសិទ្ធិសក្ដិភូមិ។ កាតព្វកិច្ចបង់ប្រាក់ខ្លះនៅបន្តជាច្រើនឆ្នាំ។ ថ្ងៃទី២៦ សេចក្ដីប្រកាសសិទ្ធិមនុស្ស និងពលរដ្ឋបានប្រកាសពីសមភាពខាងសិទ្ធិ និងថាអធិបតេយ្យភាពមានប្រភពពីជាតិ។ ប៉ុន្តែតើនរណាជាអ្នកមានសិទ្ធិបោះឆ្នោតពិតប្រាកដ?'],
 ['5–6 October 1789','៥–៦ តុលា ១៧៨៩','Women march to Versailles','ស្ត្រីដង្ហែក្បួនទៅវែរសៃ',
 'Parisian women, many of them market workers, marched to Versailles demanding bread. The royal family moved to Paris under pressure. The march brought the court closer to the people who were protesting, giving them more influence over the king.',
 'ស្ត្រីនៅប៉ារីស ដែលភាគច្រើនធ្វើការនៅផ្សារ បានដើរទៅវែរសៃទាមទារនំប៉័ង។ ក្រោមសម្ពាធ ព្រះរាជវង្សបានផ្លាស់ទៅប៉ារីស។ រាជសំណាក់នៅកាន់តែជិតអ្នកតវ៉ា ហើយពួកគេក៏មានឥទ្ធិពលលើព្រះមហាក្សត្រកាន់តែខ្លាំង។'],
 ['June–September 1791','មិថុនា–កញ្ញា ១៧៩១','A king with limits','អំណាចព្រះមហាក្សត្រត្រូវបានកំណត់',
 'The royal family tried to flee but was stopped at Varennes in June. Trust in the king fell. The September constitution still kept him as head of a limited monarchy. Women and many poorer men lacked the vote. Olympe de Gouges published a declaration demanding equal rights for women.',
 'ព្រះរាជវង្សបានព្យាយាមភៀសខ្លួន ប៉ុន្តែត្រូវបានឃាត់នៅវ៉ារ៉ែនក្នុងខែមិថុនា។ ជំនឿលើព្រះមហាក្សត្រធ្លាក់ចុះ។ រដ្ឋធម្មនុញ្ញខែកញ្ញានៅតែរក្សារាជាធិបតេយ្យដែលមានអំណាចកំណត់។ ស្ត្រី និងបុរសក្រីក្រជាច្រើនមិនមានសិទ្ធិបោះឆ្នោត។ អូឡាំព៍ ដឺ ហ្គូជ (Olympe de Gouges) បានបោះពុម្ពសេចក្ដីប្រកាសទាមទារសិទ្ធិស្មើគ្នាសម្រាប់ស្ត្រី។'],
 ['April–September 1792','មេសា–កញ្ញា ១៧៩២','War and a republic','សង្គ្រាម និងសាធារណរដ្ឋ',
 'France went to war with Austria in April. As invasion threatened, many suspected that the king wanted France to lose. Insurgents stormed the Tuileries Palace on 10 August. The National Convention abolished the monarchy on 21 September. France became a republic.',
 'បារាំងបានធ្វើសង្គ្រាមជាមួយអូទ្រីសក្នុងខែមេសា។ ខណៈមានការគំរាមកំហែងពីការឈ្លានពាន មនុស្សជាច្រើនសង្ស័យថាព្រះមហាក្សត្រចង់ឱ្យបារាំងចាញ់។ អ្នកបះបោរបានវាយចូលរាជវាំងទុយឡឺរីនៅថ្ងៃទី១០ សីហា។ ថ្ងៃទី២១ កញ្ញា សន្និបាតជាតិបានលុបរបបរាជាធិបតេយ្យ។ បារាំងបានក្លាយជាសាធារណរដ្ឋ។'],
 ['21 January 1793','២១ មករា ១៧៩៣','Execution of Louis XVI','ការប្រហារជីវិតព្រះបាទល្វីទី១៦',
 'The Convention tried the former king for treason and voted to execute him. His death deepened divisions in France and alarmed other European monarchies. The republic faced war abroad and armed rebellion at home.',
 'សន្និបាតជាតិបានកាត់ទោសអតីតព្រះមហាក្សត្រពីបទក្បត់ជាតិ ហើយបោះឆ្នោតឱ្យប្រហារជីវិតទ្រង់។ ការសោយទិវង្គតនេះធ្វើឱ្យការបែកបាក់កាន់តែធ្ងន់ និងធ្វើឱ្យរាជាធិបតេយ្យផ្សេងទៀតនៅអឺរ៉ុបព្រួយបារម្ភ។ សាធារណរដ្ឋប្រឈមនឹងសង្គ្រាមខាងក្រៅ និងការបះបោរប្រដាប់អាវុធនៅក្នុងប្រទេស។'],
 ['1793–1794','១៧៩៣–១៧៩៤','The Reign of Terror','សម័យភេរវកម្ម',
 'The Committee of Public Safety gained broad powers during the crisis. Revolutionary courts condemned thousands to death, often with little chance to defend themselves. Even revolutionaries became targets. Deputies turned against Maximilien Robespierre, a leading committee member. His execution on 28 July 1794 marked a turning point.',
 'គណៈកម្មាធិការសុវត្ថិភាពសាធារណៈទទួលបានអំណាចទូលំទូលាយក្នុងវិបត្តិ។ តុលាការបដិវត្តន៍បានកាត់ទោសមនុស្សរាប់ពាន់នាក់ឱ្យស្លាប់ ដោយជាញឹកញាប់ពួកគេស្ទើរតែគ្មានឱកាសការពារខ្លួន។ សូម្បីអ្នកបដិវត្តន៍ក៏ក្លាយជាគោលដៅ។ សមាជិកសភាបានប្រឆាំងនឹង ម៉ាកស៊ីមីលៀន រ៉ូបេស្ពៀរ ដែលជាមេដឹកនាំម្នាក់នៃគណៈកម្មាធិការ។ ការប្រហារជីវិតលោកនៅថ្ងៃទី២៨ កក្កដា ១៧៩៤ ជាចំណុចរបត់មួយ។'],
 ['1795','១៧៩៥','Five directors share power','នាយកប្រាំនាក់ចែករំលែកអំណាច',
 'A new constitution split lawmaking between two councils and entrusted executive power to five directors. The Directory aimed to prevent another concentration of power. Inflation, disputed elections and continuing wars made its leaders increasingly dependent on the army.',
 'រដ្ឋធម្មនុញ្ញថ្មីបានបែងចែកការតាក់តែងច្បាប់រវាងក្រុមប្រឹក្សាពីរ និងប្រគល់អំណាចប្រតិបត្តិឱ្យនាយកប្រាំនាក់ ដើម្បីទប់ស្កាត់ការប្រមូលផ្ដុំអំណាច។ អតិផរណា ការបោះឆ្នោតដែលមានវិវាទ និងសង្គ្រាមបន្ត ធ្វើឱ្យរដ្ឋាភិបាលនេះកាន់តែពឹងផ្អែកលើកងទ័ព។'],
 ['9–10 November 1799','៩–១០ វិច្ឆិកា ១៧៩៩','Napoleon seizes power','ណាប៉ូឡេអុងដណ្ដើមអំណាច',
 'General Napoleon Bonaparte and his allies overthrew the Directory in the coup of 18 Brumaire. A new government, the Consulate, put Napoleon in the strongest position as First Consul. Historians often end the Revolution here. He became emperor five years later, in 1804.',
 'ឧត្តមសេនីយ៍ណាប៉ូឡេអុង បូណាផាត និងសម្ព័ន្ធមិត្តបានធ្វើរដ្ឋប្រហារទម្លាក់រដ្ឋាភិបាលនាយកទាំងប្រាំ។ របបកុងស៊ុលថ្មីបានផ្តល់អំណាចខ្លាំងបំផុតដល់ណាប៉ូឡេអុងជាកុងស៊ុលទីមួយ។ អ្នកប្រវត្តិសាស្ត្រច្រើនយកព្រឹត្តិការណ៍នេះជាចំណុចបញ្ចប់បដិវត្តន៍។ លោកបានក្លាយជាអធិរាជប្រាំឆ្នាំក្រោយមក នៅឆ្នាំ១៨០៤។']
 ]
 const levels=[
 ['Lower secondary','មធ្យមសិក្សាបឋមភូមិ','Why did the price of bread matter?','ហេតុអ្វីតម្លៃនំប៉័ងសំខាន់?',
 'Imagine a household earning ten coins a day. If bread rises from four to seven coins, how much remains for rent and fuel? Find an event where people acted on this pressure.',
 'ស្រមៃថាគ្រួសារមួយរកបាន១០កាក់ក្នុងមួយថ្ងៃ។ បើនំប៉័ងឡើងពី៤ទៅ៧កាក់ តើនៅសល់ប៉ុន្មានសម្រាប់ថ្លៃផ្ទះ និងឥន្ធនៈ? រកព្រឹត្តិការណ៍ដែលប្រជាជនធ្វើសកម្មភាពដោយសារសម្ពាធនេះ។',
 'Six coins shrink to three. The October march connects a household problem to a political demand. These figures are illustrative.',
 'ប្រាក់នៅសល់ធ្លាក់ពី៦កាក់មក៣កាក់។ ក្បួនដង្ហែខែតុលាបង្ហាញពីរបៀបដែលបញ្ហាគ្រួសារក្លាយជាការទាមទារនយោបាយ។ លេខនេះគ្រាន់តែជាឧទាហរណ៍។'],
 ['Upper secondary','មធ្យមសិក្សាទុតិយភូមិ','Why did the monarchy fall in 1792?','ហេតុអ្វីបានជារាជាធិបតេយ្យដួលរលំនៅឆ្នាំ១៧៩២?',
 'Explain why the events of July 1789 did not immediately end the monarchy. Use two pieces of evidence from 1791 and 1792.',
 'ពន្យល់ថាហេតុអ្វីព្រឹត្តិការណ៍ខែកក្កដា ឆ្នាំ១៧៨៩ មិនបានបញ្ចប់រាជាធិបតេយ្យភ្លាមៗ។ ប្រើភស្តុតាងពីរពីឆ្នាំ១៧៩១ និង១៧៩២។',
 'The constitution still gave Louis a role in 1791. His flight damaged trust, and the threat of invasion in 1792 made suspicion of his loyalties politically decisive.',
 'រដ្ឋធម្មនុញ្ញឆ្នាំ១៧៩១ នៅតែផ្តល់តួនាទីឱ្យព្រះមហាក្សត្រ។ ការរត់ភៀសខ្លួនបានបាត់បង់ទំនុកចិត្ត ហើយការគំរាមឈ្លានពានឆ្នាំ១៧៩២ ធ្វើឱ្យការសង្ស័យអំពីភក្ដីភាពរបស់ទ្រង់មានឥទ្ធិពលខ្លាំង។'],
 ['Undergraduate','បរិញ្ញាបត្រ','Did a declaration change who held power?','តើសេចក្ដីប្រកាសបានផ្លាស់ប្ដូរអ្នកកាន់អំណាចឬទេ?',
 'Compare Article 6 in the two declarations below. Distinguish a claim about who ought to make the law from evidence about who could vote. What additional record would you seek?',
 'ប្រៀបធៀបមាត្រា៦ នៃសេចក្ដីប្រកាសទាំងពីរខាងក្រោម។ ញែកការអះអាងអំពីអ្នកដែលគួរតាក់តែងច្បាប់ពីភស្តុតាងអំពីអ្នកដែលអាចបោះឆ្នោត។ តើអ្នកត្រូវការឯកសារអ្វីទៀត?',
 'De Gouges explicitly includes women in lawmaking. A demand tells us what she contested. Check the 1791 voting qualifications and a local electoral register for evidence about participation.',
 'ដឺ ហ្គូជ រាប់បញ្ចូលស្ត្រីក្នុងការតាក់តែងច្បាប់យ៉ាងច្បាស់។ ការទាមទារបង្ហាញពីអ្វីដែលគាត់ជំទាស់។ ពិនិត្យលក្ខខណ្ឌបោះឆ្នោតឆ្នាំ១៧៩១ និងបញ្ជីអ្នកបោះឆ្នោតមូលដ្ឋានដើម្បីសិក្សាការចូលរួម។'],
 ['Research','ស្រាវជ្រាវ','Where would you end the Revolution?','តើអ្នកនឹងកំណត់ចំណុចបញ្ចប់បដិវត្តន៍នៅពេលណា?',
 'Defend 1794 or 1799 as a boundary. Define a measurable change, choose independent sources and state what finding would weaken your argument.',
 'ការពារជម្រើសឆ្នាំ១៧៩៤ ឬ១៧៩៩ ជាព្រំដែនសម័យកាល។ កំណត់ការផ្លាស់ប្ដូរដែលអាចវាស់បាន ជ្រើសប្រភពឯករាជ្យ និងបង្ហាញអ្វីដែលអាចធ្វើឱ្យអំណះអំណាងអ្នកចុះខ្សោយ។',
 'A study of political repression could compare court records across July 1794 with local letters. A study of executive power could compare constitutions and military orders across 1799. Continuity outside Paris could challenge either date.',
 'ការសិក្សាការបង្ក្រាបអាចប្រៀបធៀបកំណត់ត្រាតុលាការមុននិងក្រោយខែកក្កដា ឆ្នាំ១៧៩៤ ជាមួយសំបុត្រក្នុងតំបន់។ ចំពោះអំណាចប្រតិបត្តិ អាចប្រៀបធៀបរដ្ឋធម្មនុញ្ញ និងបញ្ជាយោធាមុននិងក្រោយឆ្នាំ១៧៩៩។ ភាពបន្តនៅក្រៅប៉ារីសអាចនាំឱ្យយើងពិចារណាកាលបរិច្ឆេទទាំងពីរឡើងវិញ។']
 ]
 const quiz=[
 ['Which decade is usually studied?','តើគេសិក្សាបដិវត្តន៍នេះជាទូទៅក្នុងទសវត្សរ៍ណា?','1789–1799','១៧៨៩–១៧៩៩','1799–1809','១៧៩៩–១៨០៩',10],
 ['Why summon the Estates-General?','ហេតុអ្វីកោះប្រជុំវណ្ណៈទាំងបី?','A financial crisis','វិបត្តិហិរញ្ញវត្ថុ','To elect an emperor','ដើម្បីជ្រើសរើសអធិរាជ',0],
 ['What did the Tennis Court Oath demand?','តើសម្បថនៅទីលានវាយកូនបាល់មានគោលដៅអ្វី?','A constitution','រដ្ឋធម្មនុញ្ញ','War with Austria','សង្គ្រាមជាមួយអូទ្រីស',1],
 ['What did the crowd seek at the Bastille?','តើហ្វូងមនុស្សស្វែងរកអ្វីនៅបាស្ទីយ?','Gunpowder','រំសេវ','Ballot papers','សន្លឹកឆ្នោត',2],
 ['Which idea appeared in the August declaration?','តើគំនិតអ្វីមានក្នុងសេចក្ដីប្រកាសខែសីហា?','Equal rights','សិទ្ធិស្មើគ្នា','Inherited privilege','ឯកសិទ្ធិតាមពូជពង្ស',3],
 ['Which event moved the royal family to Paris?','ព្រឹត្តិការណ៍អ្វីនាំឱ្យរាជវង្សផ្លាស់ទៅប៉ារីស?','The October march','ក្បួនដង្ហែខែតុលា','The Tennis Court Oath','សម្បថនៅទីលានវាយកូនបាល់',4],
 ['Who demanded equal rights for women in 1791?','នរណាទាមទារសិទ្ធិស្មើគ្នាសម្រាប់ស្ត្រីក្នុងឆ្នាំ១៧៩១?','Olympe de Gouges','អូឡាំព៍ ដឺ ហ្គូជ','Louis XVI','ព្រះបាទល្វីទី១៦',5],
 ['Which came first?','តើអ្វីកើតឡើងមុន?','End of the monarchy','ការបញ្ចប់រាជាធិបតេយ្យ','Execution of Louis XVI','ការប្រហារជីវិតព្រះបាទល្វីទី១៦',6],
 ['Which episode exposed the risks of emergency powers?','តើព្រឹត្តិការណ៍ណាបង្ហាញពីគ្រោះថ្នាក់នៃអំណាចគ្រាអាសន្ន?','The Terror','សម័យភេរវកម្ម','The October march','ក្បួនដង្ហែខែតុលា',8],
 ['Which government fell in the 1799 coup?','តើរដ្ឋាភិបាលណាត្រូវផ្តួលក្នុងរដ្ឋប្រហារឆ្នាំ១៧៩៩?','The Directory','រដ្ឋាភិបាលនាយកទាំងប្រាំ','The monarchy','រាជាធិបតេយ្យ',10]
 ]
 const pick=(r,i=0)=>r[i+Number(km)]
 const sources=[
 ['https://en.chateauversailles.fr/discover/history/key-dates/summoning-estates-general-1789','Versailles · The three estates','វែរសៃ · វណ្ណៈទាំងបី'],
 ['https://www.elysee.fr/en/french-presidency/the-declaration-of-the-rights-of-man-and-of-the-citizen','1789 · Declaration of the Rights of Man and of the Citizen','១៧៨៩ · សេចក្ដីប្រកាសសិទ្ធិមនុស្ស និងពលរដ្ឋ'],
 ['https://revolution.chnm.org/d/293/','1791 · Olympe de Gouges, Declaration of the Rights of Woman','១៧៩១ · អូឡាំព៍ ដឺ ហ្គូជ សេចក្ដីប្រកាសសិទ្ធិស្ត្រី'],
 ['https://www2.assemblee-nationale.fr/decouvrir-l-assemblee/juniors/histoire/1789-1799-la-revolution-francaise','French National Assembly · 1789–1799 (French)','រដ្ឋសភាបារាំង · ១៧៨៩–១៧៩៩ (ភាសាបារាំង)']
 ]
 const ref=i=>'<a target="_blank" rel="noopener noreferrer" href="'+sources[i][0]+'">'+pick(sources[i],1)+' ↗</a>'
 function mount(el){
  const h=(n,title)=>'<h2><span>'+n+'</span>'+title+'</h2>'
  const fact=(title,text)=>'<div><h3>'+title+'</h3><p>'+text+'</p></div>'
  el.innerHTML=`
  <header><div><a href="${world}">← ${name(byId.get(world))}</a>
   <strong>${t('France · 1789–1799','បារាំង · ១៧៨៩–១៧៩៩')}</strong>
   <h1>${name(frRow)}</h1>
   <p>${t('How did a dispute over taxes bring down a monarchy? In about ten years, France went from rule by a king to a republic, then to a government dominated by a general.','តើជម្លោះអំពីពន្ធបាននាំឱ្យរបបរាជាធិបតេយ្យដួលរលំយ៉ាងដូចម្តេច? ក្នុងរយៈពេលប្រហែល១០ឆ្នាំ បារាំងបានផ្លាស់ពីការគ្រប់គ្រងដោយព្រះមហាក្សត្រ ទៅជាសាធារណរដ្ឋ ហើយបន្ទាប់មកទៅជារដ្ឋាភិបាលដែលដឹកនាំដោយឧត្តមសេនីយ៍ម្នាក់។')}</p>
   <div class="frRow"><button data-jump="frTime">${t('Explore the timeline','មើលលំដាប់ព្រឹត្តិការណ៍')} ↓</button><button data-jump="frQuiz">${t('Quiz · 10','សំណួរ · ១០')}</button>${savedBtn(id)}</div>
  </div>
  <figure><a href="${artwork}" target="_blank" rel="noopener noreferrer"><img src="${photo}" width="760" height="578" alt="${t('Crowds and smoke beneath the stone towers of the Bastille','ហ្វូងមនុស្ស និងផ្សែងនៅក្រោមប៉មថ្មនៃបន្ទាយបាស្ទីយ')}"><figcaption>Jean-Pierre Houël · ${t('Storming of the Bastille','ការវាយយកបន្ទាយបាស្ទីយ')} ↗</figcaption></a></figure></header>
  <section>${h('01',t('How it started','មូលហេតុនៃបដិវត្តន៍'))}<div class="frCauses">
  ${fact(t('A treasury in debt','រដ្ឋជំពាក់បំណុល'),t('Wars, including support for American independence, left the crown with heavy debts. Paying interest consumed much of its income. Powerful groups resisted changes to taxes.','សង្គ្រាម រួមទាំងការគាំទ្រឯករាជ្យអាមេរិក ធ្វើឱ្យរាជសម្បត្តិជំពាក់បំណុលយ៉ាងច្រើន។ ចំណូលមួយភាគធំត្រូវប្រើសម្រាប់បង់ការប្រាក់។ ក្រុមមានអំណាចប្រឆាំងនឹងការកែប្រែពន្ធ។'))}
  ${fact(t('Bread out of reach','នំប៉័ងឡើងថ្លៃ'),t('A poor harvest in 1788 pushed up grain prices. Workers spent more of their wages on bread. A tax debate at Versailles became urgent for families struggling to eat.','ទិន្នផលមិនល្អក្នុងឆ្នាំ១៧៨៨ ធ្វើឱ្យធញ្ញជាតិឡើងថ្លៃ។ កម្មករត្រូវចំណាយប្រាក់ឈ្នួលកាន់តែច្រើនលើនំប៉័ង។ ការពិភាក្សារឿងពន្ធនៅវែរសៃមានសារៈសំខាន់ខ្លាំងសម្រាប់គ្រួសារដែលខ្វះអាហារ។'))}
  ${fact(t('Unequal influence','ឥទ្ធិពលមិនស្មើគ្នា'),t('Clergy and nobles enjoyed special privileges, including some tax exemptions. Enlightenment ideas about consent and equal rights gave people a way to question why birth should determine political power.','បព្វជិត និងអភិជនមានឯកសិទ្ធិ រួមទាំងការលើកលែងពន្ធខ្លះ។ គំនិតនៃយុគត្រាស់ដឹងអំពីការយល់ព្រម និងសិទ្ធិស្មើគ្នាបានជំរុញឱ្យមនុស្សសួរថា ហេតុអ្វីកំណើតគួរកំណត់អំណាចនយោបាយ។'))}
  </div></section>
  <section id="frVote">${h('02',t('Can the same votes give opposite results?','តើសន្លឹកឆ្នោតដដែលអាចផ្ដល់លទ្ធផលផ្ទុយគ្នាឬទេ?'))}
  <p>${t('The Third Estate represented most people. Its deputies wanted votes counted individually. Try this fictional vote on ending tax privileges. The twelve dots show an example, not the actual delegates.','វណ្ណៈទីបីតំណាងឱ្យប្រជាជនភាគច្រើន។ តំណាងរបស់ពួកគេចង់រាប់សំឡេងម្នាក់មួយ។ សាកល្បងបោះឆ្នោតអំពីការលុបឯកសិទ្ធិពន្ធ។ ចំណុចទាំង១២ ជាឧទាហរណ៍សន្មតប៉ុណ្ណោះ។')}</p>
  <div class="frGroups">${[[1,3,'Clergy','បព្វជិត'],[0,3,'Nobility','អភិជន'],[6,6,'Third Estate','វណ្ណៈទីបី']].map(r=>'<div><b>'+pick(r,2)+'</b><span aria-hidden="true">'+Array.from({length:r[1]},(_,i)=>i<r[0]?'<i>✓</i>':'<i class="frNo">×</i>').join('')+'</span>'+r[0]+' '+t('yes','គាំទ្រ')+' · '+(r[1]-r[0])+' '+t('no','ប្រឆាំង')+'</div>').join('')}</div>
  <div class="frRow"><button data-rule="0">${t('One vote per estate','មួយសំឡេងក្នុងមួយវណ្ណៈ')}</button><button data-rule="1">${t('One per deputy','មួយសំឡេងក្នុងមួយតំណាង')}</button></div><output></output></section>
  <section id="frTime">${h('03',t('Eleven turning points','ចំណុចរបត់ទាំង១១'))}
  <div class="frLine">${events.map((r,i)=>'<details '+(!i?'open':'')+'><summary><time>'+pick(r)+'</time><b>'+pick(r,2)+'</b></summary><p>'+pick(r,4)+'</p></details>').join('')}</div>
  <button id="frAll">${t('Show every event','បង្ហាញគ្រប់ព្រឹត្តិការណ៍')}</button></section>
  <section>${h('04',t('Lessons from history','មេរៀនពីប្រវត្តិសាស្ត្រ'))}
  ${fact(t('Look for several causes','ស្វែងរកមូលហេតុច្រើន'),t('Debt explains why the king called a meeting. Bread prices help explain why crowds mobilized. Voting rules explain why representatives broke away. Which part of the story would each explanation miss on its own?','បំណុលពន្យល់ថាហេតុអ្វីព្រះមហាក្សត្រកោះប្រជុំ។ តម្លៃនំប៉័ងជួយពន្យល់ពីការប្រមូលផ្តុំរបស់ប្រជាជន។ របៀបបោះឆ្នោតពន្យល់ពីការបំបែកខ្លួនរបស់តំណាង។ បើយកតែមូលហេតុមួយ តើយើងនឹងមើលរំលងអ្វី?'))}
  ${fact(t('Test promises against experience','ប្រៀបធៀបការសន្យាជាមួយជីវិតពិត'),t('Women helped force the court to Paris, yet they could not vote in national elections. Compare the first and sixth articles below. Whose participation does de Gouges make explicit?','ស្ត្រីបានជួយជំរុញឱ្យរាជសំណាក់ផ្លាស់ទៅប៉ារីស តែពួកគេមិនអាចបោះឆ្នោតជាតិបាន។ ប្រៀបធៀបមាត្រា១ និង៦ នៃឯកសារទាំងពីរ។ តើដឺ ហ្គូជ បញ្ជាក់ពីការចូលរួមរបស់នរណា?'))}
  <div class="frSources"><div>${ref(1)}<p>${t('Rights belong equally to people. Citizens should have a voice in making the law.','មនុស្សមានសិទ្ធិស្មើគ្នា។ ពលរដ្ឋគួរមានសំឡេងក្នុងការតាក់តែងច្បាប់។')}</p></div><div>${ref(2)}<p>${t('Women are born free and equal to men. Women as well as men must help shape the law.','ស្ត្រីកើតមកមានសេរីភាព និងសិទ្ធិស្មើនឹងបុរស។ ទាំងស្ត្រី និងបុរសត្រូវចូលរួមតាក់តែងច្បាប់។')}</p></div></div>
  <small>${t('Summaries of Articles 1 and 6. Open the English translations to compare the wording.','សេចក្ដីសង្ខេបមាត្រា១ និង៦។ បើកឯកសារបកប្រែជាភាសាអង់គ្លេសដើម្បីប្រៀបធៀបពាក្យពេចន៍។')}</small>
  ${fact(t('Ask who checks power','សួរថានរណាអាចត្រួតពិនិត្យអំណាច'),t('The Terror showed how people could lose protection against arbitrary punishment during a crisis. What might change if a defendant could see the evidence, call witnesses and appeal to an independent court?','សម័យភេរវកម្មបង្ហាញថា ក្នុងគ្រាវិបត្តិមនុស្សអាចបាត់បង់ការការពារពីការដាក់ទោសតាមអំពើចិត្ត។ តើអ្វីអាចប្រែប្រួល បើជនជាប់ចោទអាចមើលភស្តុតាង កោះហៅសាក្សី និងប្ដឹងឧទ្ធរណ៍ទៅតុលាការឯករាជ្យ?'))}
  <div class="frTask"><label>${t('Think like a historian','គិតដូចអ្នកប្រវត្តិសាស្ត្រ')} <select id="frLevel">${levels.map(l=>'<option>'+pick(l)+'</option>').join('')}</select></label><div id="frPrompt" aria-live="polite"></div></div>
  </section>
  <section id="frQuiz">${h('05',t('Check your understanding','ពិនិត្យការយល់ដឹង'))}<div id="frRound" aria-live="polite"></div></section>
  <footer>${ref(0)}${ref(3)}<div class="sc">${actions(id,10)}</div></footer>`
  const q=s=>$(s,el),buttons=s=>all(s,el)
  buttons('[data-jump]').forEach(b=>b.onclick=()=>{const page=q('#'+b.dataset.jump);page.tabIndex=-1;page.focus({preventScroll:true});page.scrollIntoView({block:'start'})})
  const rules=buttons('[data-rule]')
  rules.forEach((b,i)=>b.onclick=()=>{
   rules.forEach((n,j)=>n.setAttribute('aria-pressed',String(i===j)))
   q('output').textContent=i?t('Passes · 7 to 5. All six Third Estate deputies and one cleric form a majority.','អនុម័ត · ៧ ទល់ ៥។ តំណាងវណ្ណៈទីបី៦នាក់ និងបព្វជិត១នាក់បង្កើតសំឡេងភាគច្រើន។'):t('Fails · 1 to 2. Each estate follows its own majority. The clergy and nobility both vote no. Now count each deputy.','មិនអនុម័ត · ១ ទល់ ២។ វណ្ណៈនីមួយៗយកតាមមតិភាគច្រើនរបស់ខ្លួន។ បព្វជិត និងអភិជនប្រឆាំង។ សាករាប់តាមចំនួនតំណាងម្តង។')
  })
  rules[0].onclick()
  const allEvents=buttons('.frLine details'),expand=q('#frAll')
  function update(){const caption=allEvents.every(n=>n.open)?t('Collapse timeline','បង្រួមបន្ទាត់ពេលវេលា'):t('Show every event','បង្ហាញគ្រប់ព្រឹត្តិការណ៍');if(expand.textContent!==caption)expand.textContent=caption}
  allEvents.forEach(n=>n.ontoggle=update)
  expand.onclick=()=>{const show=allEvents.some(n=>!n.open);allEvents.forEach(n=>n.open=show);update()}
  const select=q('#frLevel')
  select.selectedIndex=Math.max(0,Math.min(3,Number(get('nav.level',1))||0))
  function think(){const r=levels[select.selectedIndex];q('#frPrompt').innerHTML=fact(pick(r,2),pick(r,4))+'<details><summary>'+t('Compare your reasoning','ប្រៀបធៀបហេតុផលរបស់អ្នក')+'</summary><p>'+pick(r,6)+'</p></details>'}
  select.onchange=()=>{save('nav.level',select.selectedIndex);think()};think()
  const pad=q('#frRound')
  let n=0,points=0
  const scoreKey='nav.fr.best'
  function round(focus){
   if(n===quiz.length){
    const best=Math.max(points,Number(get(scoreKey,0))||0);save(scoreKey,best)
    pad.innerHTML='<h3>'+t('Score','ពិន្ទុ')+' · '+points+'/10</h3><p>'+t('Best score','ពិន្ទុខ្ពស់បំផុត')+' · '+best+'/10</p><button>'+t('Try again','សាកម្ដងទៀត')+'</button>'
    q('#frRound button').onclick=()=>{points=0;n=0;round(true)}
   }else{
    const r=quiz[n],opts=Math.random()<.5?[2,4]:[4,2]
    pad.innerHTML='<b>'+(n+1)+' / 10</b><h3>'+pick(r)+'</h3><div class="frRow">'+opts.map(k=>'<button>'+pick(r,k)+'</button>').join('')+'</div><div class="frWhy"></div>'
    buttons('#frRound button').forEach((b,i)=>b.onclick=()=>{
     const ok=opts[i]===2
     if(ok)points++
     buttons('#frRound button').forEach((v,j)=>{v.disabled=true;v.setAttribute('aria-pressed',String(opts[j]===2))})
     q('.frWhy').innerHTML='<p><b>'+(ok?t('Correct','ត្រឹមត្រូវ'):t('Answer','ចម្លើយ'))+' · '+pick(r,2)+'</b></p><p>'+pick(events[r[6]],4)+'</p><button>'+ (n===9?t('Show score','មើលពិន្ទុ'):t('Next','បន្ទាប់'))+' →</button>'
     const next=q('.frWhy button');next.focus({preventScroll:true});next.onclick=()=>{n++;round(true)}
    })
   }
   if(focus)q('#frRound button').focus()
  }
  round(false)
 }
 return function(route,main){
  const lang=km?'km':'en',catalog=route==='#learn/history',parent=route===world||route==='#learn/history/european-history'
  const anchor=catalog?$('.courses .cxTopics'):parent&&!$('.cxPlay')&&$('.courses .cxLevels')
  const old=$('#frCard'),query=normalized($('.courses .cxFind input')?.value||'')
  const show=anchor&&(!catalog||query.split(' ').every(w=>normalized(frRow.join(' ')).includes(w)))
  if(old&&(!show||old.lang!==lang||old.dataset.page!==route))old.remove()
  if(show&&!$('#frCard')){
   const card=make('a',catalog?'':'frFeature');card.href=id;card.id='frCard';card.lang=lang;card.dataset.page=route
   card.innerHTML='<div class="mxArt"><img src="'+photo+'" alt="" loading="lazy"></div><div class="mxLabel"><b>'+name(frRow)+'</b><span>1789–1799</span><p>'+t('How did a tax dispute bring down a monarchy?','តើជម្លោះពន្ធបាននាំឱ្យរាជាធិបតេយ្យដួលរលំយ៉ាងដូចម្តេច?')+'</p><small>'+t('Explore the timeline','មើលលំដាប់ព្រឹត្តិការណ៍')+' →</small></div>'
   if(catalog){const start=$('a[href="'+world+'"]',anchor);if(start)start.after(card);else anchor.prepend(card)}else anchor.after(card)
  }
  if(catalog&&anchor){
   const label=$('.cxFind b'),count=all('a',anchor).length
   if(label&&label.textContent!==count+t(' topics',' ប្រធានបទ'))label.textContent=count+t(' topics',' ប្រធានបទ')
  }
  const prev=$('#frPage')
  main.classList.toggle('frOpen',route===id)
  if(route!==id){prev?.remove();return}
  if(prev?.lang===lang)return
  prev?.remove()
  const panel=make('article','frStudy');panel.id='frPage';panel.lang=lang
  $('#scBar').after(panel);mount(panel)
  if(!prev)scrollTo(0,0)
 }
})()
