let futureChoice=-1,civYear=-1,civRun=false,civBefore=false,civTimer=0,civLevel=-1
const civHome=t('Cambodia','កម្ពុជា')
const sign=v=>v>0?'+'+v:v<0?'−'+Math.abs(v):'0'

function civReset(){
 futureChoice=-1;civBefore=false;civRun=false;civYear=-1;civDetail=-1
 clearInterval(civTimer);civTimer=0;confirmRestart=false
}
function civGo(place){
 civCamera(place)
 if(place>=0)civStart=performance.now()-1000
}
function civHit(x,y){
 if(jumpOverview(x,y))return
 const hit=civHits.find(a=>Math.abs(x-a.x)<=a.W/2+3&&Math.abs(y-a.y)<=a.ht/2+6)||civHits.slice().sort((a,b)=>Math.hypot(a.X-x,a.Y-y)-Math.hypot(b.X-x,b.Y-y)).find(a=>Math.hypot(a.X-x,a.Y-y)<(civPlace<0?29:22))
 if(!hit)return
 if(civPlace<0)civGo(hit.id)
 else if(sub===4&&hit.id<=-10)togglePlan(-10-hit.id)
 else civDetail=hit.id===civDetail?-1:hit.id
 show()
}
let civSettle
function animateBuild(){
 civStart=performance.now()
 clearTimeout(civSettle)
 civSettle=setTimeout(()=>{if(tab===5)paint()},560)
}
function civTick(n,run,auto=false){
 clearInterval(civTimer);civTimer=0
 civRun=run;civYear=n;civBefore=false;civDetail=-1
 if(auto)civTimer=setInterval(()=>{
  if(document.hidden)return
  const stop=civRun?games[L].previous.length:games[L].moves.length
  if(civYear>=stop||tab!==5){clearInterval(civTimer);civTimer=0}
  else{civYear++;if(civPlace>=0)civGo(civDest[civYear-1]);animateBuild()}
  show()
 },2200)
}
function civChronicle(moves){
 let base=civState([])
 return [[base.year,t('Baseline','ស្ថានភាពដំបូង'),base.budget,...base.score,...base.econ,...base.local],...moves.map((m,i)=>{
  const a=civState(moves.slice(0,i+1))
  return [...a.rows.at(-1),...a.econ,...a.local]
 })]
}
function gameLab(){
 if(civLevel!==L){civLevel=L;civReset();civGo(-1)}
 const G=games[L],turn=G.moves.length,done=turn===10
 const goals=names('Community|សហគមន៍|Discovery|របកគំហើញ|Sustainability|ចីរភាព')
 const averages=[[0,2,3,4,5],[1,6,8],[7,9,10]]
 const score=values=>Math.round(averages[G.target].reduce((sum,k)=>sum+values[k],0)/averages[G.target].length)
 const target=60+L*2
 const live=civState(G.moves),past=civYear>=0,preview=futureChoice>=0&&!past&&!done
 const moves=past?(civRun?G.previous:G.moves).slice(0,civYear):preview&&!civBefore?[...G.moves,futureChoice]:G.moves
 const N=moves.length,s=civState(moves),V=s.score,prior=civState(moves.slice(0,-1)),initial=civState([]),last=s.builds.at(-1)
 const candidate=preview?civState([...G.moves,futureChoice]):null
 const here=civPlace<0?(last==null?0:civDest[N-1]):civPlace
 const localProjects=s.builds.filter(k=>civDest[Math.floor(k/3)]===here)
 const focus=localProjects.includes(civDetail)?civDetail:localProjects.at(-1)
 const comparison=G.previous.length===10?civState(G.previous):null
 const caption=past?civRun?t('Previous game','ការលេងមុន'):t('History','ប្រវត្តិ'):preview?civBefore?t('Before','មុន'):t('Preview','មើលជាមុន'):t('Year','ឆ្នាំ')
 scene={civ:s}
 const persist=()=>save('game'+L,G)
 function pickPolicy(i){
  civReset();futureChoice=i;civGo(civDest[turn]);animateBuild()
 }
 function apply(){
  if(futureChoice<0||G.moves.length!==turn||done)return
  G.moves.push(futureChoice);persist()
  civReset();civGo(civDest[turn]);animateBuild()
 }
 function restart(){if(done)G.previous=G.moves.slice();G.moves=[];civReset();civGo(-1);persist();sub=0}
 const top=()=>{civReset();sub=0}
 const toYear=(i,old=false)=>{civReset();civTick(i,old);civDetail=-1}
 const record=civRun?G.previous:G.moves
 const tt=btn(t('↵ Current year','↵ ឆ្នាំបច្ចុប្បន្ន'),top)
 const guide=$('#civGuide')
 if(guide){
  const first=turn===0&&sub===0&&!past&&!preview
  const sample=impacts[0][1][0]
  const title=t('Your 2100 goal','គោលដៅឆ្នាំ ២១០០')
  $('#cgScore').textContent=title+' · '+goals[G.target]+' ≥ '+target+'/100'
  $('#cgRule').textContent=t('Reach that average across these scores','សម្រេចមធ្យមភាគនេះលើពិន្ទុទាំងនេះ')+' — '+averages[G.target].map(i=>indicators[i]).join(' · ')+t('. Finish with all 11 national scores at 30 or higher and no debt.','។ ពេលបញ្ចប់ ពិន្ទុជាតិទាំង ១១ ត្រូវមានយ៉ាងតិច ៣០ រៀងៗខ្លួន ហើយថវិកានៅសល់មិនតិចជាង ០ ◆។')
  $('#civHint').textContent=sub===4?t('Build at a marked site, then test both seasons.','សង់នៅទីតាំងដែលមានស្លាក រួចសាកល្បងទាំងពីររដូវ។'):
   past||sub!==0?t('Explore the results. Choose Play to return to your game.','មើលលទ្ធផល រួចចុច «លេង» ដើម្បីត្រឡប់ទៅហ្គេម។'):
   done?t('You reached 2100. Review the results or compare a new run.','អ្នកបានដល់ឆ្នាំ ២១០០។ ពិនិត្យលទ្ធផល ឬប្រៀបធៀបការលេងថ្មី។'):
   preview?t('Compare Before and After. Adopt to confirm or try another choice.','ប្រៀបធៀប «មុន» និង «ក្រោយ»។ ចុច «អនុវត្ត» ដើម្បីបញ្ជាក់ ឬសាកជម្រើសផ្សេង។'):
   t('Preview a response, compare the changes, then adopt one policy per turn.','មើលលទ្ធផលជាមុន ប្រៀបធៀបការផ្លាស់ប្ដូរ រួចអនុវត្តជម្រើសមួយក្នុងមួយវេន។')
  $('#cgExample').textContent=first?t('Try the first turn. A factory saves money by automating jobs. Preview sharing profits with workers. Does equality rise? What happens to the science score? Adopting this choice would cost ','សាកវេនដំបូង។ រោងចក្រសន្សំប្រាក់ដោយប្រើម៉ាស៊ីនស្វ័យប្រវត្តិ។ មើលលទ្ធផលនៃការចែកចំណេញដល់កម្មករ។ តើសមភាពកើនឡើងទេ? តើពិន្ទុវិទ្យាសាស្ត្រប្រែប្រួលយ៉ាងណា? ការអនុវត្តជម្រើសនេះនឹងចំណាយ ')+sample+' ◆ '+t('of your ','ក្នុងចំណោម ')+initial.budget+' ◆.':''
  const launch=$('#cgTry')
  launch.textContent=first?t('Preview profit sharing →','មើលការចែកចំណេញជាមុន →'):sub===4?t('Go to city projects →','ទៅគម្រោងក្រុង →'):done?t('View results →','មើលលទ្ធផល →'):t('Continue playing →','បន្តលេង →')
  $('#cgClose').onclick=()=>{guide.open=false;guide.querySelector('summary').focus();guide.scrollIntoView({block:'nearest'})}
  launch.onclick=()=>{
   guide.open=false
   if(first)pickPolicy(0)
   else if(sub!==4&&(sub!==0||past))top()
   show()
   const dest=first||sub===4&&civPlace>=0?cv:$('#fxTitle')
   ;(dest===cv?$('.fxStage'):dest).scrollIntoView({block:'start',behavior:'instant'})
   dest.focus({preventScroll:true})
  }
 }
 const location=pick(t('Explore','ស្វែងយល់'),[civHome,...places.map(v=>v[0])],civPlace+1,i=>civGo(i-1))
 $('#civNav').innerHTML=`<strong>${caption} · ${s.year}</strong>${location}`+btn(civNight?t('☀ Day','☀ ថ្ងៃ'):t('☾ Night','☾ យប់'),()=>civNight=!civNight,civNight)
 const timeline=yearsGame.map((y,j)=>btn(y,()=>{if(sub===4)sub=1;if(j===turn&&!civRun)top();else toYear(j,civRun)},j===N,j>record.length)).join('')
 const narr=sub===4?null:civDetail===-2?[places[here][1]+' · '+localNames[here]+' '+s.local[here]+'/100',places[here][s.local[here]>initial.local[here]?2:3]]:focus==null?null:projects[focus]
 atlasBar()
 $('#civQuick').innerHTML=sub===4?'<button type="button" data-jump="fxTitle">'+t('Project guide ↓','មើលគម្រោង ↓')+'</button>':(past?tt:sub!==0?btn(t('Back to play','ត្រឡប់ទៅលេង'),top):preview?
  '<div class="civSimple">'+events[turn][futureChoice+1]+' · '+t('Budget','ថវិកា')+' '+candidate.budget+' ◆</div>'+
  row(btn(civBefore?t('After','ក្រោយ'):t('Before','មុន'),()=>civBefore=!civBefore,civBefore),btn(t('Adopt → ','អនុវត្ត → ')+candidate.year,apply),'<button type="button" data-jump="fxTitle">'+t('Compare','ប្រៀបធៀប')+'</button>'):
  '<button type="button" data-jump="fxTitle">'+(done?t('Results ↓','លទ្ធផល ↓'):t('Choose a policy ↓','ជ្រើសគោលនយោបាយ ↓'))+'</button>')
 $('#civTime').innerHTML=`<div class="civTrail" aria-label="${t('Years','ឆ្នាំ')}">${timeline}</div>`+
 row(btn(t('Map','ផែនទី'),()=>civGo(-1),civPlace===-1),btn(t('Tilt','មុំមើល'),()=>civTilt=civTilt>.78?.42:civTilt+.2),
 btn(civTimer?t('Stop replay','ឈប់ចាក់'):t('▶ Replay','▶ ចាក់ឡើងវិញ'),()=>{
  if(sub===4)sub=1;if(civTimer){clearInterval(civTimer);civTimer=0}else civTick(0,civRun,true)
 },!!civTimer,record.length===0),past?tt:'')+
 (sub===4?p(t('Tap a site to build. Tap again to remove it. Local plans have their own budget.','ចុចទីតាំងដើម្បីសង់ ហើយចុចម្ដងទៀតដើម្បីដក។ គម្រោងក្រុងមានថវិកាដាច់ដោយឡែក។')):civPlace<0?p(t('Tap a city to visit. Brighter routes carry more output.','ចុចក្រុងដើម្បីទៅទស្សនា។ ផ្លូវភ្លឺតំណាងផលិតកម្មកើន។')):narr?
 `<div class="civCaption"><b>${narr[0]} · ${civDetail===-2?s.year:yearsGame[Math.floor(focus/3)+1]}</b> ${narr[1]}</div>`:
 p(t('Explore the neighbourhood. A new decision can change this place.','ស្វែងយល់ពីតំបន់នេះ។ ការសម្រេចថ្មីអាចផ្លាស់ប្ដូរទីនេះ។')))
 const delta=(a,b)=>`<em class="${a<b?'civDown':''}">${sign(a-b)}</em>`
 const numbers=`<div class="civNumbers">${civMetrics.map((name,i)=>`<div>${name}<b>${s.econ[i]} ${delta(s.econ[i],prior.econ[i])}</b></div>`).join('')}</div>`
 const card=i=>{
  const v=places[i],q=s.local[i],a=initial.local[i]
  return `<div class="civCitizen"><strong>${v[1]}</strong><div>${v[0]} · ${localNames[i]} ${q}/100 ${delta(q,a)}</div>${p(q>a?v[2]:v[3])}${btn(t('Visit','ទៅមើល')+' · '+v[0],()=>civGo(i),i===civPlace)}</div>`
 }
 const info=`<details><summary>${t('How this simulation works','របៀបដំណើរការគំរូនេះ')}</summary>`+
 p(t('All people, projects, routes, scores and future events are fictional. Each turn adds 10 and 7 to two scores and takes 4 from another. The event subtracts 5 plus level (0–3), reduced by 3 when resilience reaches 65. Debt costs 5 resilience each turn.','តួអង្គ គម្រោង ផ្លូវ ពិន្ទុនិងព្រឹត្តិការណ៍អនាគតសុទ្ធតែសន្មត។ វេនមួយបន្ថែម 10 និង 7 ដល់ពីរផ្នែក ហើយដក 4 ពីមួយ។ ហេតុការណ៍ដក 5 បូកកម្រិត (0–3) បន្ថយ 3 ពេលភាពធន់ដល់ 65។ បំណុលដកភាពធន់ 5 រាល់វេន។'))+
 p(t('Nature below 45 costs 3 food points. Peace below 45 costs 3 well-being points. Learning above 65 adds 2 science points. A local score combines 60% of one national score, 40% of another and 4 points per local project, capped at 100.','ធម្មជាតិក្រោម 45 ដកអាហារ 3។ សន្តិភាពក្រោម 45 ដកសុខុមាលភាព 3។ ការសិក្សាលើស 65 បន្ថែមវិទ្យាសាស្ត្រ 2។ ពិន្ទុតំបន់ប្រើពិន្ទុជាតិពីរ 60% និង 40% បូក 4 ក្នុងគម្រោងមួយ អតិបរមា 100។'))+
 p(t('The economy starts at 100. Each event and response add points. Output affects traffic and towers, paid work affects foot traffic, buying power changes roofs and technology brings drones and turbines. Map relief and city layouts are illustrative.','សេដ្ឋកិច្ចចាប់ផ្ដើមពី 100។ ព្រឹត្តិការណ៍និងជម្រើសបន្ថែមពិន្ទុ។ ផលិតកម្មប្ដូរចរាចរណ៍និងអគារ ការងារប្ដូរអ្នកថ្មើរជើង អំណាចទិញប្ដូរដំបូល និងបច្ចេកវិទ្យាបន្ថែមដ្រូននិងទួរប៊ីន។ ផែនទីនិងទីក្រុងជារូបតំណាង។'))+link('https://www.naturalearthdata.com/','Natural Earth · 1:50m')+link('https://registry.opendata.aws/terrain-tiles/','Mapzen · Terrain Tiles')+p(t('National relief uses sampled elevations with exaggerated height. The city layouts and terrain are fictional.','ផែនទីប្រទេសប្រើទិន្នន័យកម្ពស់ដែលបង្ហាញឱ្យខ្ពស់ជាងពិត។ ប្លង់និងសណ្ឋានដីក្រុងជាការសន្មត។')+' SRTM / GMTED2010 · USGS, ETOPO1 · NOAA.')+'</details>'
 const mostRecent=last!=null?note(events[N-1][moves[N-1]+1]+' · '+places[civDest[N-1]][0]+
 '<br>'+V.map((n,i)=>n!==prior.score[i]?indicators[i]+' '+sign(n-prior.score[i]):'').filter(Boolean).join(' · ')):''
 const overview=numbers+p(t('Index starts at 100. Changes are since the last turn.','សន្ទស្សន៍ដើម 100។ បម្រែបម្រួលពីវេនមុន។'))+
 card(here)+p(t('Fictional residents · Change since 2026','តួអង្គសន្មត · បម្រែបម្រួលពី 2026'))+
 `<h3>${t('National scores','ពិន្ទុជាតិ')} · ${s.year}</h3>`+bars(indicators,V,comparison?.score)+
 (comparison?p(t('Gold shows the last completed game in 2100.','ពណ៌មាសបង្ហាញលទ្ធផលឆ្នាំ 2100 នៃការលេងចប់មុន។')):'')+mostRecent+
 (L===3?step(t('Recalculate shock ± points','គណនាការប៉ះទង្គិចឡើងវិញ ±'),uncertainty,-3,3,1,v=>uncertainty=v)+p(t('Alternative goal score ','ពិន្ទុគោលដៅជំនួស ')+score(playState(moves,uncertainty).score)):'')+info
 const status=`<div class="civStatus"><span>${t('Budget','ថវិកា')} ◆ ${s.budget}</span><span>${N}/10</span><span>${goals[G.target]} ${score(V)} / ${target}</span></div>`
 const goal=(!turn&&!preview&&!past?pick(t('Your goal','គោលដៅ'),goals,G.target,n=>{G.target=n;persist()}):'')+
 `<details><summary>${t('How to win','របៀបឈ្នះ')}</summary>`+p(t('Reach an average of ','សម្រេចពិន្ទុមធ្យម ')+target+' · '+averages[G.target].map(i=>indicators[i]).join(' / ')+t('. Finish with every score at least 30 and no debt.','។ រក្សាពិន្ទុទាំងអស់យ៉ាងតិច 30 និងគ្មានបំណុល។'))+'</details>'
 const options=()=>events[turn].slice(1).map((name,i)=>{
  const [cost]=impacts[turn][i+1],a=civState([...G.moves,i])
  return btn('<strong>'+name+' · '+cost+' ◆</strong><small>'+a.score.map((x,j)=>[x-live.score[j],j]).filter(x=>x[0]).map(([change,j])=>indicators[j]+' '+sign(change)).join(' · ')+'</small>',()=>pickPolicy(i),preview&&i===futureChoice)
 }).join('')
 const report=()=>{
  const k=turn*3+futureChoice
  return `<div class="civProposal"><b>${projects[k][0]} · ${candidate.year}</b>${p(projects[k][1])}<div>${civMetrics.map((n,i)=>n+' '+delta(candidate.econ[i],live.econ[i])).join(' · ')}</div>`+
  (candidate.budget<0?note(t('This puts the budget into debt.','ជម្រើសនេះធ្វើឱ្យថវិកាជាប់បំណុល។')):'')+
  row(btn(civBefore?t('After','ក្រោយ'):t('Before','មុន'),()=>civBefore=!civBefore,civBefore),btn(t('Cancel','បោះបង់'),()=>{civReset();civGo(-1)}))+
  '<div class="civAdopt">'+btn(t('Adopt policy → ','អនុវត្តជម្រើស → ')+candidate.year,apply)+'</div></div>'
 }
 const history=()=>p(t('Choose a year to inspect it. Revisiting a year keeps your decisions.','ជ្រើសឆ្នាំដើម្បីមើលឡើងវិញ។ ជម្រើសអ្នកនៅដដែល។'))+
 (comparison?row(btn(t('View previous 2100','មើលឆ្នាំ 2100 មុន'),()=>toYear(10,true),civRun)):'')+
 `<div class="civList">${record.map((m,j)=>btn(yearsGame[j+1]+' · '+places[civDest[j]][0]+'<small>'+events[j][m+1]+'</small>',()=>{toYear(j+1,civRun);civGo(civDest[j])},j+1===N)).join('')}</div>`+tt
 const economyPanel=()=>{
  const data=civChronicle(moves)
  return p(t('Track one index at a time. Compare the shock with the policy response.','តាមដានសន្ទស្សន៍មួយម្ដង។ ប្រៀបធៀបការប៉ះទង្គិចនិងការឆ្លើយតប។'))+
  civMetrics.map((name,i)=>{
   let vs=data.map(a=>a[14+i]),lo=Math.min(90,...vs)-3,hi=Math.max(110,...vs)+3
   let xy=vs.map((v,j)=>[(j*29+5),45-40*(v-lo)/(hi-lo)])
   return `<div class="civPlot"><b>${name} · ${s.econ[i]}</b> ${delta(s.econ[i],100)}
   <svg viewBox="0 0 300 50" role="img" aria-label="${name+' '+vs.join(', ')}"><path d="M5 ${45-40*(100-lo)/(hi-lo)}h290" stroke="#edc37c" stroke-dasharray="4 4"/><polyline points="${xy.map(v=>v.join(',')).join(' ')}" stroke="#77f0cb" stroke-width="2.5" fill="none"/>${xy.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="#fff8c3"/>').join('')}</svg>2026 → 2100</div>`
  }).join('')+
  (N?note(t('Event + policy, in points','ហេតុការណ៍ + ជម្រើស គិតជាពិន្ទុ')+'<br>'+civMetrics.map((n,i)=>n+' '+sign(disruptions[N-1][i])+' '+sign(civEffects[last][i])+' = '+sign(s.econ[i]-prior.econ[i])).join('<br>')):'')+
  p(t('Which change increased output but reduced buying power? How could ownership change that?','តើអ្វីបង្កើនផលិតកម្ម តែបន្ថយអំណាចទិញ? តើភាពជាម្ចាស់អាចប្ដូរលទ្ធផលដូចម្ដេច?'))
 }
 const ending=()=>note((score(V)>=target&&Math.min(...V)>=30&&s.budget>=0?t('Goal reached','សម្រេចគោលដៅ'):t('Goal missed','ខកគោលដៅ'))+' · '+score(V)+'/100')+
 p(t('Most improved local outcome','លទ្ធផលតំបន់កើនខ្លាំងបំផុត')+' · '+localNames[s.local.map((a,i)=>a-initial.local[i]).indexOf(Math.max(...s.local.map((a,i)=>a-initial.local[i])))])+
 row(btn(t('Compare a new run','ប្រៀបធៀបការលេងថ្មី'),restart),btn(t('Review decisions','មើលជម្រើស'),()=>sub=1))
 const controls=()=>row(btn(t('Undo','ថយមួយវេន'),()=>{G.moves.pop();civReset();persist();civGo(-1)},null,!turn),btn(t('Restart','ចាប់ថ្មី'),()=>confirmRestart=!confirmRestart,null,!turn),confirmRestart?btn(t('Confirm restart','យល់ព្រមចាប់ថ្មី'),restart):'')
 let panel
 if(sub===4)panel=missionUI(civPlace)
 else if(sub===1)panel=history()
 else if(sub===2)panel=p(t('Fictional lives · compare local scores with 2026.','ជីវិតសន្មត · ប្រៀបនឹងពិន្ទុតំបន់ឆ្នាំ 2026។'))+places.map((_,i)=>card(i)).join('')
 else if(sub===3)panel=economyPanel()
 else if(past)panel=history()
 else if(done)panel=ending()+goal+controls()
 else panel=(preview?report():'')+`<div class="civDecision"><b>${places[civDest[turn]][0]} · ${yearsGame[turn]} → ${yearsGame[turn+1]}</b>${p(events[turn][0])}</div>`+
 (preview?t('Compare another response','ប្រៀបធៀបជម្រើសផ្សេង'):t('Preview a response','មើលជម្រើសជាមុន'))+options()+goal+controls()
 view(sub===4?(civPlace<0?civHome:places[civPlace][0])+' · '+s.year:'Civilization 2100 · '+s.year,(sub===4?'':status)+panel+
 p(stored?t('Saved on this device for this level.','រក្សាទុកក្នុងឧបករណ៍នេះតាមកម្រិត។'):t('Storage unavailable. Progress lasts for this visit.','មិនអាចរក្សាទុក។ ដំណើរការសម្រាប់ការចូលនេះ។')),overview)
}

