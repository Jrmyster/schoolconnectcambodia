const assets='/scc-study/computing-automation-next-'
let once=false
function refreshNav(){
 $('#fxTabs').innerHTML=stages.map(([name],i)=>`<a href="${pathsIds[i]}" ${i===tab?'aria-current="page"':''}><i>0${i+1}</i><span>${name}</span>${moduleSeen&(1<<(L*6+i))?' ✓':''}</a>`).join('')
 $('#fxLevel').value=L
 $('#fxTabs').setAttribute('aria-label',t('Six future labs','ពិសោធន៍អនាគតប្រាំមួយ'))
}
function pauseLabel(){$('[data-camera=pause]').textContent=paused?t('▶ Play','▶ លេង'):t('Ⅱ Pause','Ⅱ ផ្អាក')}
function show(){
 handlers=[]
 root.classList.toggle('civActive',tab===5)
 if(tab!==5){if($('#civGuide'))$('#civGuide').open=false;atlasCache=atlasRelief=atlasInset=null;if(atlasWide)atlasExpand(false);civReset();$('#atlasBar').innerHTML='';$('#civNav').innerHTML='';$('#civQuick').innerHTML='';$('#civTime').innerHTML=''}
 if(!once){paused=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.sky==='still';once=true}
 refreshNav()
 $('#fxSub').innerHTML=tabs[tab].map((s,i)=>btn(s,()=>{if(tab===5&&(i===0||i===4))civReset();if(tab===5&&i===4)civGo(civPlace<0?(civDest[games[L].moves.length]??0):civPlace);sub=i;zoom=1;confirmRestart=false},i===sub)).join('')
 $('#fxQuestion').textContent=stages[tab][1]
 $('#fxTip').textContent=[t('Pick a preset, then predict one change.','ជ្រើសគំរូ ហើយទាយការប្រែប្រួលមួយ។'),t('Enter whole numbers. Compare a before and after.','បញ្ចូលចំនួនគត់។ ប្រៀបធៀបមុននិងក្រោយ។'),t('Meet a constraint and explain the trade-off.','សាកបំពេញលក្ខខណ្ឌ និងពន្យល់ការដោះដូរ។'),t('Change one assumption, capture two trials and explain uncertainty.','ប្ដូរសម្មតិកម្មមួយ កត់ពីរដង និងពន្យល់ភាពមិនប្រាកដ។')][L]
 $('#fxNext').textContent=stages[(tab+1)%6][0]+' →'
 const gated=(tab===3||tab===1&&(pathA>=4||sub&&pathB>=4))&&!consent
 $('#fxGate').hidden=!gated
 $('#fxPanel').hidden=gated
 $('#fxCheck').hidden=gated
 $('#fxLabBook').hidden=gated||L!==3
 if(gated){$('#fxGate').innerHTML=p(t('Optional discussion of war, forced displacement and the possible extinction of humanity. No graphic images. You may skip this activity or explore it with a teacher.','ជម្រើសពិភាក្សាពីសង្គ្រាម ការជម្លៀស និងលទ្ធភាពផុតពូជមនុស្ស។ គ្មានរូបភាពហិង្សា។ អាចរំលង ឬសិក្សាជាមួយគ្រូ។'))+row(btn(t('Continue','បន្ត'),()=>consent=true),btn(t('Skip to space','រំលងទៅអវកាស'),()=>{pathA=0;pathB=2;prevent=false;navigate(4)}));return}
 $('#fxGate').innerHTML=''
 ;[cityLab,worldsLab,shareLab,riskLab,spaceLab,gameLab][tab]()
 if((scene.globe||scene.object==='stars'&&!scene.kind)&&!globeImage.getAttribute('src'))globeImage.src=assets+'earth-v1.webp'
 cv.setAttribute('aria-label',$('#fxTitle').textContent+' · '+t('3D model, use arrow keys to rotate','គំរូ 3D ប្រើព្រួញដើម្បីបង្វិល'))
 $('#fxHint').textContent=t('Drag to rotate. Use + and − to zoom.','អូសដើម្បីបង្វិល។ ប្រើ + និង − ដើម្បីពង្រីក ឬបង្រួម។')+(tab===0&&!sub?' '+t('Tap a district.','ចុចតំបន់មួយ។'):'')
 if(tab===5)$('#fxHint').textContent=t('Drag to rotate · Tap a label · Choose a year to revisit','អូសដើម្បីបង្វិល · ចុចស្លាក · ជ្រើសឆ្នាំដើម្បីមើលឡើងវិញ')
 root.classList.toggle('atlasMoving',atlasMove&&civPlace>=0)
 if(tab===5&&civPlace>=0)$('#fxHint').textContent=t('Drag to rotate or pan · Pinch or use + and − · Tap the inset to travel · WASD to move','អូសដើម្បីបង្វិល ឬប្ដូរទៅផ្លាស់ទី · ប្រើម្រាមដៃពីរ ឬ + និង − · ចុចផែនទីតូចដើម្បីទៅទីនោះ · WASD ដើម្បីផ្លាស់ទី')
 pauseLabel();challenge();wake()
}
function navigate(i){
 if(location.hash===pathsIds[i]){route(true);return}
 location.hash=pathsIds[i]
}
function route(scroll){
 const i=pathsIds.indexOf(location.hash)
 if(i>=0){if(atlasWide)atlasExpand(false);civReset();civGo(-1);tab=i;sub=0;zoom=1;yaw=i===5?0:.51;confirmRestart=false;show();if(scroll)(i===5?$('#fxQuestion'):root).scrollIntoView({block:'start',behavior:'instant'})}
 else if(!once)show()
 if(i===5&&$('#civGuide')?.open)$('#civGuide summary').focus({preventScroll:true})
 document.querySelector('nav a.pill').hash=i>=0?pathsIds[i]:location.hash
}
function act(el,attr,v){
 const n=el.getAttribute(attr),fn=handlers[Number(n)]
 if(!fn)return
 const was=tab+':'+sub,wasChoice=futureChoice,wasTurn=games[L].moves.length,place=civPlace
 const wasInput=el.closest('#fxInputs,#civQuick')
 const desc=el.textContent
 fn(v)
 show()
 const next=root.querySelector('['+attr+'="'+n+'"]')
 if(next&&was===tab+':'+sub&&(tab!==5||next.textContent===desc))next.focus({preventScroll:true})
 if(tab===5&&wasInput&&(place!==civPlace||wasChoice!==futureChoice||wasTurn!==games[L].moves.length)){
  $('.fxStage').scrollIntoView({block:'start',behavior:'instant'})
  if(window.matchMedia('(min-width:791px)').matches)$('#civNav select').focus({preventScroll:true})
 }
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.jump){
  const target=$('#'+b.dataset.jump)
  target.scrollIntoView({block:'start'})
  ;(target.querySelector('[aria-current]')||target).focus({preventScroll:true})
 }
 else if(b.id==='fxNext')navigate((tab+1)%6)
 else if(b.dataset.camera)camera(b.dataset.camera)
 else if(b.hasAttribute('data-do'))act(b,'data-do')
})
root.addEventListener('change',e=>{
 const el=e.target
 if(el.id==='ftConcepts'){showConcepts=el.checked;if(atlasStop>4)civCamera(civPlace);show();$('#ftConcepts')?.focus({preventScroll:true});return}
 if(el.id==='fxLevel'){L=+el.value;if(!L){wage=60000;pass=50;fixed=600000;resource=90;power=1}if(L<2){shock=0;waste=10;growth=12}save('level',L);confirmRestart=false;show()}
 else if(el.hasAttribute('data-pick'))act(el,'data-pick',+el.value)
 else if(el.hasAttribute('data-num')){
  if(!el.value){show();return}
  act(el,'data-num',clip(Math.round(+el.value),+el.min,+el.max))
 }
})
root.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.hasAttribute('data-num'))e.target.blur()})
$('#fxLevel').innerHTML=levels.map((a,i)=>'<option value="'+i+'">'+a+'</option>').join('')
const trials=[]
$('#fxSave').onclick=()=>{
 const inputs=Array.from($('#fxInputs').querySelectorAll('select,input'),el=>el.tagName==='INPUT'?el.getAttribute('aria-label')+'='+el.value:el.selectedOptions[0].textContent)
 const data=[stages[tab][0],tabs[tab][sub],levels[L],inputs.join(' / '),$('#fxTitle').textContent,$('#fxObservation').innerText.trim(),JSON.stringify({cityIndex,era,exhibit,owner,model,wage,hazard,historyIndex,think,peer,power,autos,share,pass,shock,quantity,variable,fixed,waste,mix,weather,pathA,pathB,prevent,stress,rules,years,growth,resource,open,backup,shade,buffer,protect,century,scale,hours,game:games[L],displayedYear:scene.civ?.year,preview:futureChoice,place:civPlace,uncertainty,cityProjects:plans[L],monsoon:atlasRain})]
 trials.push(data)
 const opt=document.createElement('details'),head=document.createElement('summary'),txt=document.createElement('p')
 head.textContent=trials.length+' · '+data[4];txt.textContent=data[3]+' · '+data[5];opt.append(head,txt);$('#fxTrials').prepend(opt)
 $('#fxExport').disabled=false
}
$('#fxExport').onclick=()=>{
 let rows=[['module','activity','level','controls','model','observations','parameters'],...trials]
 if(tab===5){
  rows.push([],['year','decision','budget',...indicators,...civMetrics,...places.map(a=>a[0])],...civChronicle(games[L].moves))
 }
 const csv=rows.map(r=>r.map(s=>'"'+String(s).replaceAll('"','""')+'"').join(',')).join('\r\n')
 const url=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a')
 a.download='SCC-futures.csv';a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',e=>{if(e.matches){paused=true;pauseLabel();wake()}})
document.addEventListener('click',e=>{
 if(e.target.closest('#cgLink')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)$('#civGuide').open=true
 const a=e.target.closest('.fxStart,#fxTabs a,#cgLink')
 if(a&&a.hash===location.hash&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();route(true)}
})
window.addEventListener('hashchange',()=>route(true))
atlasControls()
installTech()
route(pathsIds.includes(location.hash))
})()
