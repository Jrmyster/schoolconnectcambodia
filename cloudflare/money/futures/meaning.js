let scale=0,think=0,peer=7,hours=[8,2,2,2,1,2,2,1,2,2],power=1
const modes=table(`
I · Planet|I · ភព|Power on the scale of a planet. Compare ground and orbital solar panels. Sending electricity down and storing it costs energy.|ថាមពលកម្រិតភព។ ប្រៀបធៀបសូឡាលើដីនិងក្នុងគន្លង។ ការបញ្ជូននិងផ្ទុកចំណាយថាមពល។
II · Star|II · ផ្កាយ|A hypothetical Dyson swarm uses many freely orbiting collectors. Autonomous space factories would still need materials, cooling and safe orbits.|គំរូ Dyson សន្មតប្រើឧបករណ៍ប្រមូលច្រើនក្នុងគន្លងសេរី។ រោងចក្រអវកាសនៅត្រូវការវត្ថុធាតុ ភាពត្រជាក់ និងគន្លងសុវត្ថិភាព។
III · Galaxy|III · កាឡាក់ស៊ី|A civilization using many stars still faces light travel time. Even a radio reply from 100 light-years away takes at least 200 years after we send a question.|អរិយធម៌ប្រើផ្កាយច្រើននៅតែប្រឈមពេលពន្លឺធ្វើដំណើរ។ សារឆ្លើយពីចម្ងាយ 100 ឆ្នាំពន្លឺត្រូវការយ៉ាងតិច 200 ឆ្នាំពីពេលសួរ។
`)
const uses=names('Sleep|គេង|Meals & care|អាហារ និងថែទាំ|Science|វិទ្យាសាស្ត្រ|Art & music|សិល្បៈ|Sport|កីឡា|Family|គ្រួសារ|Learning|រៀន|Service|ជួយសហគមន៍|Work|ធ្វើការ|Free time|ពេលទំនេរ')
function spaceLab(){
 if(sub===0){
  scene={object:'stars',kind:scale}
  view(t('The Kardashev scale','មាត្រដ្ឋាន Kardashev'),pick(t('Energy scale','កម្រិតថាមពល'),modes.map(m=>m[0]),scale,n=>scale=n)+p(modes[scale][1])+
  (L?step(t('Starting power · GW','ថាមពលផ្ដើម · GW'),power,1,1000,10,n=>power=n):'')+
  note(t('Illustrative benchmark','គោលប្រៀបធៀបសន្មត')+' · 10<sup>'+[16,26,36][scale]+'</sup> W · '+(Math.pow(10,[7,17,27][scale])/power).toExponential(2)+' × '+power+' GW'),
  p(t('A watt measures energy per second. These approximate modern benchmarks describe scale. They do not measure kindness, wisdom or well-being. The orbits and sizes are illustrative.','វ៉ាត់វាស់ថាមពលក្នុងមួយវិនាទី។ គោលប្រៀបធៀបទំនើបទាំងនេះវាស់កម្រិត មិនវាស់ភាពល្អ ប្រាជ្ញា ឬសុខុមាលភាពទេ។ គន្លងនិងទំហំជាគំរូ។'))+
  p(t('An orbital habitat must recycle water and shed waste heat. Who should decide whether to change an entire planet? For interstellar travel, compare a ship at 1% of light speed with a signal moving at light speed.','ទីលំនៅគន្លងត្រូវកែច្នៃទឹកនិងបញ្ចេញកម្ដៅ។ នរណាគួរសម្រេចថាត្រូវកែភពទាំងមូល? ប្រៀបធៀបយានល្បឿន 1% នៃពន្លឺនឹងសញ្ញាល្បឿនពន្លឺ។'))+
  p(t('The Fermi paradox asks why we see no clear evidence of other technological civilizations. A Great Filter is one proposed barrier. Life might be rare, signals hard to detect, or civilizations short-lived. What observation could distinguish these ideas?','បញ្ហា Fermi សួរហេតុអ្វីយើងគ្មានភស្តុតាងច្បាស់ពីអរិយធម៌បច្ចេកវិទ្យាផ្សេង។ តម្រងធំជាសម្មតិកម្មរបាំងមួយ។ ជីវិតអាចកម្រ សញ្ញាពិបាករក ឬអរិយធម៌មានអាយុខ្លី។ តើអ្វីអាចបែងចែកគំនិតនេះ?')))
 }else if(sub===1){
  let used=hours.reduce((a,b)=>a+b,0)
  scene={world:hours[2]>hours[8]?1:0,amount:hours[8]/24}
  view(t('One day without bills','មួយថ្ងៃគ្មានវិក្កយបត្រ'),p(t('Essentials are guaranteed. Remove an hour to spend it elsewhere. Would you still choose paid work?','សន្មតថាមានរបស់ចាំបាច់គ្រប់គ្រាន់។ ដកមួយម៉ោងដើម្បីប្រើកន្លែងផ្សេង។ តើនៅតែជ្រើសការងារមានប្រាក់ឈ្នួលទេ?'))+note((24-used)+' / 24 '+t('hours left','ម៉ោងនៅសល់'))+uses.map((u,i)=>step(u,hours[i],0,24-used+hours[i],1,n=>hours[i]=n)).join(''),
  bars(uses,hours.map(n=>n/24*100))+p(t('These bars show the share of your day. Imagine the same schedule every week. Could leisure turn into boredom? How could friendship, mental health, creativity or identity change when success is measured by something other than pay?','របារជាចំណែកនៃថ្ងៃ។ ស្រមៃកាលវិភាគដដែលរាល់សប្ដាហ៍។ ពេលទំនេរអាចធ្វើឱ្យធុញទេ? មិត្តភាព សុខភាពផ្លូវចិត្ត ច្នៃប្រឌិត និងអត្តសញ្ញាណប្រែដូចម្ដេចពេលជោគជ័យមិនវាស់តាមប្រាក់ឈ្នួល?')))
 }else{
  scene={object:'stars',kind:think%3}
  view(t('Two ways to see a problem','ទស្សនៈពីរលើបញ្ហា'),pick(t('Thinker A','អ្នកគិត ក'),thinkers,think,n=>think=n)+note(ideas[think][0])+p(ideas[think][1])+pick(t('Thinker B','អ្នកគិត ខ'),thinkers,peer,n=>peer=n)+note(ideas[peer][0])+p(ideas[peer][1]),
  t('These are original discussion questions inspired by each person’s work. Choose two different thinkers. For a village sharing one irrigation pump, propose a rule from each perspective. What evidence would make you change your mind?','នេះជាសំណួរពិភាក្សាថ្មីបំផុសពីស្នាដៃអ្នកគិត។ ជ្រើសពីរនាក់។ សម្រាប់ភូមិមានម៉ាស៊ីនបូមទឹកមួយ ស្នើច្បាប់តាមទស្សនៈនីមួយៗ។ តើភស្តុតាងអ្វីធ្វើឱ្យអ្នកប្ដូរគំនិត?'))
 }
}
const events=table(`
A garment factory cuts labour costs by 90%.|រោងចក្រកាត់ដេរបន្ថយថ្លៃពលកម្ម 90%។|Share profits with workers|ចែកចំណេញដល់កម្មករ|Fund new machines|ទិញម៉ាស៊ីនថ្មី|Shorter working week|កាត់បន្ថយថ្ងៃធ្វើការ
AI can assist teachers and accountants.|AI អាចជួយគ្រូ និងគណនេយ្យករ។|Train every school|បណ្ដុះបណ្ដាលគ្រប់សាលា|Pilot in two towns|សាកនៅពីរក្រុង|Audit bias first|ពិនិត្យភាពលម្អៀងមុន
Drought reduces the rice harvest.|រាំងស្ងួតបន្ថយផលស្រូវ។|Release reserves|បញ្ចេញស្តុក|Repair canals|ជួសជុលប្រឡាយ|Arrange regional supply|ស្នើផ្គត់ផ្គង់តំបន់
A cheaper battery becomes available.|ថ្មតម្លៃថោកជាងមុនមកដល់។|Power rural clinics|ផ្គត់ផ្គង់គ្លីនិកជនបទ|Expand factories|ពង្រីករោងចក្រ|Develop recycling|អភិវឌ្ឍការកែច្នៃ
An international recession hits exports.|សេដ្ឋកិច្ចពិភពលោកថយចុះប៉ះពាល់ការនាំចេញ។|Fund basic services|ផ្គត់ផ្គង់សេវាមូលដ្ឋាន|Support cooperatives|ជួយសហករណ៍|Keep reserves|រក្សាស្តុក
Neighbours propose a shared river agreement.|ប្រទេសជិតខាងស្នើចែកទឹកទន្លេ។|Share data and water|ចែកទិន្នន័យនិងទឹក|Fund local storage|ផ្ទុកទឹកក្នុងស្រុក|Protect wetlands|ការពារតំបន់ដីសើម
Conflict interrupts trade.|ជម្លោះរារាំងពាណិជ្ជកម្ម។|Negotiate civilian access|ចរចាដឹកទំនិញស៊ីវិល|Local repair network|បណ្ដាញជួសជុល|Support displaced families|ជួយគ្រួសារផ្លាស់ទី
A treatment may extend healthy life.|ការព្យាបាលអាចពន្យារអាយុមានសុខភាពល្អ។|Expand access|ពង្រីកសិទ្ធិទទួល|Independent trials|សាកល្បងឯករាជ្យ|Invest in prevention|វិនិយោគលើការបង្ការ
An automated system wrongly denies housing.|ប្រព័ន្ធស្វ័យប្រវត្តិច្រឡំបដិសេធផ្ទះ។|Human appeals|ប្ដឹងតវ៉ាដោយមនុស្ស|Suspend and review|ផ្អាកនិងពិនិត្យ|Retrain caseworkers|បណ្ដុះបណ្ដាលមន្ត្រី
An asteroid needs closer observation.|អាចម៍ផ្កាយមួយត្រូវការការតាមដាន។|Share observations|ចែកការសង្កេត|Upgrade telescopes|កែលម្អតេឡេស្កុប|Community preparedness|ត្រៀមសហគមន៍
`)
const indicators=names('Well-being|សុខុមាលភាព|Learning|ការសិក្សា|Health|សុខភាព|Housing|លំនៅឋាន|Food|អាហារ|Equality|សមភាព|Science|វិទ្យាសាស្ត្រ|Nature|ធម្មជាតិ|Freedom|សេរីភាព|Peace|សន្តិភាព|Resilience|ភាពធន់')
const yearsGame=[2026,2032,2040,2048,2055,2063,2070,2078,2086,2094,2100]
// Indices: event pressure, then [cost, gain, gain, opportunity cost] for each decision.
const impacts=[
 [5,[2,5,0,6],[1,6,10,5],[1,0,8,3]],
 [1,[3,1,5,10],[1,6,1,5],[1,8,10,6]],
 [4,[1,4,0,10],[3,4,10,7],[2,9,4,5]],
 [7,[3,2,5,6],[1,3,6,7],[2,7,10,3]],
 [3,[3,3,2,10],[2,5,4,6],[0,10,6,0]],
 [9,[2,9,6,4],[1,4,10,9],[2,7,9,3]],
 [9,[2,9,4,10],[1,10,1,3],[3,3,0,4]],
 [2,[3,2,5,10],[1,6,10,2],[2,2,1,3]],
 [8,[2,8,3,6],[1,5,8,3],[2,1,3,10]],
 [10,[1,9,6,8],[3,6,10,5],[2,10,0,6]]]
