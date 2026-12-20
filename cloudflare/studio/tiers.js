// Keep the original puzzle, trial records and solved set independent.
let tierOverride,unmask=()=>{}
function levels353(){
 const labels=km?['មធ្យមសិក្សាបឋមភូមិ','មធ្យមសិក្សាទុតិយភូមិ','បរិញ្ញាបត្រ','ស្រាវជ្រាវ']:['Lower Secondary','Upper Secondary','Undergraduate','Research']
 let saved=0
 try{saved=JSON.parse(localStorage.getItem('scc.nav.level'))}catch{}
 const L=tierOverride??([0,1,2,3].includes(saved)?saved:0)
 st.tier=L;st.beds=false;st.fixed=false;st.masked=false
 const key=i=>'progress.'+r.id+'.'+i
 const bar=document.createElement('div'),panel=document.createElement('section')
 bar.className='labTiers';panel.className='labStudy';panel.id='lstagePass'
 $('main').prepend(bar);$('goal').before(panel)
 const status=()=>Array.from(bar.children).forEach((el,i)=>{el.textContent=(get(key(i),false)?'✓ ':'')+labels[i]})
 labels.forEach((label,i)=>{
  const b=document.createElement('button');bar.append(b);b.type='button';b.setAttribute('aria-pressed',L===i)
  b.onclick=()=>{if(i!==L){tierOverride=i;choose(r.id);bar.isConnected||$('main').querySelector('.labTiers').children[i].focus({preventScroll:true})}}
 })
 status()
 const at=s=>panel.querySelector('#lp'+s),esc=safe
 const input=(id,label)=>'<label>'+esc(label)+'<input type="text" inputmode="decimal" autocomplete="off" id="lp'+id+'"></label>'
 const menu=(id,text,arr)=>'<label>'+esc(text)+'<select id="lp'+id+'"><option value="">—</option>'+arr.map(([v,s])=>'<option value="'+v+'">'+esc(s)+'</option>').join('')+'</select></label>'
 const frames=arr=>'<div class="lpframes">'+arr.map((a,i)=>'<div><canvas width="440" height="253" id="lpf'+i+'"></canvas>'+esc(a)+'</div>').join('')+'</div>'
 const snapshot=(i,data)=>render(at('f'+i),r,-.34,.37,.72,{...st,zoom:1,focus:-1,offset:[],pick:-1,active:-1,sequence:[],reveal:false,review:false,...data})
 let prompt='',extra='',test,draw=()=>{},explain='',hints='',reveal=()=>{}
 const say=t('Check level','ពិនិត្យកម្រិត')
 const same=(el,v)=>Math.abs(parseValue(el.value)-v)<.00501
 const valid=x=>x.value!==''&&Number.isFinite(+x.value)
 unmask=()=>{}
 if(is(318)){
  st.beds=true
  if(L>=2){
   $('goal').textContent='60 units · A 100% · B 90% · C 80%. Compare the net deliveries in the scene. The original check below uses gross shares.'
  }
  if(L===0){
   prompt='Divide 60 units equally. Set A and B below. The last bed receives what remains.'
   test=()=>st.x===20&&st.y===20
   hints='Think of three equal shares.';explain='Each bed receives 20 units.'
  }else if(L===1){
   prompt='Give each bed at least 18. Predict the last share. Could you set A and B to 40 each?'
   extra=input('last','Third share')+menu('room','Two 40-unit shares?',[[0,'No'],[1,'Yes']])
   test=()=>st.win&&same(at('last'),st.value)&&at('room').value==='0'
   hints='A + B + C = 60. Keep at least 18 in reserve for C.';explain='Two 40-unit shares require 80 units.'
  }else if(L===2){
   prompt='Try different allocations. A keeps 100%, B 90% and C 80%. Find the minimum total supply needed to deliver at least 18 to each. Allow fractional amounts.'
   extra=input('need','Minimum supply')+menu('ok','Can a tank of 60 do this?',[[1,'Yes'],[0,'No']])
   test=()=>same(at('need'),60.5)&&at('ok').value==='0'
   hints='Calculate 18 divided by each retention fraction. Add the three results.';explain='18 + 20 + 22.5 = 60.5. Even the best allocation falls short.'
  }else{
   prompt='Two gauge tests use equal inputs per bed. At 10 units the outputs are 10, 9, 8. At 20 they are 20, 18, 16. Compare fixed and proportional losses. Forecast B and C at 25 each, then use the 60-unit tank to compare equal inputs with equal deliveries.'
   extra=menu('model','Which loss rule fits both trials?',[[0,'Fixed'],[1,'Proportional']])+input('b','B at 25')+input('c','C at 25')
   test=()=>same(at('b'),22.5)&&same(at('c'),20)&&at('model').value==='1'
   hints='Compare output divided by input across both trials.';explain='Equal supply gives 20, 18, 16. Equal net delivery would require unequal inputs.'
  }
 }else if(r.controls){
  const [a,b]=r.controls
  const vals=c=>c?Array.from({length:valueSteps(c)+1},(_,i)=>snap(c,c.min+c.step*i)):[0]
  const grid=vals(a).flatMap(x=>vals(b).map(y=>[x,y,...r.calculate(x,y)])).filter(([x,y,v])=>!(is(145)&&y>x)&&!(is(193,318)&&v<0))
  const targets=grid.filter(q=>q[3]),point=([x,y])=>fmt(x)+(b?', '+fmt(y):'')
  const display=([x,y,v])=>({x,y,value:v,fraction:(x-a.min)/(a.max-a.min)})
  const pair=grid.filter(q=>q[1]===(b?.start??0))
  let low=pair[0],high=pair.findLast(q=>q[2]!==low[2])||pair.at(-1)
  const read=q=>point(q)+' → '+fmt(q[2])+' '+r.unit
  const legend=r.controls.map(c=>c.name).join(' · ')
  if(L===0){
   if(b){setNumber(1,b.start);$('field1').hidden=true;st.fixed=true}
   prompt='Move '+a.name+' to '+fmt(high[0])+(b?' with '+b.name+' fixed at '+fmt(b.start):'')+'. Compare the reading with '+read(low)+'.'
   extra=menu('dir','What happens to the reading?',[[1,'It increases'],[-1,'It decreases'],[0,'It stays the same']])
   test=()=>st.x===high[0]&&st.y===high[1]&&valid(at('dir'))&&+at('dir').value===Math.sign(high[2]-low[2])
   hints='Check the first control and compare the two readings.';explain=read(high)
  }else if(L===1){
   prompt='Set the controls below to meet the original goal. Predict the hidden reading before checking.'
   extra='<small>'+esc(r.why)+'</small>'+input('value','Prediction · '+r.unit)
   st.masked=true;panel.closest('.sstgrid3').classList.add('lpBlind')
   unmask=()=>{st.masked=false;panel.closest('.sstgrid3')?.classList.remove('lpBlind');paint()}
   test=()=>st.win&&!st.limit&&same(at('value'),st.value)
   hints='Recheck the goal and your calculation. Use two decimal places if needed.'
   reveal=()=>{unmask();return ' Reading '+fmt(st.value)+' '+r.unit+'.'}
  }else if(L===2){
   prompt='Find a passing setting below. Count every passing setting across the allowed grid. Select a cell to apply its inputs.'
   extra='<small>'+esc(legend)+' · '+grid.length+' settings. Gold satisfies the goal.</small><div class="lpgrid" id="lpgrid"></div><output id="lppoint"></output>'+input('n','Number of solutions')
   draw=()=>{
    const rows=vals(b),cols=vals(a)
    const plot=at('grid')
    plot.style.gridTemplateColumns='repeat('+Math.min(cols.length,50)+',minmax(18px,1fr))'
    const lo=Math.min(...grid.map(q=>q[2])),hi=Math.max(...grid.map(q=>q[2]))
    for(let y of rows)for(let x of cols){
     const q=grid.find(q=>q[0]===x&&q[1]===y)
     let cell=document.createElement('button');plot.append(cell)
     if(!q){cell.disabled=true;cell.textContent='×';continue}
     cell.title=read(q);cell.setAttribute('aria-label',cell.title+(q[3]?' ✓':''))
     cell.style.background=q[3]?'#ffe094':'hsl(168 56% '+(21+38*(q[2]-lo)/(hi-lo||1))+'%)'
     cell.textContent=q[3]?'✓':''
     cell.onclick=()=>{if(b)setNumber(1,y);setNumber(0,x);at('point').textContent=read(q)}
    }
   }
   test=()=>st.win&&!st.limit&&same(at('n'),targets.length)
   hints='Count the gold cells and apply one. What constraint excludes the neighboring cells?'
   explain=targets.length+' / '+grid.length+' · '+r.why
  }else{
   const ordered=grid.slice().sort((a,b)=>a[2]-b[2])
   const blind=ordered[Math.floor(ordered.length*.63)],tr=ordered.filter(q=>q!==blind)
   const scale=Math.max(1,Math.abs(ordered.at(-1)[2]-ordered[0][2])*.1)
   const shift=+fmt(scale),rule=Math.random()<.5?0:1,obs=q=>q[2]+rule*shift
   const trials=[...new Set([tr[0],tr[Math.floor(tr.length/2)],tr.at(-1)])]
   prompt='Calibrate a simulated instrument. A reads the model output. B adds '+shift+' to every reading. Test both against these trials and forecast the withheld observation.'
   extra='<small>'+esc(legend)+' → model → observed ('+esc(r.unit)+')</small>'+trials.map(q=>'<div>'+esc(point(q))+' → '+fmt(q[2])+' → '+fmt(obs(q))+'</div>').join('')+frames([point(tr[0]),point(blind)+' · ?'])+menu('rule','Supported rule',[[0,'A'],[1,'B']])+input('value','Forecast at '+point(blind)+' · '+r.unit)
   draw=()=>{snapshot(0,display(tr[0]));snapshot(1,display(blind))}
   test=()=>valid(at('rule'))&&+at('rule').value===rule&&same(at('value'),obs(blind))
   explain='Held out · '+fmt(obs(blind))+' '+r.unit+'. Would a scale error fit the same data?'
   hints='Subtract model from observed. Set the model below to the withheld inputs and apply the inferred correction.'
  }
 }else{
  const C=r.choices,seq=r.order,n=C.length
  const names=order.map(i=>[i,C[i][0]]),effects=order.slice().reverse().map(i=>[i,C[i][1]])
  const showPair=(a,b)=>{draw=()=>[a,b].forEach((j,i)=>snapshot(i,{pick:j,active:j%r.scene.split(' ').length,sequence:seq?[j]:[]}));return frames([C[a][0],C[b][0]])}
  const other=1+Math.floor(Math.random()*(n-1))
  if(!L){
   prompt=seq?'Select just the first step in the model below.':'Select the best answer to the original question below.'
   test=()=>seq?steps[0]===0:choice===0
   hints='Try another starting point in the model.';explain=C[0][1]
  }else if(L===1){
   prompt=seq?'Reconstruct the complete route below. Match its last step to the correct explanation.':'Compare the two views. Predict the effect of each choice, then select the best answer to the original question below.'
   const [a,b]=order.filter(i=>i===0||i===other)
   extra=seq?menu('last','Final explanation',effects):showPair(a,b)+menu('left',C[a][0],effects)+menu('right',C[b][0],effects)
   test=()=>seq?steps.length===n&&steps.every((s,i)=>s===i)&&at('last').value==String(n-1):choice===0&&at('left').value===String(a)&&at('right').value===String(b)
   hints='Trace each action to its consequence. Check your selection in the original scene.';explain=C[0][1]
  }else if(L===2){
   const j=seq?1:other
   prompt=seq?'Restore the missing link between the two views and rebuild the route below.':'Find the alternative described by this observation. Mark it on the original model and explain why it falls short.'
   extra=(seq?showPair(0,2):'<q>'+esc(C[j][1])+'</q>')+menu('link',seq?'Missing step':'Which alternative?',names)+menu('reason',seq?'What does this step do?':'Which observation supports a better choice?',effects)
   test=()=>at('link').value===String(j)&&at('reason').value===String(seq?j:0)&&(seq?steps.length===n&&steps.every((s,i)=>s===i):choice===j)
   explain=C[0][1];hints='Follow the evidence in the model. '+(seq?'Check the order.':'Keep the weaker alternative selected while checking this level.')
  }else{
   const j=other
   prompt=seq?'Challenge the order. Reconstruct both observations and propose a different route. What observation would rule it out?':'Compare two accounts. Attribute both observations and design a new case that could overturn the original answer.'
   extra=showPair(...(Math.random()<.5?[0,j]:[j,0]))+menu('a',C[j][1],names)+menu('b',C[0][1],names)
   test=()=>at('a').value===String(j)&&at('b').value==='0'
   hints='Match each observation to the action that explains it.';explain=r.idea
  }
 }
 const note=L>=2?'<label>'+t(L===3?'Propose a rival explanation and a test that could rule it out.':'What makes this solution work? Explain a boundary or counterexample.','សរសេរមូលហេតុ និងភស្តុតាងរបស់អ្នក។')+'<textarea maxlength="750" rows="2"></textarea></label><small>'+t('Discuss your reasoning with a teacher. Notes stay here until you leave.','ពិភាក្សាជាមួយគ្រូ។ កំណត់ត្រានេះមិនត្រូវបានរក្សាទុកទេ។')+'</small>':''
 panel.innerHTML='<b>'+labels[L]+'</b><div>'+esc(prompt)+'</div>'+extra+note+'<button type="button" id="lpvalidate">'+say+'</button><div id="lpresult" role="status"></div>'
 draw()
 at('validate').onclick=()=>{
  if(r.controls&&(!commitNumbers(true)||st.limit))return
  if(L>=2&&!panel.querySelector('textarea').value.trim()){at('result').textContent=t('Add your explanation first.','សូមសរសេរមូលហេតុជាមុន។');return}
  let ok=test(),msg=reveal()||''
  if(ok){const passed=get(key(L),false);if(put(key(L),true)&&!passed)window.dispatchEvent(new CustomEvent('scc-achievement',{detail:['studio',r.id]}));status();if(st.fixed){st.fixed=false;$('field1').hidden=false}}
  at('result').textContent=(ok?t('✓ Model check passed. ','✓ ត្រឹមត្រូវ! ')+explain:t('Try again. ','សាកល្បងម្ដងទៀត។ ')+hints)+msg
 }
 const restore=document.createElement('button')
 restore.textContent=t('Original controls','ឧបករណ៍ដើម')
 panel.append(restore)
 restore.onclick=()=>{st.fixed=false;st.beds=false;st.tier=null;unmask();paint();if($('field1'))$('field1').hidden=false;panel.hidden=true;bar.children[L].onclick=()=>choose(r.id)}
}
