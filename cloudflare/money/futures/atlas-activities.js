// Local planning experiments use a separate budget and save slot at each level.
const survey=table(`
Keep classrooms cool during a power shortage|រក្សាបន្ទប់រៀនឱ្យត្រជាក់ពេលខ្វះអគ្គិសនី|Power|ថាមពល|Comfort|ផាសុកភាព|Microgrid|បណ្ដាញភ្លើងតូច|Shade park|សួនមានម្លប់|Cool school|សាលាត្រជាក់|A green courtyard reduces heat. A microgrid can run fans, but cloudy weather cuts solar generation.|ទីធ្លាបៃតងបន្ថយកម្ដៅ។ បណ្ដាញអគ្គិសនីតូចអាចផ្គត់ផ្គង់កង្ហារ ប៉ុន្តែពពកធ្វើឱ្យថាមពលព្រះអាទិត្យថយចុះ។
Get rice from fields to families|ដឹកស្រូវពីស្រែទៅគ្រួសារ|Harvest|ផលស្រូវ|Storage|ស្តុក|Canal|ប្រឡាយ|Grain silos|ឃ្លាំងស្រូវ|Dryers|ម៉ាស៊ីនសម្ងួត|A canal moves water to fields and away from crops during storms. A good harvest can still spoil without dry storage.|ប្រឡាយនាំទឹកទៅស្រែ និងបង្ហូរទឹកចេញពេលមានព្យុះ។ បើគ្មានឃ្លាំងស្ងួត ផលស្រូវអាចខូច។
Protect heritage while training local guides|ការពារបេតិកភណ្ឌ និងបណ្ដុះបណ្ដាលមគ្គុទ្ទេសក៍|Skills|ជំនាញ|Heritage|បេតិកភណ្ឌ|Guide school|សាលាមគ្គុទ្ទេសក៍|Forest buffer|ព្រៃការពារ|Stone lab|មន្ទីរពិសោធន៍ថ្ម|A conservation lab trains workers to study damaged stone. A forest buffer slows runoff before it reaches the site.|មន្ទីរពិសោធន៍អភិរក្សបង្រៀនការសិក្សាថ្មខូច។ ព្រៃជួយបន្ថយល្បឿនទឹកហូរទៅប្រាសាទ។
Keep a lakeside community safe during floods|ការពារសហគមន៍ក្បែរបឹងពេលទឹកជំនន់|Water|ទឹកស្អាត|Safety|សុវត្ថិភាព|Water tanks|អាងទឹក|Wetland|ដីសើម|Stilt homes|ផ្ទះសសរខ្ពស់|Raised floors keep homes above shallow floods. A sealed tank protects drinking water when floodwater enters streets.|ផ្ទះសសរខ្ពស់អាចជៀសផុតពីទឹកជំនន់រាក់។ អាងបិទជិតការពារទឹកផឹកពេលផ្លូវលិចទឹក។
Keep cargo moving with less waste|ដឹកទំនិញ និងកាត់បន្ថយកាកសំណល់|Freight|ទំនិញ|Reuse|ប្រើឡើងវិញ|Cargo crane|ស្ទូចទំនិញ|Reuse plant|រោងចក្រកែច្នៃ|Repair shop|រោងជាង|A crane unloads ships faster. A repair shop keeps machinery working and spare parts in use when deliveries slow down.|ម៉ាស៊ីនស្ទូចលើកទំនិញបានលឿន។ រោងជាងជួយថែទាំម៉ាស៊ីន និងប្រើគ្រឿងបន្លាស់ឡើងវិញពេលការដឹកជញ្ជូនយឺត។
Keep a riverside clinic open|រក្សាមណ្ឌលសុខភាពមាត់ទន្លេឱ្យបើកដំណើរការ|Care|ការថែទាំ|Power|ថាមពល|Clinic|មណ្ឌលសុខភាព|Backup grid|ភ្លើងបម្រុង|Garden|សួនច្បារ|A new clinic needs reliable electricity for refrigeration and lighting. A garden offers shade but cannot keep equipment running.|មណ្ឌលសុខភាពថ្មីត្រូវការអគ្គិសនីសម្រាប់ទូទឹកកក និងភ្លើងបំភ្លឺ។ សួនមានម្លប់ ប៉ុន្តែមិនអាចផ្គត់ផ្គង់ភ្លើងបានទេ។
`)
const surveyKinds=[['solar','garden','school'],['canal','silo','solar'],['school','park','lab'],['tank','marsh','shelter'],['pier','reuse','workshop'],['clinic','solar','garden']]
// Each option lists cost, two benefits, then how those benefits change in heavy rain.
const surveyValues=[
 [[3,6,1,-2,0],[2,1,5,0,0],[3,2,3,0,-1]],
 [[3,5,1,1,0],[2,1,6,0,-2],[2,2,3,-1,-1]],
 [[2,5,1,-2,0],[2,0,5,0,1],[3,5,2,0,-1]],
 [[2,5,1,0,0],[2,2,3,0,1],[3,1,6,-1,0]],
 [[3,7,0,-2,0],[3,1,6,-1,0],[2,5,2,0,0]],
 [[3,6,1,-2,0],[2,1,6,0,-2],[2,2,1,-1,0]]
]
const plans=Array.from({length:4},(_,l)=>survey.map((_,i)=>Number(load('district'+l+'.'+i,0))&7))
const getPlan=i=>plans[L][i]
function togglePlan(j){
 const mask=j<0?0:getPlan(civPlace)^(1<<j)
 plans[L][civPlace]=mask
 save('district'+L+'.'+civPlace,mask)
}
function evaluateDistrict(i,mask,wet){
 const req=L===0?4:5,cap=L<2?6:5
 const effects=surveyValues[i].map(([cost,x,y,a,b])=>[cost,x+(wet?a:0),y+(wet?b:0)])
 const [paid,x,y]=effects.reduce((arr,r,k)=>arr.map((v,j)=>v+((mask>>k)&1?r[j]:0)),[0,0,0])
 return {paid,x,y,cap,req,effects,ok:paid<=cap&&x>=req&&y>=req}
}
function missionStats(i){
 const mask=getPlan(i),{paid,x,y,cap,req,ok}=evaluateDistrict(i,mask,atlasRain),q=survey[i]
 const both=ok&&evaluateDistrict(i,mask,!atlasRain).ok
 return '<div class="atlasStats" role="status">'+[t('Spent','ចំណាយ')+' ◆ '+paid+'/'+cap,q[1]+' '+x+'/'+req,q[2]+' '+y+'/'+req].map((v,k)=>'<b class="'+([paid<=cap,x>=req,y>=req][k]?'atGood':'atBad')+'">'+v+'</b>').join('')+
 '<span>'+(paid>cap?t('Over budget','លើសថវិកា'):both?t('✓ Both seasons','✓ ទាំងពីររដូវ'):ok?t('Test the other season','សាកល្បងរដូវមួយទៀត'):t('Reach both targets','សម្រេចគោលដៅទាំងពីរ'))+'</span></div>'
}
function missionUI(i){
 const count=survey.filter((_,k)=>[true,false].every(w=>evaluateDistrict(k,getPlan(k),w).ok)).length
 const title='<p><strong>'+t('City projects','គម្រោងក្រុង')+' · '+count+'/6</strong></p>'
 if(i<0)return title+places.map((a,k)=>btn(a[0]+' · '+survey[k][0],()=>civGo(k))).join('')
 const q=survey[i],mask=getPlan(i),{effects,req}=evaluateDistrict(i,mask,atlasRain)
 return title+'<b>'+q[0]+'</b>'+p(t('Tap a label to build or remove a project. Score at least ','ចុចស្លាកដើម្បីសង់ ឬដកគម្រោង។ រកឱ្យបានយ៉ាងតិច ')+req+t(' in each category in both seasons. Local budget only.',' ក្នុងផ្នែកនីមួយៗទាំងពីររដូវ។ ប្រើតែថវិកាក្រុង។'))+
 row(btn(t('Dry season','រដូវប្រាំង'),()=>atlasRain=false,!atlasRain),btn(t('Monsoon','រដូវវស្សា'),()=>atlasRain=true,atlasRain))+
 missionStats(i)+effects.map(([cost,x,y],n)=>btn('<b>'+((mask>>n)&1?'✓ ':'＋ ')+q[3+n]+' · '+cost+' ◆</b><small>'+q[1]+' +'+x+' · '+q[2]+' +'+y+'</small>',()=>togglePlan(n),mask&1<<n)).join('')+
 row(btn(t('Clear sites','សម្អាតទីតាំង'),()=>togglePlan(-1),null,!mask),btn(t('Next city →','ក្រុងបន្ទាប់ →'),()=>civGo((i+1)%6)))+note(q[6])+
 (L===3?p(t('Stress test. If your most expensive project cost one more point, could any plan still work in both seasons? Use the values above to explain.','សាកល្បងបន្ថែម។ បើគម្រោងថ្លៃបំផុតឡើងថ្លៃមួយពិន្ទុ តើគម្រោងណាអាចសម្រេចគោលដៅទាំងពីររដូវ? ប្រើតម្លៃខាងលើដើម្បីពន្យល់។')):'')
}
function atlasBar(){
 const i=civPlace,visiting=i>=0
 $('#atlasBar').innerHTML=row(
 btn(atlasWide?t('↙ Close','↙ បិទ'):t('⛶ Expand','⛶ ពង្រីក'),()=>atlasExpand(!atlasWide),atlasWide),
 visiting?btn(t('↻ Rotate','↻ បង្វិល'),()=>atlasMove=false,!atlasMove)+btn(t('✥ Pan','✥ ផ្លាស់ទី'),()=>atlasMove=true,atlasMove):'',
 visiting?btn(atlasRain?t('☂ Monsoon','☂ វស្សា'):t('☀ Dry','☀ ប្រាំង'),()=>atlasRain=!atlasRain,atlasRain):'',
 visiting?btn(t('Map','ផែនទី'),()=>civGo(-1)):'',
 btn(sub===4?t('Back to play','ត្រឡប់ទៅលេង'):tabs[5][4],()=>{civReset();sub=sub===4?0:4;if(sub===4)civGo(visiting?i:0)},sub===4),visiting&&sub!==4?tourMenu(i):'',
 '<button type="button" data-open-tech>◇ '+t('Future tech · 11','បច្ចេកវិទ្យាអនាគត · ១១')+'</button>',
 visiting?'<label id="ftLayer"><input type="checkbox" id="ftConcepts" '+(showConcepts?'checked':'')+'>'+t('Future overlay · Scores stay the same','គំរូអនាគត · ពិន្ទុនៅដដែល')+'</label>':'')+
 (visiting&&sub===4?missionStats(i):'')
}