let fresh=()=>({moves:[],previous:[],target:0}),games=Array.from({length:4},(_,i)=>{
 let d=load('game'+i,null)
 const ok=m=>Array.isArray(m)&&m.length<=10&&m.every(x=>[0,1,2].includes(x))
 return d&&ok(d.moves)&&ok(d.previous)&&[0,1,2].includes(d.target)?d:fresh()
})
let uncertainty=0,confirmRestart=false
function playState(moves,stress=0){
 let score=indicators.map((_,i)=>[59,57,53,52,61,49,50,63,62,59,52][i]),budget=24-3*L,rows=[]
 for(let [j,m] of moves.entries()){
 const [cost,a,b,c]=impacts[j][m+1],risk=impacts[j][0]
 const hit=Math.max(1,5+L+stress-(score[10]>=65?3:0))
 budget-=cost
 if(budget<0)score[10]-=5
 score[risk]-=hit;score[a]+=10;score[b]+=7;score[c]-=4
 if(score[7]<45)score[4]-=3
 if(score[1]>65)score[6]+=2
 if(score[9]<45)score[0]-=3
 score=score.map(n=>clip(n,0,100))
 rows.push([yearsGame[j+1],events[j][m+1],budget,...score])
 }
 return {score,budget,rows}
}
function gameLab(){
 let G=games[L],turn=G.moves.length,result=playState(G.moves),V=result.score,B=result.budget,done=turn===10
 const goals=names('Community|សហគមន៍|Discovery|របកគំហើញ|Sustainability|ចីរភាព')
 const averages=[[0,2,3,4,5],[1,6,8],[7,9,10]]
 const score=(values)=>Math.round(averages[G.target].reduce((sum,k)=>sum+values[k],0)/averages[G.target].length)
 const target=60+L*2
 scene={amount:turn/10,world:V[9]<42?4:V[5]<42?2:V[6]>V[7]?1:0}
 function persist(){save('game'+L,G)}
 const log=result.rows.map((r,i)=>p(yearsGame[i]+' · '+r[1]+' · '+t('Budget ','ថវិកា ')+r[2])).join('')
 const yes=()=>{if(done)G.previous=G.moves.slice();G.moves=[];confirmRestart=false;persist();sub=0}
 const actions=row(btn(t('Undo','ថយមួយវេន'),()=>{G.moves.pop();persist();confirmRestart=false},null,!turn),btn(t('Restart','ចាប់ថ្មី'),()=>confirmRestart=!confirmRestart,null,!turn),confirmRestart?btn(t('Confirm restart','យល់ព្រមចាប់ថ្មី'),yes):'')
 const status=note(t('Budget ','ថវិកា ')+B+' · '+t('Year ','ឆ្នាំ ')+yearsGame[turn]+' · '+turn+'/10')
 const intro=turn?note(goals[G.target]+' · '+score(V)+' / '+target):pick(t('Your goal','គោលដៅ'),goals,G.target,n=>{G.target=n;persist()})
 const goal=p(t('Average these scores to reach ','មធ្យមពិន្ទុទាំងនេះឱ្យដល់ ')+target+' · '+averages[G.target].map(i=>indicators[i]).join(' / ')+t('. Keep all scores at least 30 and avoid debt.','។ រក្សាគ្រប់ពិន្ទុយ៉ាងតិច 30 និងចៀសបំណុល។'))
 let choices=done?note((score(V)>=target&&Math.min(...V)>=30&&B>=0?t('Goal reached','សម្រេចគោលដៅ'):t('Goal missed. Replay with different priorities.','ខកគោលដៅ។ លេងម្ដងទៀតដោយប្ដូរអាទិភាព។'))+' · '+score(V)+'/100')+row(btn(t('Compare a new run','ប្រៀបធៀបការលេងថ្មី'),yes)):
 p(events[turn][0])+p(t('Pressure on ','សម្ពាធលើ ')+indicators[impacts[turn][0]])+
 events[turn].slice(1).map((name,i)=>{
 const [cost,a,b,c]=impacts[turn][i+1]
 return btn(name+' · '+cost+' ◆<small>+'+indicators[a]+' · +'+indicators[b]+' · −'+indicators[c]+'</small>',()=>{G.moves.push(i);confirmRestart=false;persist()})
 }).join('')
 const comparison=G.previous.length===10?playState(G.previous).score:null
 view('Civilization 2100 · '+yearsGame[turn],status+(sub?(log||p(t('Choose your first policy.','ជ្រើសគោលនយោបាយដំបូង។'))):intro+goal+choices)+actions+
 p(stored?t('Saved on this device for this level.','រក្សាទុកក្នុងឧបករណ៍នេះតាមកម្រិត។'):t('Storage unavailable. Progress lasts for this visit.','មិនអាចរក្សាទុក។ ដំណើរការសម្រាប់ការចូលនេះ។')),
 bars(indicators,V,comparison)+
 (comparison?p(t('Gold bars show the previous 2100 result.','របារមាសបង្ហាញលទ្ធផលឆ្នាំ 2100 មុន។')):'')+
 (turn?note(t('Latest choice · ','ជម្រើសចុងក្រោយ · ')+result.rows.at(-1)[1]+'<br>'+V.map((n,i)=>{const diff=n-playState(G.moves.slice(0,-1)).score[i];return diff?indicators[i]+' '+(diff>0?'+':'')+diff:''}).filter(Boolean).join(' · ')):'')+
 (L===3?step(t('Recalculate shock ± points','គណនាការប៉ះទង្គិចឡើងវិញ ±'),uncertainty,-3,3,1,v=>uncertainty=v)+p(t('Alternative goal score ','ពិន្ទុគោលដៅជំនួស ')+score(playState(G.moves,uncertainty).score)):'')+
 p(t('Fictional choices. Each turn adds 10 and 7 to the two gains, subtracts 4 from the trade-off and costs the ◆ shown. Each event costs 5 + level (0–3) points in its pressure area. Resilience of 65 reduces this by 3. Debt costs 5 resilience per turn. Low nature or peace hurts food or well-being. Strong education helps science.','ជម្រើសសន្មត។ វេននីមួយបន្ថែម 10 និង 7 ដល់ចំណេញពីរ ដក 4 លើចំណុចបាត់ និងចំណាយ ◆។ ព្រឹត្តិការណ៍ដក 5 + កម្រិត (0–3)។ ភាពធន់ 65 បន្ថយ 3។ បំណុលដកភាពធន់ 5 រាល់វេន។ ធម្មជាតិឬសន្តិភាពទាបប៉ះពាល់អាហារ ឬសុខុមាលភាព។ ការអប់រំខ្ពស់ជួយវិទ្យាសាស្ត្រ។')))
}
