 const {methods,cards,legacyIds,projects}=/*LESSONS*/
 const extras={17:251,35:7,53:45,67:274,72:280,135:100,174:285,175:283,229:4,281:79,11:145,49:84,108:264,153:120,171:281,201:79,247:298,270:42,9:135,34:2,43:19,26:84,60:96,245:191}
 const shelf=[68,86,4,209,57,82,54,173,196,200,206,202,0,5,42,231]
 const specific={17:12,35:109,53:209,174:9,175:9,135:34,67:57,229:8,6:74,7:72,49:32,263:66,248:11,108:81,19:117,20:113,21:126,22:114,34:107,36:109,37:110,38:145,89:129,90:158,92:149,94:130,95:84,101:169,103:138,105:229,113:140,121:165,128:159,125:166,153:35,192:202,219:79,267:101}
 const levelText=(i,l)=>pair(methods[i],l*2)
 function problem(c){
  const [q,k,a,b,e,h]=c.slice(-6)
  return check(t(q,k),[a,b],t(e,h))
 }
 function panel(title,content,attrs=''){
  return '<details '+attrs+'><summary>'+esc(title)+'</summary><div class="pBody">'+content+'</div></details>'
 }
 const pathActions=[['Explore','ស្វែងយល់'],['Apply','អនុវត្ត'],['Analyse','វិភាគ'],['Investigate','ស្រាវជ្រាវ']]
 function guide(j,i,l){
  const c=cards[j],task=pair(projects[j],0),st=steps[j]?.map(v=>pair(v,0)),method=levelText(i,l)
  const ix=paths.findIndex(p=>p[1]===j),caseId=ix>=0?ix:3*i+(topics[i].findIndex(x=>x[0]===flat[j][0])+l)%3
  const item=casesK[caseId],project=studyRows[caseId]
  const intro=c?.length===14?pair(c,2*l):c?pair(c,4):method
  const lines=st?st.map((v,k)=>'<div><b>'+['01','02','03'][k]+' · '+[t('Start','ដើម'),t('Reasoning','ហេតុផល'),t('Result','លទ្ធផល')][k]+'</b>'+esc(v)+'</div>').join(''):''
  const flow=lines?'<div class="pFlow">'+lines+'</div>':''
  const focus=c?.length===14?panel(t('Read the four stages','អានទាំងបួនកម្រិត'),levelNames.map((r,k)=>'<strong>'+pair(r,0)+'</strong><p>'+esc(pair(c,k*2))+'</p>').join('')):''
  const drill=st?'<p>'+esc(prompt(i,l))+'</p>'+flow:'<p>'+esc(prompt(i,l))+'</p>'
  const how=c?'<p>'+esc(method)+'</p>':''
  const editor=j===67?'<div class="pTry"><label>'+t('Python practice · edit the number or indentation. This small interpreter accepts this loop and print(i) only.','ហាត់ Python · កែចំនួនឬចន្លោះដើម។ កម្មវិធីតូចនេះទទួលតែរង្វិលជុំនេះនិង print(i)។')+'<textarea id="pCode" spellcheck="false" rows="3">for i in range(3):\n    print(i)</textarea></label><button type="button" id="pRun">'+t('Run loop','ដំណើរការ')+'</button><output aria-live="polite"></output></div>':''
  const caseWork='<strong>'+esc(name(project))+'</strong><p>'+esc(pair(item,2))+'</p>'+check(pair(item,4),[item[6],item[7]],pair(item,8),caseId)+chip(project[0],t('Open investigation →','បើកករណីសិក្សា →'))
  const old=directory.legacy[specific[j]??(legacyIds[j]>=0?legacyIds[j]:shelf[i])],film=directory.videos[extras[j]??[145,248,0,45,273,17,264,204,100,315,282,79,120,4,298,336][i]]
  const more=chip(old[0],t('Further reading · ','អានបន្ថែម · ')+name(old))+chip('#lab3-'+(305+i),t('Subject lab · ','ពិសោធន៍ · ')+name(topics[i][0]))+href('https://www.youtube.com/watch?v='+film[0],t('Subject video · ','វីដេអូមុខវិជ្ជា · ')+esc(film[1]))+([267,281,283,201].includes(j)?chip('/scc-study/computing-automation',t('Automation and wages','ស្វ័យប្រវត្តិកម្មនិងប្រាក់ឈ្នួល')):'')+(j===175?href('https://whc.unesco.org/en/list/668/',t('UNESCO · Angkor','យូណេស្កូ · អង្គរ')):'')+chip('#inquiry',t('Search all resources','ស្វែងរកឯកសារទាំងអស់'))
  return '<div class="pIntro"><strong>'+pair(pathActions[l],0)+' · '+esc(name(flat[j]))+'</strong><p>'+esc(intro)+'</p>'+(!c?'<p>'+esc(task)+'</p>':'')+'</div>'+
    panel(t('Your project','គម្រោងរបស់អ្នក')+' · '+pair(levelNames[l],0),(c?'<strong>'+esc(task)+'</strong>':'')+how+drill+bench(j)+editor+write('project'+j,l),'class="pProject"')+focus+
    (c?panel(t('Test your understanding','សាកការយល់ដឹង'),problem(c),'class="pCheck"'):'')+
    panel(t('Cambodia case · ','ករណីកម្ពុជា · ')+name(project),caseWork,'class="pCase"')+
    panel(t('Reading, 3D lab and video','អំណាន ពិសោធន៍ 3D និងវីដេអូ'),'<div class="kRow">'+more+'</div>')
 }
 document.addEventListener('click',e=>{
  if(e.target.id!=='pRun')return
  const m=/^for i in range\((\d{1,2})\):\n([ \t]*)print\(i\)\s*$/.exec($('#pCode').value)
  $('#pRun+output').textContent=!m||+m[1]>20?t('Use range(0) through range(20) and print(i).','ប្រើ range(0) ដល់ range(20) និង print(i)។'):!m[2]?t('Indent print(i) so it belongs to the loop.','ដាក់ចន្លោះមុខ print(i) ក្នុងរង្វិលជុំ។'):+m[1]?Array.from({length:+m[1]},(_,n)=>n).join('\n'):t('Zero iterations. No output.','សូន្យជុំ។ គ្មានលទ្ធផល។')
 })
 function prediction(j,i,l){
  const c=cards[j],r=steps[j].map(v=>pair(v,0)),target=[0,2,1,1][l]
  const q=[t('What is given at the start?','តើគេផ្ដល់អ្វីនៅដើម?'),t('Which step connects the evidence to the result?','ជំហានណាភ្ជាប់ភស្តុតាងទៅលទ្ធផល?'),t('Which conclusion follows?','សន្និដ្ឋានអ្វីបាន?')][target]
  return c?problem(c):special(j)||check(q,[r[target],...r.filter((_,k)=>k!==target)],r.join(' → ')+' · '+levelText(i,l))
 }
