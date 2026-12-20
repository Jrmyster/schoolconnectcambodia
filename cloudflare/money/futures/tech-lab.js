// Technology context https://www.iter.org/machine/what-tokamak
// Wildlife context https://www.nps.gov/zion/learn/news/droneharassesbhs.htm
const inventions=table(`
Autonomous shuttle|រថយន្តស្វយ័ត|Block the lane|ដាក់របាំងផ្លូវ|Clear the lane|ដករបាំងផ្លូវ|The roof sensor scans ahead. Reflected light pulses help estimate distance.|ឧបករណ៍លើដំបូលស្កេនផ្លូវ។ ពន្លឺឆ្លុះត្រឡប់ជួយប៉ាន់ស្មានចម្ងាយ។|The shuttle stops. An amber light signals braking. What if rain hid the obstacle?|រថយន្តឈប់។ ភ្លើងលឿងបង្ហាញការចាប់ហ្វ្រាំង។ បើភ្លៀងធ្វើឱ្យពិបាកឃើញរបាំង តើនឹងមានអ្វីកើតឡើង?
Cargo drone|ដ្រូនដឹកទំនិញ|Scan landing area|ស្កេនកន្លែងចុះចត|Resume delivery|បន្តដឹកជញ្ជូន|Four rotors push air down. How would a heavier parcel change the lift needed to hover?|ស្លាបចក្របួនរុញខ្យល់ចុះក្រោម។ បើទំនិញធ្ងន់ តើត្រូវការកម្លាំងលើកប៉ុន្មានដើម្បីហោះនៅនឹងកន្លែង?|The rings show a sensor checking the ground. Where could a person stand outside the landing area?|រង្វង់បង្ហាញឧបករណ៍កំពុងពិនិត្យដី។ តើមនុស្សអាចឈរនៅទីណាក្រៅកន្លែងចុះចត?
Service robot|រ៉ូបូតជំនួយ|Lift a parcel|លើកកញ្ចប់|Walk again|ដើរឡើងវិញ|Which joints must move together to keep the robot balanced?|តើសន្លាក់ណាខ្លះត្រូវធ្វើចលនាជាមួយគ្នាដើម្បីរក្សាលំនឹង?|Both arms lift together. Holding the parcel farther out would require more torque at the shoulders.|ដៃទាំងពីរលើកជាមួយគ្នា។ បើកាន់កញ្ចប់ឆ្ងាយពីខ្លួន ស្មាត្រូវការម៉ូម៉ង់កម្លាំងកាន់តែធំ។
Floating smart home|ផ្ទះឆ្លាតវៃបណ្ដែតទឹក|Raise water|បង្កើនកម្ពស់ទឹក|Lower water|បន្ថយកម្ពស់ទឹក|Two floats support the house. Solar panels charge a battery. Compare the deck with the striped posts.|ពោងពីរទ្រផ្ទះ។ ផ្ទាំងសូឡាសាកថ្ម។ ប្រៀបធៀបកម្ពស់កម្រាលផ្ទះនឹងគំនូសលើសសរ។|The deck rises with the water. The posts stay put. Which connections to shore need to flex?|កម្រាលផ្ទះឡើងតាមទឹក ប៉ុន្តែសសរនៅដដែល។ តើខ្សែឬបំពង់ដែលភ្ជាប់ទៅច្រាំងណាខ្លះត្រូវអាចបត់បាន?
Autonomous ferry|សាឡាងស្វយ័ត|Add a buoy|ដាក់ពោងសញ្ញា|Clear channel|ដកពោងសញ្ញា|The arcs show the ferry’s forward detection area. What could be outside it?|ខ្សែកោងបង្ហាញតំបន់ពិនិត្យខាងមុខសាឡាង។ តើអ្វីអាចនៅក្រៅតំបន់នេះ?|A buoy blocks the route. The ferry waits for clearance. What could a human operator check?|ពោងសញ្ញានៅកណ្ដាលផ្លូវ។ សាឡាងរង់ចាំរហូតដល់ផ្លូវទំនេរ។ តើអ្នកបញ្ជាអាចពិនិត្យអ្វីខ្លះ?
Electric bicycle|កង់អគ្គិសនី|Add motor assist|បើកម៉ូទ័រជំនួយ|Pedal only|ប្រើតែកម្លាំងជើង|Pedals turn the drivetrain. Watch the rider’s knees and the wheels.|ឈ្នាន់បញ្ជូនកម្លាំងទៅកង់។ សង្កេតចលនាជង្គង់អ្នកជិះ និងកង់។|A battery powers a motor to help the rider. The bicycle speeds up. How could the rider save battery charge?|ថ្មផ្គត់ផ្គង់ថាមពលឱ្យម៉ូទ័រជួយអ្នកជិះ។ កង់លឿនឡើង។ តើត្រូវធ្វើដូចម្ដេចដើម្បីសន្សំថ្ម?
Robot rice farm|កសិដ្ឋានស្រូវរ៉ូបូត|Water dry rows only|ស្រោចតែជួរស្ងួត|Water every row|ស្រោចគ្រប់ជួរ|Five nozzles run together. Each delivers one unit of water per pass in this model.|ក្បាលបាញ់ទឹកប្រាំដំណើរការជាមួយគ្នា។ ក្នុងគំរូនេះ ក្បាលនីមួយៗបាញ់ទឹកមួយឯកតាក្នុងមួយជុំ។|Soil sensors flag two dry rows. Using 2 units instead of 5 saves 60%. What if a sensor misses a dry patch?|ឧបករណ៍វាស់សំណើមដីរកឃើញជួរស្ងួតពីរ។ ប្រើទឹក ២ ឯកតាជំនួស ៥ អាចសន្សំបាន ៦០%។ ចុះបើឧបករណ៍មើលរំលងកន្លែងស្ងួត?
Wildlife crossing|ផ្លូវសត្វព្រៃឆ្លងកាត់|Open safe passage|បើកផ្លូវសុវត្ថិភាព|Reset crossing|ចាប់ផ្ដើមឡើងវិញ|A drone watches from the side. Elephants wait near the road. Can you stop traffic and open a route?|ដ្រូនឃ្លាំមើលពីចំហៀង។ ដំរីរង់ចាំក្បែរផ្លូវ។ តើអ្នកអាចបញ្ឈប់ចរាចរណ៍ និងបើកផ្លូវបានទេ?|In this imagined system the drone signals the gates, traffic stops and the herd follows the open trail. Real drones can frighten animals. How could rangers monitor from farther away?|ក្នុងគំរូសន្មតនេះ ដ្រូនបញ្ជូនសញ្ញាទៅរបាំង ចរាចរណ៍ឈប់ ហើយហ្វូងដំរីដើរតាមផ្លូវទំនេរ។ ដ្រូនពិតអាចធ្វើឱ្យសត្វភ័យ។ តើមន្ត្រីអភិរក្សអាចតាមដានពីចម្ងាយយ៉ាងដូចម្ដេច?
Nuclear fusion plant|រោងចក្រថាមពលបន្សំនុយក្លេអ៊ែរ|Show chamber|មើលបន្ទប់ប្លាស្មា|Show plasma|មើលប្លាស្មា|The pink ring represents hot plasma. Magnets confine it in a tokamak. A future plant could use fusion heat to generate electricity.|រង្វង់ពណ៌ផ្កាឈូកតំណាងឱ្យប្លាស្មាក្ដៅ។ មេដែករក្សាប្លាស្មាក្នុងឧបករណ៍តូកាម៉ាក់។ រោងចក្រអនាគតអាចប្រើកម្ដៅពីបន្សំនុយក្លេអ៊ែរផលិតអគ្គិសនី។|Trace the chamber inside the copper coils. This hypothetical plant contributes no electricity to the school power budget.|សង្កេតបន្ទប់នៅក្នុងរបុំស្ពាន់។ ថាមពលពីរោងចក្រសន្មតនេះមិនត្រូវបានរាប់ក្នុងថវិកាអគ្គិសនីសាលាទេ។
Elevated electric train|រថភ្លើងអគ្គិសនីលើអាកាស|Stop at station|ឈប់នៅស្ថានីយ|Depart|ចេញដំណើរ|This train crosses streets above traffic. Watch the supports pass below.|រថភ្លើងនេះឆ្លងពីលើផ្លូវមមាញឹក។ សង្កេតសសរទ្រខាងក្រោម។|The train stops at a raised platform. How would a passenger using a wheelchair reach it?|រថភ្លើងឈប់នៅចំណតខ្ពស់។ តើអ្នកប្រើរទេះរុញអាចទៅដល់ទីនោះយ៉ាងដូចម្ដេច?
Vertical garden|សួនបញ្ឈរ|Switch on grow lights|បើកភ្លើងជួយរុក្ខជាតិ|Use daylight|ប្រើពន្លឺថ្ងៃ|A lift serves five growing levels. Stacking crops saves land but can shade lower plants.|ជណ្ដើរយន្តផ្លាស់ទីរវាងដំណាំប្រាំជាន់។ ការដាំច្រើនជាន់ប្រើដីតិច ប៉ុន្តែជាន់ក្រោមអាចខ្វះពន្លឺ។|Violet lights supplement daylight. How could the roof panels help to power the lights after sunset?|ភ្លើងពណ៌ស្វាយជួយបន្ថែមពន្លឺថ្ងៃ។ តើផ្ទាំងសូឡាលើដំបូលអាចជួយផ្គត់ផ្គង់ថាមពលក្រោយថ្ងៃលិចយ៉ាងដូចម្ដេច?
`)
const inventionStatus=[1,1,1,3,1,0,0,3,2,0,0]
const inventionViews=[[0,2],[4,2],[0,2],[3,0],[5,2],[2,2],[1,0],[5,0],[4,0],[0,0],[0,1]]

