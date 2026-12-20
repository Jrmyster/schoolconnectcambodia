 function bench(j){
  const specs={
   17:[['H₂',3],['O₂',1]],
   53:[[t('Load (kN)','បន្ទុក (kN)'),12],[t('Distance from left (% of span)','ចម្ងាយពីឆ្វេង (% ប្រវែង)'),25,100]],
   72:[[t('Healthy leaves','ស្លឹកល្អ'),18],[t('Diseased leaves','ស្លឹកឈឺ'),2]],
   175:[[t('Inflow (m³)','ទឹកចូល (m³)'),1000],[t('Outflow (m³)','ទឹកចេញ (m³)'),700]],
   229:[['A · kg',300],['A · ha',0.1],['B · kg',480],['B · ha',0.2]],
   281:[[t('Students','សិស្ស'),21],[t('Tablets','ថេប្លេត'),10]],
   267:[[t('Cut per hour','កាត់ក្នុងមួយម៉ោង'),60],[t('Sew per hour','ដេរក្នុងមួយម៉ោង'),40]],
   270:[[t('Generated (MW)','ផលិត (MW)'),80],[t('Internal (MW)','ប្រើខាងក្នុង (MW)'),65]],
   283:[[t('Production (៛)','ផលិត (៛)'),10000],[t('Copies','ច្បាប់ចម្លង'),20]]
  }[j]
  if(!specs)return ''
  return '<div class="pTry" data-bench="'+j+'"><b>'+t('Try another example · model data','សាកឧទាហរណ៍ផ្សេង · ទិន្នន័យគំរូ')+'</b><div class="pFlow">'+specs.map(([label,v,max],k)=>'<label>'+label+'<input type="number" min="'+((j===229&&k%2||k===1&&(j===281||j===283))?(j===229?'0.01':'1'):'0')+'" max="'+(max||1000000)+'" step="'+([17,72,281,283,267].includes(j)?1:'any')+'" value="'+v+'" inputmode="decimal"></label>').join('')+'</div><output aria-live="polite"></output></div>'
 }
 function recalc(box){
  const j=Number(box.dataset.bench),inputs=all('input',box),[a,b,c,d]=inputs.map(x=>x.valueAsNumber),out=$('output',box)
  const f=v=>v.toLocaleString(km?'km-KH':'en-US',{maximumFractionDigits:3})
  if(inputs.some(x=>!x.value||!x.validity.valid)||j===72&&!a&&!b){out.textContent=t('Check the values and units.','ផ្ទៀងផ្ទាត់តម្លៃនិងខ្នាត។');return}
  const n=Math.min(Math.floor(a/2),b)
  out.textContent=({
   17:()=> '2H₂ + O₂ → 2H₂O\n'+t('Water molecules','ម៉ូលេគុលទឹក')+' = '+2*n+' · '+t('Unused','នៅសល់')+' H₂ = '+(a-2*n)+' · O₂ = '+(b-n),
   53:()=>t('Left','ឆ្វេង')+' = '+f(a*(100-b)/100)+' kN · '+t('Right','ស្ដាំ')+' = '+f(a*b/100)+' kN',
   72:()=>t('Always predicts healthy. Accuracy','ទាយថាល្អជានិច្ច។ ភាពត្រឹមត្រូវ')+' = '+f(100*a/(a+b))+'% · '+t('Missed','ខកខាន')+' = '+b,
   175:()=> 'ΔV = '+f(a)+' − '+f(b)+' = '+f(a-b)+' m³ · '+t('Change in storage','បម្រែបម្រួលទឹកស្តុក'),
   229:()=> 'A = '+f(a/b)+' kg/ha · B = '+f(c/d)+' kg/ha',
   281:()=>t('Minimum rounds','វេនអប្បបរមា')+' = '+Math.ceil(a/b),
   267:()=>t('Finished per hour','ផលិតរួចក្នុងមួយម៉ោង')+' = '+Math.min(a,b),
   270:()=>t('Net power','អានុភាពសុទ្ធ')+' = '+f(a-b)+' MW',
   283:()=>t('Average per copy','មធ្យមក្នុងមួយច្បាប់')+' = '+f(a/b)+' ៛'
  })[j]()
 }
 document.addEventListener('input',e=>{const box=e.target.closest('#sccPath [data-bench]');if(box)recalc(box)})
