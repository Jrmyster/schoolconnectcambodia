// Additional lessons live in the existing bilingual portal. Only public curriculum data is indexed.
const syncKnowledge=(()=>{
 const {paths,cases:casesK,lenses,steps,directory,refs}=courseData
 const flat=topics.flat(),pilots=[5,18,19,24,39,33]
 const levelNames=[['Lower secondary','មធ្យមសិក្សាបឋមភូមិ'],['Upper secondary','មធ្យមសិក្សាទុតិយភូមិ'],['Undergraduate','បរិញ្ញាបត្រ'],['Research','ស្រាវជ្រាវ']]
 const level=()=>Math.min(3,Math.max(0,Number(get('nav.level',1))||0))
 const pair=(r,i)=>km&&r[i+1]?r[i+1]:r[i]
 const chip=(id,title,cl='')=>'<a class="'+cl+'" href="'+esc(url(id))+'">'+esc(title)+'</a>'
 const button=(k,label,attr='')=>'<button type="button" data-k="'+k+'" '+attr+'>'+esc(label)+'</button>'
 const href=(u,label)=>'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>'
 const field=(text,key)=>'<label>'+esc(text)+'<textarea rows="2" data-note="'+key+'" maxlength="1600"></textarea></label>'
 const pick=(slug,html,anchor,where,key)=>{
  let n=$('#'+slug)
  if(!anchor){n?.remove();return}
  if(!n){n=make('section','knowledge');n.id=slug;anchor[where](n)}
  if(n.dataset.key!==key){
   n.dataset.key=key;n.lang=km?'km':'en';n.innerHTML=html()
   for(const v of all('textarea[data-note]',n))v.value=notes.get(key+v.dataset.note)||''
   if($('#kSearch',n))search()
   if($('#kCalc',n))calculate()
   if($('[data-bench]',n))recalc($('[data-bench]',n))
  }
  return n
 }
 const notes=new Map()
 const prompt=(i,l)=>pair(lenses[i],2*l)
 const write=(key,l)=>{
  const prompts=[
   [t('Explain it to a friend','ពន្យល់ដល់មិត្ត'),t('Include a concrete example.','បន្ថែមឧទាហរណ៍ជាក់លាក់។')],
   [t('Prediction and evidence','ការទាយ និងភស្តុតាង'),t('Compare what you expected with the observed result.','ប្រៀបធៀបការទាយនឹងលទ្ធផល។')],
   [t('Assumptions and limits','សម្មតិកម្ម និងដែនកំណត់'),t('Give a condition under which the model would fail.','បញ្ជាក់លក្ខខណ្ឌដែលគំរូមិនដំណើរការ។')],
   [t('Research plan','ផែនការស្រាវជ្រាវ'),t('Give two competing explanations and a test that could separate them.','ផ្តល់ការពន្យល់ពីរ និងវិធីសាកល្បងដើម្បីបែងចែក។')]
  ][l]
  return '<details class="kWrite"><summary>'+prompts[0]+' · '+t('Notebook','សៀវភៅកត់ត្រា')+'</summary><p>'+prompts[1]+'</p>'+field(t('Your reasoning','ហេតុផលរបស់អ្នក'),key)+field(t('What would change your mind?','តើអ្វីអាចប្ដូរគំនិតអ្នក?'),key+'b')+'<small>'+t('Private to this tab until reload. Leave out personal details.','កត់តែបណ្ដោះអាសន្នក្នុងផ្ទាំងនេះ។ កុំបញ្ចូលព័ត៌មានផ្ទាល់ខ្លួន។')+'</small><div class="kRow">'+button('copy',t('Copy notes','ចម្លងកំណត់ត្រា'))+button('print',t('Print','បោះពុម្ព'))+'</div><output aria-live="polite"></output></details>'
 }
 const routeCard=(i,desc=false)=>{
  const done=get('inquiry.'+i,0)
  return '<a class="kCard" href="'+studyRows[i][0]+'"><span>'+esc(name(subjects[Math.floor(i/3)]))+'</span><b>'+esc(name(studyRows[i]))+'</b>'+(desc?'<em>'+esc(pair(casesK[i],2))+'</em>':'')+'<small>'+(done?'✓ '+t('Checked','បានផ្ទៀងផ្ទាត់')+' · ':'')+t('Investigate','សិក្សា')+' →</small></a>'
 }
 function library(){
  const options=[t('All resources','ធនធានទាំងអស់'),t('Investigations','ករណីសិក្សា'),t('Main topics and labs','មេរៀន និងពិសោធន៍'),t('Classic lessons','មេរៀនដើម'),t('3D challenges','លំហាត់ 3D'),t('Computing courses','មេរៀនកុំព្យូទ័រ'),t('Games and tools','ល្បែង និងឧបករណ៍'),t('Videos','វីដេអូ')]
  return '<div class="kIntro"><small>'+t('SCHOOL CONNECT CAMBODIA · 16 SUBJECTS','សាលាភ្ជាប់កម្ពុជា · ១៦ មុខវិជ្ជា')+'</small><h1>'+name(studyIndex)+'</h1><p>'+t('Investigate a question, try a model or find a lesson in Khmer and English.','ស្រាវជ្រាវសំណួរ សាកល្បងគំរូ ឬរកមេរៀនជាភាសាខ្មែរ និងអង់គ្លេស។')+'</p><div class="kRow"><input id="kSearch" type="search" aria-label="'+t('Search library','ស្វែងរកក្នុងបណ្ណាល័យ')+'" placeholder="'+t('Search · Khmer or English','ស្វែងរក · ខ្មែរ ឬអង់គ្លេស')+'"><select id="kType" aria-label="'+t('Format','ប្រភេទ')+'">'+options.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select></div></div><div id="kHits"></div><div id="kBrowse"><h2>'+t('Start in Cambodia','ចាប់ផ្ដើមនៅកម្ពុជា')+'</h2><div class="kGrid">'+pilots.map(i=>routeCard(i)).join('')+'</div><h2>'+t('48 investigations by subject','ករណីសិក្សា៤៨ តាមមុខវិជ្ជា')+'</h2>'+subjects.map((v,i)=>'<details class="kGroup"><summary>'+esc(name(v))+'</summary><div class="kGrid">'+[0,1,2].map(j=>routeCard(i*3+j)).join('')+'</div>'+chip(v[0],t('All topics','គ្រប់ប្រធានបទ'))+'</details>').join('')+'</div>'
 }
 let page=0,found=[],pageSize=18
 function search(reset=true){
  const q=normalized($('#kSearch').value),kind=+$('#kType').value,hits=$('#kHits')
  $('#kBrowse').hidden=!!(q||kind)
  if(!q&&!kind){hits.replaceChildren();return}
  if(reset){
   page=0
   const pools=[studyRows,flat.concat([...uni.rows,seriesRow,frRow]),directory.legacy,directory.studio.map((n,i)=>['#lab3-'+(i+1),n,directory.legacy[i]?.[2]||'',directory.legacy[i]?.[1]||'']),cs,games,directory.videos.map(([id,n])=>['https://www.youtube.com/watch?v='+id,n,n])]
   found=pools.flatMap((pool,i)=>kind&&kind!==i+1?[]:pool.filter(r=>q.split(' ').every(w=>normalized(r.join(' ')).includes(w))).map(r=>[r,i+1]))
  }
  hits.innerHTML='<p aria-live="polite">'+found.length+' '+t('results','លទ្ធផល')+(found.length?' · '+(page*pageSize+1)+'–'+Math.min(found.length,(page+1)*pageSize):'')+'</p><div class="kGrid">'+found.slice(page*pageSize,(page+1)*pageSize).map(([r,k])=>'<a class="kCard" href="'+esc(url(r[0]))+'" '+(k===7?'target="_blank" rel="noopener noreferrer"':'')+'><span>'+esc($('#kType').options[k].text)+'</span><b>'+esc(k===4?r[1]:name(r))+'</b>'+(r[2]&&(!km||k===4)&&r[1]!==r[2]?'<em>'+esc(r[2])+'</em>':'')+'</a>').join('')+'</div><div class="kRow">'+(page?button('previous',t('Previous','មុន')):'')+((page+1)*pageSize<found.length?button('next',t('Next','បន្ទាប់')):'')+button('clear',t('Clear','សម្អាត'))+'</div>'
 }
 const num=(label,n,min=0,max=1000000)=>'<label>'+label+'<input type="number" inputmode="decimal" step="any" min="'+min+'" max="'+max+'" value="'+n+'"></label>'
 function mini(i){
  const specs={
   5:[[t('Reference (g)','ម៉ាសយោង (g)'),100],[t('A (g)','ក (g)'),99],[t('B (g)','ខ (g)'),100],[t('C (g)','គ (g)'),101]],
   18:[[t('Cloudiness measured','វាស់ភាពល្អក់')],[t('Microbial test recorded','តេស្តមេរោគ')],[t('Chemical test recorded','តេស្តគីមី')]],
   19:[[t('Month B catch (kg)','ផលចាប់ខែ ខ (kg)'),600],[t('Boat-days in B','ថ្ងៃទូកក្នុងខែ ខ'),80,1,5000]],
   33:[[t('Years','ឆ្នាំ'),3,1,30],[t('Budget (៛)','ថវិកា (៛)'),1200000,0,100000000]],
   39:[[t('Same water supply','ទឹកដូចគ្នា')],[t('Same rice variety','ពូជស្រូវដូចគ្នា')],[t('Repeated plots','ដីសាកល្បងច្រើន')]]
  }
  if(i===24)return '<aside><b>'+t('Two original readings','អត្ថបទពីរ')+'</b><blockquote lang="km">ទូកចាស់រង់ចាំនៅក្បែរផែស្ងាត់។ ក្មេងស្រីម្នាក់បត់សំបុត្រទុកក្នុងហោប៉ៅ។</blockquote><p>'+t('The old boat waited beside the empty pier. A girl folded a letter and put it in her pocket.','អត្ថបទទីពីរ')+'</p><blockquote lang="km">មានទូកមួយនៅក្បែរផែ។ ក្មេងស្រីម្នាក់ទុកសំបុត្រ។</blockquote><p>'+t('There was a boat by the pier. A girl put away a letter. Which details change the mood?','តើព័ត៌មានណាធ្វើឱ្យអារម្មណ៍របស់អ្នកផ្លាស់ប្តូរ?')+'</p>'+field(t('Write two sentences in Khmer. Quote one word and distinguish your inference from the text.','សរសេរពីរប្រយោគ។ ដកស្រង់ពាក្យមួយ និងញែកការសន្និដ្ឋានពីអត្ថបទ។'),'read')+'<details><summary>'+t('Compare an interpretation','ប្រៀបធៀបការបកស្រាយ')+'</summary><p>'+t('Waiting may suggest longing. The passage never tells us who wrote the letter.','ពាក្យ «រង់ចាំ» អាចបង្ហាញការនឹករលឹក។ អត្ថបទមិនបានប្រាប់ថាអ្នកណាសរសេរសំបុត្រទេ។')+'</p></details></aside>'
  if(!specs[i])return ''
  const intro=({5:t('Compare the mean error with the spread. Then set all three readings to 104 g.','ប្រៀបធៀបកំហុសមធ្យមនឹងគម្លាត។ សាកបញ្ចូល១០៤ក្រាមទាំងបី។'),18:t('Check the records you have for an imaginary well. Never taste a sample.','ជ្រើសទិន្នន័យអណ្ដូងប្រឌិតដែលមាន។ កុំភ្លក់ទឹក។'),19:t('Month A yielded 500 kg in 50 boat-days. Try 60 boat-days in B.','ខែ ក ចាប់បាន៥០០គីឡូក្រាមក្នុង៥០ថ្ងៃទូក។ សាក៦០ថ្ងៃទូកនៅខែ ខ។'),33:t('A costs 750,000 + 150,000 per year. B costs 450,000 + 300,000 per year. Compare in riel.','ក ចំណាយ៧៥០០០០ បូក១៥០០០០ក្នុងមួយឆ្នាំ។ ខ ចំណាយ៤៥០០០០ បូក៣០០០០០ក្នុងមួយឆ្នាំ។ គិតជារៀល។'),39:t('Review a comparison of rice plots with different insect counts. Check what the records confirm.','ប្រៀបធៀបស្រែមានសត្វល្អិតខុសគ្នា។ ជ្រើសអ្វីដែលកំណត់ត្រាបញ្ជាក់។')})[i]
  return '<form id="kCalc" data-i="'+i+'"><small>'+t('C A M B O D I A  ·  SIMULATED DATA','កម្ពុជា · ទិន្នន័យគំរូ')+'</small><p>'+intro+'</p><div class="kRow">'+specs[i].map(r=>r.length===1?'<label><input type="checkbox"> '+r[0]+'</label>':num(...r)).join('')+'</div><div id="kBars"></div><output aria-live="polite"></output>'+button('reset',t('Reset','កំណត់ឡើងវិញ'))+'</form>'
 }
 function calculate(){
  const f=$('#kCalc'),out=$('output',f),bars=$('#kBars'),i=+f.dataset.i,inputs=all('input',f)
  const [x,y,z,w]=inputs.map(n=>n.type==='checkbox'?n.checked:n.valueAsNumber)
  const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
  bars.replaceChildren()
  if(inputs.some(n=>n.type==='number'&&(!Number.isFinite(n.valueAsNumber)||!n.validity.valid))||(i===33&&!Number.isInteger(x))){out.textContent=t('Use numbers in range. Years must be whole.','បញ្ចូលតម្លៃក្នុងដែន។ ឆ្នាំត្រូវជាចំនួនគត់។');return}
  function chart(a,b,unit){
   bars.innerHTML=[a,b].map((n,j)=>'<div>'+['A','B'][j]+' · '+fmt(n)+' '+unit+'<i style="width:'+Math.max(0,n/Math.max(a,b,0.01)*100)+'%"></i></div>').join('')
  }
  if(i===5){
   const avg=(y+z+w)/3;chart(x,avg,'g')
   out.textContent=t('A · reference  /  B · mean. Signed error ','A · យោង / B · មធ្យម។ កំហុស ')+fmt(avg-x)+' g · '+t('range ','គម្លាត ')+fmt(Math.max(y,z,w)-Math.min(y,z,w))+' g'
  }
  if(i===19){
   chart(10,x/y,t('kg per boat-day','គីឡូក្រាមក្នុងមួយថ្ងៃទូក'))
   out.textContent=t('Total change ','បម្រែបម្រួលសរុប ')+fmt((x-500)/5)+'% · '+t('Rate change ','បម្រែបម្រួលអត្រា ')+fmt((x/y-10)*10)+'% · '+t('Population remains unknown.','ចំនួនត្រីក្នុងបឹងនៅមិនទាន់ដឹង។')
  }
  if(i===33){
   let a=750000+150000*x,b=450000+300000*x;chart(a,b,'៛')
   out.textContent=t('Money left after costs','ថវិកាសល់')+' · A '+fmt(y-a)+' ៛ · B '+fmt(y-b)+' ៛'
  }
  if(i===18||i===39){
   let missing=inputs.filter(n=>!n.checked).map(n=>n.parentElement.textContent)
   out.textContent=(missing.length?t('Missing evidence · ','ខ្វះភស្តុតាង · ')+missing.join(', ')+'. ':'')+(i===18?t('Safety unknown. A record alone gives no test results or safety guarantee.','មិនដឹងសុវត្ថិភាព។ ការកត់ត្រាតែមួយមិនធានាសុវត្ថិភាពទេ។'):missing.length?t('Do not attribute the difference to insects alone.','កុំសន្និដ្ឋានថាបណ្តាលពីសត្វល្អិតតែឯង។'):t('A better comparison. Check soil and shade too before drawing a conclusion.','ការប្រៀបធៀបល្អជាងមុន។ ពិនិត្យដី និងម្លប់ផងដែរ។'))
  }
 }

 const answer=(v)=>{const a=v.split(' • ');return a.find(x=>km?/[\u1780-\u17ff]/.test(x):!/[\u1780-\u17ff]/.test(x))||a[0]}
 const refsByCase={5:['frame'],9:['ng'],14:['media'],18:['filter','safe'],19:['mekong','mrdata','reverseflow'],24:['textbook'],32:['ang'],39:['rice']}
 function focus(i,l){
  return i===19?[
   t('Use the same unit for both months. Write one sentence in Khmer about what changed and another about what remains unknown.','ប្រើឯកតាដូចគ្នាសម្រាប់ខែទាំងពីរ។ សរសេរមួយប្រយោគពីអ្វីដែលប្រែប្រួល និងមួយពីអ្វីដែលមិនទាន់ដឹង។'),
   t('A headline claims 20% more fish in the lake. Compare total catch and rate. Design a comparison holding gear and season constant.','ព័ត៌មានថាមានត្រីច្រើនឡើង២០%។ ប្រៀបធៀបផលចាប់ និងអត្រាចាប់។ រកវិធីប្រៀបធៀបដោយប្រើឧបករណ៍ និងរដូវដូចគ្នា។'),
   t('Two sites yield 5 and 15 kg per boat-day. Send 20 then 60 of 80 boat-days to the first site. Why does the average change?','កន្លែងពីរចាប់បាន៥ និង១៥គីឡូក្រាមក្នុងមួយថ្ងៃទូក។ ប្ដូរ២០ ទៅ៦០ ក្នុង៨០ថ្ងៃទូកនៅកន្លែងទីមួយ។ ហេតុអ្វីមធ្យមប្រែប្រួល?'),
   t('Model catch as effort × catchability × abundance. Which factors can you separate? Propose independent evidence.','គិតផលចាប់ស្មើការខិតខំ គុណលទ្ធភាពចាប់ គុណចំនួនត្រី។ តើកត្តាណាអាចញែកបាន? ស្នើភស្តុតាងឯករាជ្យ។')
  ][l]:prompt(Math.floor(i/3),l)
 }
 function teacher(i){
  const follow={
   5:['Three readings of 52 g for a 50 g mass.','ថ្លឹងម៉ាស៥០ក្រាមបីដងបាន៥២ក្រាមរាល់ដង។','+2 g error, zero range.','លើស២ក្រាម គម្លាតសូន្យ។'],
   18:['A second well looks clear. Does that establish safety?','អណ្ដូងទីពីរមានទឹកថ្លា។ តើធានាសុវត្ថិភាពទេ?','No. Appearance alone cannot establish safety.','ទេ។ រូបរាងតែមួយមិនធានាសុវត្ថិភាពទេ។'],
   19:['Compare 900 kg in 100 boat-days with A.','ប្រៀបធៀប៩០០គីឡូក្រាមក្នុង១០០ថ្ងៃទូកនឹងខែ ក។','9 instead of 10 kg per boat-day, down 10%. The population is still unknown. In the original pair, totals rose 20% while rates fell 25%.','៩ ជំនួស១០គីឡូក្រាមក្នុងមួយថ្ងៃទូក ថយ១០%។ ចំនួនត្រីនៅមិនទាន់ដឹង។ គំរូដើម ផលសរុបកើន២០% តែអត្រាថយ២៥%។'],
   24:['“The empty chair listened.” What makes it human?','«កៅអីទំនេរស្ដាប់»។ ពាក្យណាផ្តល់សកម្មភាពមនុស្ស?','Listened suggests attention. Other readings need textual evidence.','«ស្ដាប់» បង្ហាញការយកចិត្តទុកដាក់។ ការបកស្រាយផ្សេងត្រូវមានភស្តុតាង។'],
   33:['Compare both options over two years.','ប្រៀបធៀបជម្រើសទាំងពីរក្នុងពីរឆ្នាំ។','Both total 1,050,000 riel. Check maintenance estimates.','ទាំងពីរសរុប១ ០៥០ ០០០ រៀល។ ផ្ទៀងផ្ទាត់ថ្លៃថែទាំ។'],
   39:['Only one plot was shaded. Can pests alone explain different yields?','ដីមួយកន្លែងមានម្លប់។ តើអាចកំណត់ថាទិន្នផលខុសដោយសារសត្វល្អិតតែឯងទេ?','We cannot tell. Repeat with comparable light.','មិនអាចដឹង។ សាកឡើងវិញដោយមានពន្លឺប្រហាក់ប្រហែល។']
  }[i]
  if(!follow)return ''
  return '<details><summary>'+t('Teacher guide · a week later','ការណែនាំគ្រូ · ក្រោយមួយសប្តាហ៍')+'</summary><p>'+pair(follow,0)+'</p><details><summary>'+t('Check reasoning','ពិនិត្យហេតុផល')+'</summary><p>'+pair(follow,2)+'</p></details><p>'+t('One point each for evidence with units or a quotation, a fair comparison, one limitation and a follow-up question. Accept spoken or written Khmer.','មួយពិន្ទុសម្រាប់ចំណុចនីមួយៗ រួមមានភស្តុតាងជាឯកតា ឬសម្រង់ ការប្រៀបធៀប ដែនកំណត់ និងសំណួរបន្ត។ អាចឆ្លើយជាភាសាខ្មែរផ្ទាល់មាត់ ឬសរសេរ។')+'</p></details>'
 }
 const shuffled=arr=>{for(let j=arr.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[arr[j],arr[k]]=[arr[k],arr[j]]}return arr}
 function check(q,opts,why,i=-1){
  return '<div class="kCheck" data-case="'+i+'"><b>'+esc(q)+'</b><div class="kRow">'+shuffled(opts.map((v,j)=>button('choice',v,'data-ok="'+Number(j===0)+'"'))).join('')+'</div><output aria-live="polite"></output><p hidden>'+esc(why)+'</p></div>'
 }
 function study(i,l){
  const r=casesK[i],s=Math.floor(i/3),item=flat[paths[i][1]],next=s*3+(i+1)%3
  return '<div class="kRow">'+chip('#inquiry','← '+name(studyIndex))+chip(subjects[s][0],name(subjects[s]))+'</div><h1>'+esc(name(studyRows[i]))+'</h1><div class="kRow">'+levelNames.map((x,j)=>button('grade',pair(x,0),'aria-pressed="'+(j===l)+'" data-l="'+j+'"')).join('')+'</div><p class="kLead">'+esc(pair(r,2))+'</p>'+mini(i)+check(pair(r,4),r.slice(6,8).map(answer),pair(r,8),i)+'<h2>'+pair(levelNames[l],0)+'</h2><p>'+esc(focus(i,l))+'</p>'+write(r[0],l)+teacher(i)+(i===24||i===25?'<div class="kRow">'+chip('/reading-list',t('Reading list','បញ្ជីសៀវភៅអាន'))+'</div>':'')+'<details><summary>'+t('Extension project','គម្រោងបន្ថែម · English')+'</summary><p lang="en">'+esc(paths[i][2])+'</p></details><div class="kRow">'+chip(item[0],t('Related lesson · ','មេរៀនពាក់ព័ន្ធ · ')+name(item))+chip(studyRows[next][0],name(studyRows[next])+' →')+'</div><footer class="kRow">'+(refsByCase[i]||[]).map((k,j)=>href(refs[k],t('Reference ','ប្រភព ')+(j+1))).join('')+chip('#report',t('Report a problem','រាយការណ៍បញ្ហា'))+'</footer>'
 }
 function model(j,i,l){
  const path=steps[j].map(r=>pair(r,0))
  const a=path.map((v,k)=>'<span><small>0'+(k+1)+'</small> '+esc(v)+'</span>')
  return '<details><summary>'+t('Worked example','ឧទាហរណ៍')+' · '+pair(levelNames[l],0)+'</summary><div class="kSteps">'+a.join('')+'</div><p>'+esc(prompt(i,l))+'</p>'+write('model'+j,l)+chip(studyRows[i*3+j%3][0],name(studyRows[i*3+j%3])+' →')+'</details>'
 }
 function special(j){
  if(j===28)return check(t('A fluid’s bulk modulus stays fixed and density quadruples. How does sound speed change?','បើម៉ូឌុលមាឌនៅថេរ ហើយដង់ស៊ីតេកើន៤ដង តើល្បឿនសំឡេងប្រែដូចម្តេច?'),['v/2','2v','4v','v'],t('v = √(B/ρ). Multiplying density by 4 divides speed by √4.','v = √(B/ρ)។ ដង់ស៊ីតេគុណ៤ ល្បឿនចែកនឹងឫសការេនៃ៤។'))
  if(j===21)return check(t('A model reaction requires 140 kJ to break bonds and releases 180 kJ forming bonds. Net energy change of the system?','ប្រតិកម្មគំរូត្រូវការ១៤០ kJ ដើម្បីផ្ដាច់សម្ព័ន្ធ ហើយបញ្ចេញ១៨០ kJ ពេលបង្កើតសម្ព័ន្ធ។ តើថាមពលប្រព័ន្ធប្រែប៉ុន្មាន?'),['−40 kJ','+40 kJ','−320 kJ'],t('140 − 180 = −40 kJ. The system releases 40 kJ overall.','១៤០ ដក១៨០ ស្មើ −៤០ kJ។ ប្រព័ន្ធបញ្ចេញ៤០ kJ។'))
  if(j===35||j===36)return check(t('For Aa × Aa with complete dominance, what fraction is expected to show the recessive trait?','សម្រាប់ Aa × Aa មានភាពលេចធ្លោពេញលេញ តើភាគប៉ុន្មានបង្ហាញលក្ខណៈអន់ចាញ់?'),['¼','½','¾'],t('AA, Aa, aA, aa are equally likely here. Only aa shows this trait. This is a simplified model.','AA, Aa, aA, aa មានឱកាសស្មើគ្នាក្នុងគំរូនេះ។ មានតែ aa ដែលបង្ហាញលក្ខណៈនេះ។'))
  if(j===54)return check(t('For a beam with fixed cross section I, double the elastic modulus E. What happens to bending stiffness EI?','ធ្នឹមមាន I ថេរ ហើយ E កើនទ្វេដង។ តើ EI ប្រែដូចម្តេច?'),['2EI','EI','EI/2'],t('The product doubles. Both the material and geometry matter.','ផលគុណកើនទ្វេដង។ សម្ភារៈ និងរាងសុទ្ធតែសំខាន់។'))
  if(j===162)return check(t('One observation contradicts a prediction. Which is justified first?','ការសង្កេតមួយផ្ទុយនឹងការទាយ។ តើគួរធ្វើអ្វីមុន?'),[t('Check the instrument and assumptions','ពិនិត្យឧបករណ៍ និងសម្មតិកម្ម'),t('Discard the observation','បោះចោលការសង្កេត'),t('Reject the theory immediately','បដិសេធទ្រឹស្តីភ្លាម')],t('A prediction also depends on conditions and measurement. Compare with a known reference.','ការទាយក៏អាស្រ័យលើលក្ខខណ្ឌ និងការវាស់។ ប្រៀបធៀបនឹងតម្លៃយោង។'))
  if(j===17)return check(t('How many atoms are represented by 2H₂O?','តើ 2H₂O តំណាងឱ្យអាតូមប៉ុន្មាន?'),['4 H · 2 O','2 H · 1 O','4 H · 1 O','2 H · 2 O'],t('The coefficient doubles both counts. Each water molecule has two hydrogen atoms and one oxygen atom.','មេគុណ២ធ្វើឱ្យចំនួនទាំងពីរកើនទ្វេដង។ ម៉ូលេគុលទឹកមួយមានអ៊ីដ្រូសែនពីរ និងអុកស៊ីសែនមួយ។'))
  if(j===136)return check(t('Choose a formal morning greeting for your teacher.','ជ្រើសពាក្យស្វាគមន៍គ្រូជាផ្លូវការនៅពេលព្រឹក។'),['ជម្រាបសួរលោកគ្រូ','សួស្តីសម្លាញ់','ជម្រាបលាលោកគ្រូ'],t('The first phrase in ជម្រាបសួរលោកគ្រូ is a respectful greeting. សម្លាញ់ addresses a friend. ជម្រាបលា is a farewell.','ជម្រាបសួរ ជាពាក្យគួរសម។ សម្លាញ់ សម្រាប់មិត្ត។ ជម្រាបលា ប្រើពេលលាគ្នា។'))
  return ''
 }
 /*PATHWAY*/
 function practice(j,i,l){
  const start=[0,1,2,1][l],r=steps[j]
  const q=[t('Which is the starting point?','តើចំណុចណាជាចំណុចចាប់ផ្តើម?'),t('Which step links the starting point to the result?','តើជំហានណាភ្ជាប់ចំណុចចាប់ផ្តើមទៅលទ្ធផល?'),t('Which is the outcome of this model?','តើអ្វីជាលទ្ធផលនៃគំរូនេះ?'),t('Identify the intermediate step, then state an assumption it needs.','រកជំហានកណ្ដាល ហើយបញ្ជាក់សម្មតិកម្មដែលវាត្រូវការ។')][l]
  const terms=r.map(v=>pair(v,0))
  return '<small>'+t('Warm-up · unscored','លំហាត់ត្រៀម · មិនដាក់ពិន្ទុ')+'</small>'+(cards[j]?problem(cards[j]):special(j)||check(q,[terms[start],...terms.filter((_,n)=>n!==start)],terms.join(' → ')))+'<p>'+esc(prompt(i,l))+'</p>'+write('quiz'+j,l)+button('continue',t('Continue to the 10 questions →','បន្តទៅសំណួរ១០ →'))
 }

 document.addEventListener('input',e=>{
  const n=e.target,box=n.closest('section.knowledge')
  if(!box)return
  if(n.dataset.note)notes.set(box.dataset.key+n.dataset.note,n.value)
  if(n.id==='kSearch'||n.id==='kType')search()
  if(n.closest('#kCalc'))calculate()
 })
 document.addEventListener('submit',e=>{if(e.target.id==='kCalc')e.preventDefault()})
 document.addEventListener('click',async e=>{
  const n=e.target.closest('.knowledge [data-k]')
  if(!n)return
  const box=n.closest('section.knowledge'),k=n.dataset.k
  if(k==='grade'){
   const state=all('#kCalc input').map(el=>[el.value,el.checked])
   setLevel(+n.dataset.l);refresh()
   requestAnimationFrame(()=>{
    if(state.length&&$('#kCalc')){all('#kCalc input').forEach((el,j)=>{if(state[j])[el.value,el.checked]=state[j]});calculate()}
   })
   requestAnimationFrame(()=>$('.knowledge [data-k=grade][aria-pressed=true]')?.focus({preventScroll:true}))}
  if(k==='choice'){
   const check=n.closest('.kCheck'),ok=n.dataset.ok==='1',idx=+check.dataset.case
   for(const b of all('button',check))b.setAttribute('aria-pressed',String(n===b))
   $('output',check).textContent=ok?t('✓ Correct','✓ ត្រឹមត្រូវ'):t('Try again. Check the reasoning below.','ព្យាយាមម្តងទៀត។ ពិនិត្យហេតុផលខាងក្រោម។')
   $('p',check).hidden=false
   if(ok&&idx>=0)save('inquiry.'+idx,1)
  }
  if(k==='continue'){
   box.classList.remove('kWait');box.hidden=true
   const quiz=$('.cxPlay')
   if(quiz){quiz.tabIndex=-1;quiz.focus({preventScroll:true});quiz.scrollIntoView({block:'center'})}
  }
  if(k==='reset'){$('#kCalc').reset();calculate()}
  if(k==='print')window.print()
  if(k==='copy'){
   const out=$('output',n.closest('.kWrite'))
   try{await navigator.clipboard.writeText(all('textarea',box).map(v=>v.value).join('\n'));out.textContent=t('Copied','បានចម្លង')}catch{out.textContent=t('Select and copy your text manually.','សូមជ្រើស និងចម្លងដោយដៃ។')}
  }
  if(k==='clear'){$('#kType').value='0';$('#kSearch').value='';search();$('#kSearch').focus()}
  if(k==='next'||k==='previous'){page+=k==='next'?1:-1;search(false);$('#kSearch').scrollIntoView({block:'center'})}
 })
 const related=i=>'<div class="kGrid">'+[0,1,2].map(j=>routeCard(i*3+j)).join('')+'</div>'
 let lastId=''
 return function(id,i,main){
  const idx=studyRows.findIndex(r=>r[0]===id),open=id==='#inquiry'||idx>=0
  const current=levelButtons().findIndex(b=>b.getAttribute('aria-pressed')==='true')
  const l=open||current<0?level():current,key=id+'/'+km+'/'+l
  main.classList.toggle('kOpen',open)
  pick('kPage',()=>idx<0?library():study(idx,l),open&&$('#scBar'),'after',key)
  if(open&&lastId!==id)window.scrollTo(0,0)
  lastId=id
  pick('kEntry',()=>'<div class="kRow">'+chip('#inquiry',name(studyIndex)+' →','kMain')+'<b>'+t('48 investigations · Search all learning resources','ករណីសិក្សា៤៨ · ស្វែងរកធនធានសិក្សា')+'</b></div>',id==='#home'?$('.hero'):['#subjects','#pages','#teacher'].includes(id)&&$('#scBar'),'after',id+km)
  pick('kRelated',()=>'<details><summary>'+t('Investigate three questions','សិក្សាសំណួរបី')+' · '+esc(name(subjects[i]))+'</summary>'+related(i)+chip('#inquiry',name(studyIndex)+' →')+'</details>',id===subjects[i]?.[0]&&$('#scGuide'),'after',key)
  const j=flat.findIndex(r=>r[0]===id),ready=i>=0&&steps[j]&&$('.courses'),quiz=ready&&$('.cxPlay')
  pick('kCoach',()=>model(j,i,l),ready&&!quiz&&($('.lessonTools')||$('.cxNav')||$('.courses h1')),'after',key)
  const old=$('#kPractice')?.dataset.key
  const warm=pick('kPractice',()=>practice(j,i,l),quiz,'before',key)
  if(warm&&old!==key){warm.hidden=false;warm.classList.add('kWait')}
  const anchor=j>=0&&!quiz&&$('.courses')&&($('.courses .cxNav')||$('.courses .cxHint'))
  pick('sccPath',()=>guide(j,i,l),anchor,'after',key)
  const pred=ready&&!quiz&&(j===136||j===17||$('.mxPredict .exQuestion'))&&$('.mxPredict')
  pick('kPredict',()=>prediction(j,i,l),pred,'before',key)
  if(ready){
   if(l===2&&!quiz){
    const original=t('Derive the result from the starting conditions and identify one assumption.','ទាញលទ្ធផលពីលក្ខខណ្ឌដើម រួចកំណត់ការសន្មតមួយ។')
    for(const para of all('.courses p'))if(para.textContent.endsWith(original)&&!para.children.length)para.textContent=para.textContent.replace(original,prompt(i,l))
   }
   const goal=normalized(flat[j][1]).replace(/^(introduction to |general |the )/,'')
   for(const film of all('.courses .films .film')){
    const title=normalized($('span',film)?.firstChild?.textContent||'')
    const matches=goal==='khmer'?/khmer (language|writing|grammar|conversation|greetings)/.test(title):(' '+title+' ').includes(' '+goal+' ')
    film.classList.toggle('kOff',!matches)
   }
  }
 }
})()