// Short guided viewpoints keep the city explorable with a keyboard or one finger.
let atlasStop=0
const fieldTrip=table(`
Skyline|អគារខ្ពស់|Compare the towers with the homes by the river. Where could a bus stop serve the most families?|ប្រៀបធៀបអគារខ្ពស់ និងផ្ទះតាមទន្លេ។ តើគួរដាក់ចំណតឡានក្រុងនៅឯណាដើម្បីបម្រើគ្រួសារច្រើនបំផុត?
Rice fields|វាលស្រែ|Trace the path from the fields to the grain silos. Which road would you protect first during a flood?|តាមដានផ្លូវពីស្រែទៅឃ្លាំងស្រូវ។ ពេលទឹកជំនន់ តើអ្នកនឹងការពារផ្លូវណាមុនគេ?
Temple district|តំបន់ប្រាសាទ|Find the trees and water around the temple. Where would you route visitors to avoid damaging the grounds?|រកដើមឈើ និងទឹកជុំវិញប្រាសាទ។ តើគួរឱ្យភ្ញៀវដើរតាមណាដើម្បីកុំឱ្យខូចបរិវេណ?
Stilt village|ភូមិផ្ទះសសរខ្ពស់|Look beneath the houses. If the water rose above the pier, how would children get to school?|មើលក្រោមផ្ទះ។ បើទឹកឡើងលើផែ តើកុមារទៅសាលាតាមណា?
Cargo port|កំពង់ផែទំនិញ|Follow a container from a ship to a truck. Which job would change if cranes became automatic?|តាមដានទូទំនិញពីកប៉ាល់ទៅឡាន។ បើម៉ាស៊ីនស្ទូចដំណើរការស្វ័យប្រវត្តិ តើការងារណាប្រែប្រួល?
Health centre|មណ្ឌលសុខភាព|Compare the trip to the clinic from both banks. Where would a ferry save the most time?|ប្រៀបធៀបការធ្វើដំណើរទៅមណ្ឌលសុខភាពពីច្រាំងទាំងពីរ។ តើសាឡាងនៅកន្លែងណាចំណេញពេលបំផុត?
`)
function tourView(n){
 const i=civPlace
 civCamera(i)
 atlasStop=n
 const focus=[[1,-6.8,1.59,.38,.52],[-5,-7.9,1.53,-.31,.7],[1,-2.9,1.87,.31,.56],[0,5.21,1.9,-.47,.45],[-5.7,4.5,1.62,.47,.55],[1,-.67,2,.46,.51]]
 const pos=[null,focus[i],[0,i===4?10:6.6,1.23,-.48,.51],[24,-10.7,1.19,-.37,.71],[0,0,.65,.01,.87]][n]
 if(n>4){[atlasX,atlasZ,zoom,yaw,civTilt]=technologyRoutes(i)[n-5].slice(1);return}
 if(pos)[atlasX,atlasZ,zoom,yaw,civTilt]=pos
}
function tourMenu(i){
 const tips=['',fieldTrip[i][1],t('Watch the boats. Where would a new landing connect the most homes to jobs?','មើលទូក។ តើផែថ្មីនៅទីណាអាចភ្ជាប់ផ្ទះច្រើនបំផុតទៅកន្លែងធ្វើការ?'),t('Follow the road to the hills. How would slope affect the cost of a new route?','តាមផ្លូវទៅតំបន់ភ្នំ។ តើជម្រាលប៉ះពាល់ដល់ថ្លៃសាងសង់ផ្លូវថ្មីដូចម្ដេច?'),t('Find a low area near water and a higher site. Which would you choose for a school, and why?','រកទីទាបក្បែរទឹក និងទីខ្ពស់។ តើអ្នកជ្រើសទីណាសម្រាប់សាលា ហេតុអ្វី?')]
 const label=t('Viewpoints','ទិដ្ឋភាព')
 return '<div class="atlasTour">'+pick(label,[label,fieldTrip[i][0],t('Waterfront','មាត់ទឹក'),t('Hills','តំបន់ភ្នំ'),t('From above','មើលពីលើ'),...(showConcepts?technologyRoutes(i).map(r=>r[0]):[])],atlasStop,tourView)+'</div>'+(atlasStop?'<span class="atlasField">'+(atlasStop>4?t('Imagined technology · Open Future tech to test the model.','បច្ចេកវិទ្យាសន្មត · ចុចបច្ចេកវិទ្យាអនាគតដើម្បីសាកល្បងគំរូ។'):tips[atlasStop])+'</span>':'')
}