// Enlarged inspection stand. Objects turn around the same world axes as the city.
function experimentModel(m,k,t,on,elapsed){
 const {prism:B,flat:F,cone:C,beam:L}=m
 const wet=k===3||k===4,h=k===3&&on?.66:0
 const top=wet?0x1288a4:k===7?0x7aa844:k===6?0x887949:0x1b4861
 C(0,-.29,0,3.111,.127,3.185,ink,54)
 C(0,-.163,0,3.185,.056,3.185,seaLight,54,1)
 C(0,-.107,0,3.185,h+.107,3.16,ink,54)
 C(0,h-.006,0,3.18,.016,3.164,top,54)
 if(wet)for(let i=0;i<74;i++){
  const a=i*2.39996,r=Math.sqrt((i+1)/75)*3
  F(r*cos(a),h+.014,r*sin(a),.192+.11*sin(i+t*1.3),.026,i%2?0x53c2bf:0x3cc4e2)
 }
 if(k===0||k===5){
  B(0,.015,0,5.67,.048,2.29,0x294251)
  for(let s of [-1,1])for(let i=0;i<7;i++)F(2.8-((i*.8+(on&&k===0?0:t*(k===5&&!on?.82:1.69)))%5.6),.071,s*.951,.42,.053,porcelain)
  if(k===0&&on){
   for(let s of [-1,1]){C(2.05,.071,.34*s,.18,.69,.071,coral);C(2.05,.382,.34*s,.146,.1,.125,porcelain)}
   B(2.05,.727,0,.16,.191,1.16,sunMetal)
  }
 }
 if(k===0)machine(m,k,-.469,.07,0,1.29,on?0:t,on,true)
 if(k===1){
  for(let k of [-1,1])F(k*.63,.029,0,.23,1.72,porcelain)
  F(0,.03,0,1.21,.231,porcelain)
  machine(m,k,0,2.28+.16*sin(t*2),0,1.33,t,on,true)
 }
 if(k===2)machine(m,k,0,.013,0,1.56,t,on,true)
 if(k===3){
  for(let i of [-1,1])for(let j of [-1,1]){
   let x=i*2.059,z=j*1.511
   C(x,.0,z,.082,1.69,.075,porcelain,8)
   for(let n=0;n<4;n++)C(x,.195+n*.399,z,.089,.145,.089,coral,8)
  }
  machine(m,k,0,.033+h+.042*sin(t*1.83),0,1.176,t,on,true)
 }
 if(k===4){
  if(on){C(1.596,.021,0,.27,.43,.19,coral,10);C(1.596,.45,0,.12,.22,.09,sunMetal,10,1)}
  machine(m,k,-.871,.05+.041*sin(t*2.71),0,1.19,t,on,true)
  if(!on)for(let i=0;i<6;i++)F(2.55-((t*1.67+i*.86)%5.16),.045,i%2?1.21:-1.21,.44,.034,porcelain)
 }
 if(k===5)machine(m,k,0,.09,0,1.51,t*(on?1.42:.733),on,true)
 if(k===6){
  for(let i=-2;i<=2;i++){
   F(0,.03,i*.417,5,.304,on&&(i===0||i===2)?0xab8246:0x51895f)
   for(let j=-5;j<=5;j++)for(let s of [-1,1])L([j*.44,.041,i*.417],[j*.44+s*.09,.236,i*.417+s*.036],.036,i%2?0x87d82d:0xc0e45a)
  }
  machine(m,k,-.775+.83*sin(t),.09,0,1.161,t,on,true)
 }
 if(k===7){
  F(0,.021,0,5.91,1.37,0xcba679);F(0,.035,0,1.32,6.05,0x435963)
  for(let j of [-1,1]){
   for(let i=0;i<3;i++){const x=(1.05+i*.64)*j,z=-1.36-.26*cos(i)
    C(x,0,z,.063,.52,.05,0x944a27);C(x,.39,z,.396,.83,.111,0x309955)
   }
   B(-.31*j,.08,j*(on?2.24:((t*1.38+2.61)%5.22-2.61)),.464,.21,.82,porcelain)
   B(-.31*j,.289,j*(on?2.24:((t*1.38+2.61)%5.22-2.61)),.429,.27,.646,oceanGlass,seaLight,.84,.78)
  }
  crossing(m,-.12,.071,0,elapsed,.765,on,true)
 }
 if(k===8)machine(m,k,0,.019,0,1.17,t,on,true)
 if(k===9){
  const d=on?0:t*1.87
  B(0,1.27,0,6.01,.184,.844,ink,0xa8bec0)
  for(let i=0;i<3;i++)B(2.68-((d+i*1.82)%5.46),.01,0,.19,1.26,.242,porcelain)
  if(on){B(0,.03,1.122,3.88,1.43,1.337,0x467584,porcelain);F(0,1.47,.66,3.88,.097,sunMetal)}
  machine(m,k,0,1.468,0,.922,t,on,true)
 }
 if(k===10)machine(m,k,0,.013,0,.961,t,on,true)
}
function installTech(){
 const dialog=document.createElement('dialog')
 dialog.id='futureLab'
 dialog.setAttribute('aria-labelledby','ftTitle')
 dialog.innerHTML=`<div class="ftHead"><strong id="ftTitle">${t('Future technology','បច្ចេកវិទ្យាអនាគត')}</strong><button type="button" id="ftClose">${t('Close','បិទ')} ×</button></div>
 <div class="ftSelect"><button id="ftPrev" aria-label="${t('Previous model','គំរូមុន')}">‹</button><select id="ftPick" aria-label="${t('Choose technology','ជ្រើសបច្ចេកវិទ្យា')}">${inventions.map(([name],i)=>'<option value="'+i+'">'+(i+1)+' · '+name+'</option>').join('')}</select><button id="ftNext" aria-label="${t('Next model','គំរូបន្ទាប់')}">›</button></div>
 <div class="ftScene"><canvas id="ftModel" tabindex="0" aria-describedby="ftTag ftText"></canvas><span id="ftTag"></span><button id="ftPause"></button></div>
 <div class="ftActions"><button id="ftChange"></button><button id="ftReset">${t('Reset view','កំណត់ទិដ្ឋភាពឡើងវិញ')}</button></div>
 <p id="ftText" aria-live="polite"></p>
 <div class="ftFoot"><span>${t('Drag or use arrow keys to turn','អូស ឬប្រើគ្រាប់ព្រួញដើម្បីបង្វិល')}</span><button id="ftVisit"></button></div>`
 document.body.append(dialog)
 const el=id=>dialog.querySelector('#ft'+id),surface=el('Model'),ctx=surface.getContext('2d')
 let k=0,tick=0,spin=.35,tilt=.439,enabled=false,frozen=false,frame=0,previous=0,start=0,hold=null
 let pix,depth,rgb
 function render(){
  const W=Math.floor(Math.min(920,surface.clientWidth*1.72)),H=Math.floor(Math.min(768,surface.clientHeight*1.72))
  if(W<1||H<1)return
  if(surface.width!==W||surface.height!==H||!pix){
   surface.width=W;surface.height=H;pix=ctx.createImageData(W,H)
   depth=new Float32Array(W*H);rgb=new Int32Array(W*H)
  }
  const m=atlasMesh(false)
  experimentModel(m,k,tick,enabled,tick-start)
  const ca=cos(spin),sa=sin(spin),p=tilt,u=Math.min(W/7,H/(p>.61?7.29:6.4)),l=Math.sqrt(1-p*p)
  depth.fill(-300)
  atlasDraw(m.data(),W,H,depth,rgb,u*ca,-u*sa,u*p*sa,-u*l,u*p*ca,l*sa,p,l*ca,W*.5,H*.5+u*l*(p>.61?.46:.91))
  const dst=new Uint32Array(pix.data.buffer)
  for(let i=0;i<dst.length;i++)dst[i]=depth[i]>-299?atPixel(rgb[i]):0
  ctx.putImageData(pix,0,0)
 }
 function loop(ts){
  if(!dialog.open||frozen)return
  if(ts-previous>=43){tick+=Math.min(.11,(ts-previous)/1000);previous=ts;render()}
  frame=requestAnimationFrame(loop)
 }
 function refresh(){
  el('Pick').value=k
  const a=inventions[k]
  el('Tag').textContent=maturity[inventionStatus[k]]
  el('Change').textContent=a[enabled?2:1]
  el('Text').textContent=a[enabled?4:3]
  el('Pause').textContent=frozen?t('▶ Play','▶ លេង'):t('Ⅱ Pause','Ⅱ ផ្អាក')
  el('Visit').hidden=tab!==5
  el('Visit').textContent=t('See in ','មើលនៅ')+places[inventionViews[k][0]][0]+' ↗'
  surface.setAttribute('aria-label',a[0]+' · '+t('Drag to rotate','អូសដើម្បីបង្វិល'))
  render()
 }
 function reset(){spin=k===8?.73:k===5?.18:.37;tilt=k===8?.55:k===5?.277:.419;render()}
 function select(i){k=(i+inventions.length)%inventions.length;enabled=false;tick=start=0;reset();refresh()}
 el('Change').onclick=()=>{enabled=!enabled;start=tick-(k===7&&enabled&&frozen?4:0);refresh()}
 el('Pause').onclick=()=>{frozen=!frozen;cancelAnimationFrame(frame);refresh();if(!frozen)frame=requestAnimationFrame(loop)}
 el('Reset').onclick=reset
 el('Pick').onchange=e=>select(+e.target.value)
 el('Next').onclick=()=>select(k+1)
 el('Prev').onclick=()=>select(k-1)
 el('Close').onclick=()=>dialog.close()
 el('Visit').onclick=()=>{
  const [place,route]=inventionViews[k]
  dialog.close();showConcepts=true
  if(civTimer){clearInterval(civTimer);civTimer=0}
  if(sub===4)sub=0
  civGo(place)
  if(k===1){zoom=1.65;civTilt=.615;atlasZ=-3.48}
  else if(k===3)tourView(5)
  else if(k===4){tourView(2);zoom=1.97;yaw=.08;atlasZ=6.83}
  else tourView(5+route)
  if(k===2)atlasX=-2.73
  show()
  $('.fxStage').scrollIntoView({block:'start',behavior:'instant'})
  cv.focus({preventScroll:true})
 }
 function rotate(a,b){spin+=a;tilt=clip(tilt+b,.116,.848);render()}
 surface.onpointerdown=e=>{surface.setPointerCapture(e.pointerId);hold=[e.clientX,e.clientY]}
 surface.onpointermove=e=>{if(hold){rotate((e.clientX-hold[0])*.011,(hold[1]-e.clientY)*.008);hold=[e.clientX,e.clientY]}}
 surface.onlostpointercapture=()=>hold=null
 surface.onkeydown=e=>{
  const v={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[e.key]
  if(v){e.preventDefault();rotate(...v)}
 }
 dialog.addEventListener('close',()=>{cancelAnimationFrame(frame);document.body.classList.remove('ftActive');wake()})
 new ResizeObserver(()=>{if(dialog.open)render()}).observe(surface)
 document.addEventListener('click',e=>{
  if(!e.target.closest('[data-open-tech]')||dialog.open)return
  if(civTimer){clearInterval(civTimer);civTimer=0;show()}
  cancelAnimationFrame(frame);document.body.classList.add('ftActive');dialog.showModal();dialog.scrollTop=0
  frozen=paused;previous=performance.now()
  const match=tab===5?[0,6,7,3,8,4][civPlace]:tab===0&&sub===2?({1:2,2:8,8:6,9:3}[exhibit]):tab===0&&sub===0?[6,2,2,0,1,1,10,8,2,3][cityIndex]:tab===4?8:tab===3?4:tab===2?9:10
  select(match??0)
  if(!frozen)frame=requestAnimationFrame(loop)
 })
 window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close()})
}
