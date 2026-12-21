// Separate from the fixed legacy indices used by saved labs.
const syncSeries=(()=>{
 const id=seriesRow[0], levels=[['Lower secondary','មធ្យមសិក្សាបឋមភូមិ'],['Upper secondary','មធ្យមសិក្សាទុតិយភូមិ'],['Undergraduate','បរិញ្ញាបត្រ'],['Research','ស្រាវជ្រាវ']]
 const tile='<svg viewBox="0 0 160 80" aria-hidden="true">'+['#64efd0','#ffd36a','#ff8767','#a895ff','#71cbff','#ff97c8','#66e6a5'].map((c,i)=>{const size=80/2**Math.floor(i/2),x=i%2?160-size:160-2*size,y=80-size;return '<rect x="'+(x+1)+'" y="'+(y+1)+'" width="'+(size-2)+'" height="'+(size/(i%2?2:1)-2)+'" rx="4" fill="'+c+'"/>'}).join('')+'</svg>'
 const L=(en,kh)=>t(en,kh)
 const fmt=x=>x!==0&&Math.abs(x)<1e-5?x.toExponential(2):String(+x.toFixed(6))
 const glyph=(path)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" aria-hidden="true"><path d="'+path+'"/></svg>'
 const sparks=[
  'M3 18V16M9 18V12M15 18V8M21 18V4',
  'M3 20V6M9 20V11M15 20V15M21 20V17',
  'M2 5Q5 17 11 17T22 19M2 21H22',
  'M3 20V4M3 20H21M6 6Q8 16 20 16M6 6Q10 8 20 9'
 ]
 const rankIcon=i=>'<svg viewBox="0 0 22 18" fill="currentColor" aria-hidden="true">'+[0,1,2,3].map(j=>'<rect x="'+(j*5+1)+'" y="'+(12-3*j)+'" rx="1.3" width="3.6" height="'+(5+j*3)+'" opacity="'+(j>i?.27:1)+'"/>').join('')+'</svg>'
 const card=()=>'<a class="sqLink" id="sqLink" href="'+id+'">'+tile+'<span><strong>'+name(seriesRow)+' ↗</strong><small>'+L('Patterns, partial sums and limits','លំនាំ ផលបូកផ្នែក និងលីមីត')+'</small></span></a>'
 function link(route){
  const math=route==='#learn/math',anchor=math?$('.courses.mx .cxTopics'):/^#learn\/math\/(precalculus|calculus-i{1,3})$/.test(route)&&$('.courses.mx .cxLevels')
  const old=$('#sqLink')
  const query=normalized($('.courses.mx .cxFind input')?.value||'')
  const show=anchor&&(!math||query.split(' ').every(w=>normalized(seriesRow.join(' ')).includes(w)))
  if(!show||old?.lang!==(km?'km':'en')||old?.dataset.route!==route)old?.remove()
  if(show&&!$('#sqLink')){
   const neighbor=math&&$('a[href="#learn/math/calculus-ii"]',anchor)
   if(neighbor)neighbor.insertAdjacentHTML('afterend',card())
   else anchor.insertAdjacentHTML(math?'beforeend':'afterend',card())
   const entry=$('#sqLink');entry.lang=km?'km':'en';entry.dataset.route=route
  }
  if(math&&anchor){
   const count=$('.courses.mx .cxFind b'),n=all('a',anchor).length+all('#umDir .umList a').length
   if(count&&count.textContent!==n+L(n===1?' topic':' topics',' ប្រធានបទ'))count.textContent=n+L(n===1?' topic':' topics',' ប្រធានបទ')
  }
 }
 const tutorials=()=>[
 [
 L('From a pattern to a total','ពីលំនាំទៅផលបូក'),
 L('A school garden has 2 plants in the first row. Each new row has 3 more plants. How many are in row 4? How many are in all four rows?','សួនសាលាមានរុក្ខជាតិ ២ ដើមនៅជួរទីមួយ។ ជួរបន្ទាប់នីមួយៗមានច្រើនជាងជួរមុន ៣ ដើម។ តើជួរទី ៤ មានប៉ុន្មានដើម? ទាំងបួនជួរវិញ?'),
 L('In an arithmetic sequence, the difference d stays the same. Starting at a₁, you take n − 1 steps to reach row n.','ក្នុងស្វ៊ីតនព្វន្ត ផលសងរួម d នៅថេរ។ ចាប់ពី a₁ យើងដើរ n − 1 ជំហានដើម្បីទៅដល់តួទី n។'),
 'aₙ = a₁ + (n − 1)d   ·   Sₙ = n(a₁ + aₙ)/2',
 L('Row 4 has 2 + 3 × 3 = 11 plants. Pair the ends. Both 2 + 11 and 5 + 8 give 13. Together they make 26 plants.','ជួរទី ៤ មាន 2 + 3 × 3 = 11 ដើម។ ផ្គូផ្គងតួដើមនិងតួចុង។ 2 + 11 និង 5 + 8 ស្មើ 13 ដូចគ្នា។ សរុបមាន 26 ដើម។'),
 L('Try five rows. Why does the total increase by 14 instead of 3?','សាកល្បងប្រាំជួរ។ ហេតុអ្វីផលបូកកើន 14 ហើយមិនមែន 3?'),
 L('The row size increases by 3. The total gains the entire new row of 14.','ទំហំជួរកើន ៣។ ផលបូកកើនតាមចំនួនដើមទាំង ១៤ ក្នុងជួរថ្មី។')],
 [
 L('Can infinitely many pieces fit?','តើបំណែកអនន្តអាចដាក់ចូលគ្នាបានទេ?'),
 L('Cover half a rice field, then half of what remains. Will you ever cover more than one field?','គ្របដណ្ដប់ពាក់កណ្ដាលស្រែ រួចគ្របពាក់កណ្ដាលនៃផ្នែកដែលនៅសល់។ តើអាចលើសពីស្រែមួយទេ?'),
 L('Multiply by the same ratio r to get each new term. Subtract rSₙ from Sₙ. The middle terms cancel, leaving a₁ − a₁rⁿ.','គុណនឹងផលធៀបរួម r ដើម្បីបានតួបន្ទាប់។ ដក rSₙ ពី Sₙ។ តួកណ្ដាលកាត់គ្នា នៅសល់ a₁ − a₁rⁿ។'),
 'aₙ = a₁rⁿ⁻¹   ·   Sₙ = a₁(1 − rⁿ)/(1 − r)   (r ≠ 1)',
 L('For r = 1, Sₙ = na₁. If |r| < 1, rⁿ tends to zero, so S∞ = a₁/(1 − r). With a₁ = r = ½, four pieces cover 15/16 and leave 1/16.','បើ r = 1 នោះ Sₙ = na₁។ បើ |r| < 1 នោះ rⁿ ខិតទៅសូន្យ ដូច្នេះ S∞ = a₁/(1 − r)។ ពេល a₁ = r = ½ បំណែកបួនគ្របបាន 15/16 ហើយសល់ 1/16។'),
 L('How many pieces leave less than 1% uncovered?','តើត្រូវការប៉ុន្មានបំណែកដើម្បីឱ្យនៅសល់តិចជាង 1%?'),
 L('Seven. The gap falls from 1/64 to 1/128, about 0.78%. No finite step fills the field exactly.','ប្រាំពីរ។ ចន្លោះថយពី 1/64 ទៅ 1/128 ប្រហែល 0.78%។ គ្មានជំហានកំណត់ណាមួយគ្របស្រែបានពេញទាំងស្រុងទេ។')],
 [
 L('When small terms still add up','ពេលតួតូចៗនៅតែបូកបានធំ'),
 L('The terms 1/n tend to zero. Is that enough for their sum to approach a finite number?','តួ 1/n ខិតទៅសូន្យ។ តើនេះគ្រប់គ្រាន់ឱ្យផលបូកខិតទៅចំនួនកំណត់មួយទេ?'),
 L('If Sₙ converges, aₙ = Sₙ − Sₙ₋₁ must tend to zero. The converse fails. Group the harmonic series into blocks whose sizes double.','បើ Sₙ រួម នោះ aₙ = Sₙ − Sₙ₋₁ ត្រូវខិតទៅសូន្យ។ ទិសបញ្ច្រាសមិនតែងតែពិតទេ។ ចែកស៊េរីអាម៉ូនិកជាក្រុមដែលទំហំកើនទ្វេដង។'),
 '1 + ½ + (⅓ + ¼) + (⅕ + ⅙ + ⅐ + ⅛) + …',
 L('From n + 1 to 2n there are n terms, each at least 1/(2n). Every block adds at least ½. The totals grow without bound. Alternating signs instead give convergence by the alternating series test, since 1/n decreases to zero.','ពី n + 1 ដល់ 2n មាន n តួ ហើយតួនីមួយៗយ៉ាងតិច 1/(2n)។ ក្រុមនីមួយៗបន្ថែមយ៉ាងតិច ½។ ផលបូកកើនឥតព្រំដែន។ បើឆ្លាស់សញ្ញា ស៊េរីរួមតាមតេស្តស៊េរីឆ្លាស់សញ្ញា ព្រោះ 1/n ចុះទៅសូន្យ។'),
 L('How accurate is the alternating sum after 10 terms?','តើផលបូកឆ្លាស់សញ្ញា 10 តួមានភាពត្រឹមត្រូវប៉ុនណា?'),
 L('The absolute error is at most the first omitted magnitude, 1/11. The original harmonic series diverges, so this convergence is conditional.','កំហុសដាច់ខាតមិនលើសទំហំតួដែលរំលងដំបូង 1/11។ ស៊េរីអាម៉ូនិកដើមមិនរួម ដូច្នេះស៊េរីនេះរួមដោយមានលក្ខខណ្ឌ។')],
 [
 L('A finite plot cannot prove convergence','ក្រាហ្វមានតួកំណត់មិនអាចបញ្ជាក់ភាពរួមបានទេ'),
 L('Can a convergent series hide a large tail? Compare p = 1 and p = 1.1 for the first 32 terms. Then bound the unseen part.','តើស៊េរីរួមអាចមានសំណល់ធំទេ? ប្រៀបធៀប p = 1 និង p = 1.1 ចំពោះ 32 តួដំបូង រួចកំណត់ព្រំដែនសំណល់។'),
 L('For a positive decreasing function x⁻ᵖ, bound the rectangles after N by integrals beginning at N + 1 and N. For p > 1 this traps the remainder Rₙ = S∞ − Sₙ.','ចំពោះអនុគមន៍វិជ្ជមានចុះ x⁻ᵖ ប្រើអាំងតេក្រាលចាប់ពី N + 1 និង N ដើម្បីកំណត់ព្រំដែនចតុកោណក្រោយ N។ សម្រាប់ p > 1 យើងបានព្រំដែនសំណល់ Rₙ = S∞ − Sₙ។'),
 '(N + 1)¹⁻ᵖ/(p − 1) ≤ R_N ≤ N¹⁻ᵖ/(p − 1)',
 L('At p = 2 and N = 10 the tail lies between 1/11 and 1/10. For 0 < p ≤ 1 the integral diverges. The ratio test gives 1 for every p and settles nothing here.','ពេល p = 2 និង N = 10 សំណល់នៅចន្លោះ 1/11 និង 1/10។ បើ 0 < p ≤ 1 អាំងតេក្រាលមិនរួម។ តេស្តផលធៀបបាន 1 សម្រាប់គ្រប់ p ដូច្នេះគ្មានសេចក្ដីសន្និដ្ឋាន។'),
 L('For p = 1.1, what N makes the upper bound at most 0.01? Does convergence hold uniformly for all p > 1?','សម្រាប់ p = 1.1 តើ N ប៉ុន្មានធ្វើឱ្យព្រំដែនលើមិនលើស 0.01? តើស៊េរីរួមជាឯកសណ្ឋានសម្រាប់គ្រប់ p > 1 ទេ?'),
 L('Solve 10N^(−0.1) ≤ 0.01 to get N ≥ 10³⁰. No fixed N works for all p > 1 because the lower bound grows without bound as p approaches 1 from above. On p ≥ 1 + δ, δ > 0, comparison with Σ 1/n^(1+δ) gives uniform convergence.','ដោះស្រាយ 10N^(−0.1) ≤ 0.01 បាន N ≥ 10³⁰។ គ្មាន N ថេរណាមួយប្រើបានសម្រាប់គ្រប់ p > 1 ទេ ព្រោះព្រំដែនក្រោមកើនឥតព្រំដែនពេល p ខិតទៅ 1 ពីខាងលើ។ បើ p ≥ 1 + δ ដែល δ > 0 ការប្រៀបធៀបនឹង Σ 1/n^(1+δ) ផ្ដល់ភាពរួមជាឯកសណ្ឋាន។')]
 ]
 function connections(){
  const items=[
   [L('Sequence limits and recursion','លីមីតនៃស្វ៊ីត និងរូបមន្តតាមតួមុន'),
    L('A recursive rule tells you how to get the next term. Start with a₁ = 2 and use aₙ₊₁ = (aₙ + 6)/2. The first terms are 2, 4, 5, 5.5. What number are they approaching?','រូបមន្តតាមតួមុនប្រាប់ពីរបៀបរកតួបន្ទាប់។ ចាប់ផ្ដើមពី a₁ = 2 ហើយប្រើ aₙ₊₁ = (aₙ + 6)/2។ តួដំបូងគឺ 2, 4, 5, 5.5។ តើតួទាំងនេះខិតទៅលេខអ្វី?'),
    '6 − aₙ₊₁ = (6 − aₙ)/2',
    L('The gap halves every time. After n − 1 steps it is 4/2ⁿ⁻¹, which tends to zero. The sequence tends to 6. Its series diverges because the terms do not tend to zero.','ចន្លោះថយពាក់កណ្ដាលរាល់លើក។ ក្រោយ n − 1 ជំហាន ចន្លោះស្មើ 4/2ⁿ⁻¹ ដែលខិតទៅសូន្យ។ ស្វ៊ីតខិតទៅ 6។ ស៊េរីរបស់វាមិនរួមទេ ព្រោះតួមិនខិតទៅសូន្យ។')],
   [L('Calculus II · Which test should I use?','កាល់គុល ២ · តើគួរប្រើតេស្តមួយណា?'),
    L('Check the term limit first. If it is zero, look for a familiar comparison or cancellation. For instance, 1/[n(n+1)] = 1/n − 1/(n+1). Write the first three pairs and cancel neighbours.','ពិនិត្យលីមីតនៃតួជាមុន។ បើស្មើសូន្យ ស្វែងរកការប្រៀបធៀប ឬការកាត់តួ។ ឧទាហរណ៍ 1/[n(n+1)] = 1/n − 1/(n+1)។ សរសេរបីគូដំបូង រួចកាត់តួជាប់គ្នា។'),
    'Sₙ = (1 − ½) + (½ − ⅓) + … = 1 − 1/(n+1) → 1',
    L('For powers or factorials, try the ratio test. If |aₙ₊₁/aₙ| tends to L below 1, the series converges absolutely. Above 1 it diverges. At 1 use another test. For 1/n! the ratio 1/(n+1) tends to zero.','ចំពោះស្វ័យគុណ ឬហ្វាក់តូរីយែល សាកតេស្តផលធៀប។ បើ |aₙ₊₁/aₙ| ខិតទៅ L តូចជាង 1 ស៊េរីរួមដាច់ខាត។ បើធំជាង 1 វាមិនរួមទេ។ បើស្មើ 1 ប្រើតេស្តផ្សេង។ ចំពោះ 1/n! ផលធៀប 1/(n+1) ខិតទៅសូន្យ។')],
   [L('Power series and Taylor polynomials','ស៊េរីស្វ័យគុណ និងពហុធាតាតេល័រ'),
    L('Let the ratio be a variable x. The geometric sum gives a power series for a function. Its first four terms form the degree-three Taylor polynomial of 1/(1 − x) at zero.','ឱ្យផលធៀបជាអថេរ x។ ផលបូកធរណីមាត្រផ្ដល់ស៊េរីស្វ័យគុណនៃអនុគមន៍។ បួនតួដំបូងជាពហុធាតាតេល័រដឺក្រេបីនៃ 1/(1 − x) ត្រង់សូន្យ។'),
    '1/(1 − x) = 1 + x + x² + x³ + …　(|x| &lt; 1)',
    L('At x = ½ the polynomial gives 1.875, just 0.125 below 2. The radius of convergence is 1. Check both endpoints. At 1 the sums grow, and at −1 they alternate between 1 and 0.','ពេល x = ½ ពហុធាតាផ្ដល់ 1.875 តិចជាង 2 ចំនួន 0.125។ កាំនៃភាពរួមស្មើ 1។ ពិនិត្យចុងទាំងពីរ។ ត្រង់ 1 ផលបូកកើន ហើយត្រង់ −1 វាឆ្លាស់រវាង 1 និង 0។')]
  ]
  return items.map(([title,lead,eq,ex])=>'<details><summary>'+title+'</summary><p>'+lead+'</p><div class="sqFormula">'+eq+'</div><p>'+ex+'</p></details>').join('')
 }
 function mount(root,level){
  const $s=s=>$(s,root),[heading,question,how,formula,worked,challenge,solution]=tutorials()[level]
  let mode=level,n=[4,4,8,16][level],d=3,r=.5,p=1.1,alt=false,timer
  const names=[L('Arithmetic','នព្វន្ត'),L('Geometric','ធរណីមាត្រ'),L('Harmonic','អាម៉ូនិក'),L('p-series','ស៊េរី p')]
  const button=(key,txt)=>'<button type="button" data-sq="'+key+'">'+txt+'</button>'
  const list=(arr,prefix,sel)=>arr.map((s,i)=>'<button type="button" data-sq="'+prefix+i+'" aria-pressed="'+(sel===i)+'">'+(prefix==='l'?rankIcon(i):prefix==='m'?glyph(sparks[i]):'')+s+'</button>').join('')
  const title=km?name(seriesRow).replace('និងស៊េរី','<span>និងស៊េរី</span>'):name(seriesRow).replace('and Series','<span>and Series</span>')
  // S_n = 1 - 2^(-n). The top of each column is its exact partial sum.
  const staircase=()=>{
   const x=n=>48+n*65,y=n=>36+160*2**(-n)
   const colors=['#38ffdc','#25dcfa','#5198ff','#9676ff','#d971ff','#ff87cc','#ff98ac']
   const steps=colors.map((c,i)=>{
    const n=i+1,a=x(n)-24,b=y(n),h=196-b,depth=Math.min(6,(b-36)*.58),id='sqPrism'+n
    return '<linearGradient id="'+id+'" x2="0" y2="100%"><stop stop-color="'+c+'" stop-opacity=".95"/><stop offset="1" stop-color="'+c+'" stop-opacity=".14"/></linearGradient>'+
     '<g class="sqPrism" style="--delay:'+i*90+'ms" stroke="'+c+'" stroke-width="1.2">'+
     '<rect x="'+a+'" y="'+b+'" width="48" height="'+h+'" fill="url(#'+id+')"/>'+
     '<path d="M'+(a+48)+' '+b+'l10 -'+depth+'v'+h+'l-10 '+depth+'Z" fill="'+c+'" fill-opacity=".32"/>'+
     '<path d="M'+a+' '+b+'l10 -'+depth+'h48l-10 '+depth+'Z" fill="'+c+'"/>'+
     '<path d="M'+a+' '+b+'h48" stroke="white" stroke-opacity=".8"/></g>'+
     '<text x="'+x(n)+'" y="222">'+n+'</text>'
   }).join('')
   const points=colors.map((_,i)=>x(i+1)+','+y(i+1)).join(' ')
   const label=L('Each column shows a partial sum. One half, three quarters, seven eighths and so on approach 1.','សសរនីមួយៗបង្ហាញផលបូកផ្នែក។ ១/២, ៣/៤, ៧/៨ និងបន្តបន្ទាប់ទៀត ខិតទៅរក ១។')
   return '<svg class="sqStairs" viewBox="0 0 580 236" role="img" aria-label="'+label+'" text-anchor="middle">'+
    '<path d="M48 76H540M48 116H540M48 156H540" fill="none" stroke="#9aadff" stroke-opacity=".3" stroke-dasharray="3 5"/>'+
    '<path d="M43 19L48 11L53 19M48 11V196H555L547 191M555 196L547 201" fill="none" stroke="#c8dfff" stroke-width="1.8"/>'+
    '<text x="23" y="203">0</text><text x="23" y="123">½</text><text x="23" y="43" fill="#ffda80">1</text><text x="555" y="222" font-style="italic">n</text>'+
    steps+'<path d="M48 36H555" stroke="#ffe28d" stroke-dasharray="7 6" stroke-width="2" opacity=".88"/>'+
    '<text x="164" y="24" class="sqLimit">Sₙ → 1</text>'+
    '<polyline points="'+points+'" class="sqTrace" fill="none" stroke="#ffdc76" stroke-width="3.4" pathLength="1"/>'+
    colors.map((_,i)=>'<circle class="sqDot" cx="'+x(i+1)+'" cy="'+y(i+1)+'" r="5.5" fill="#fff2a2" stroke="#563771" stroke-width="1.8" style="--delay:'+i*90+'ms"/>').join('')+
    ['½','¾','⅞'].map((f,i)=>'<text class="sqFraction" x="'+x(i+1)+'" y="'+(y(i+1)+38)+'">'+f+'</text>').join('')+'</svg>'
  }
  const equation='<div class="sqEquality" aria-label="'+L('The sum of one half, one quarter, one eighth and so on is one.','ផលបូកនៃ ១/២, ១/៤, ១/៨ និងបន្តបន្ទាប់ទៀត ស្មើនឹង ១។')+'" role="img"><span class="sqSum"><small>∞</small>∑<small>k = 1</small></span><span class="sqFrac">1<span>2<sup>k</sup></span></span> = ½ + ¼ + ⅛ + ⋯ <b>= 1</b></div>'
  root.innerHTML='<header><div><div class="sqTrail"><a href="#learn/math">← '+name(subjects[0])+'</a> <i>›</i> '+a('#learn/math/calculus-ii')+'</div><h1>'+title+'</h1>'+equation+'</div>'+staircase()+'</header>'+
   '<div class="sqRow" id="sqLevels">'+list(levels.map(v=>L(...v)),'l',level)+'</div>'+
   '<div class="sqDef"><div><i>a<sub>n</sub></i><div><b>'+L('Sequence','ស្វ៊ីត')+'</b>'+L('An ordered list. Read one term at position n.','បញ្ជីមានលំដាប់។ អានតួមួយនៅទីតាំង n។')+'<strong>2, 5, 8, 11, …</strong></div></div><div><i>S<sub>n</sub></i><div><b>'+L('Series','ស៊េរី')+'</b>'+L('Add the terms. Stop at n for a partial sum.','បូកតួទាំងឡាយ។ ឈប់ត្រឹមតួទី n ដើម្បីបានផលបូកផ្នែក។')+'<strong>S₄ = 2 + 5 + 8 + 11 = 26</strong></div></div></div>'+
   '<div class="sqIntro"><h2>'+heading+'</h2><p>'+question+'</p></div><div class="sqRow" id="sqModes">'+list(names,'m',mode)+'</div>'+
   '<section id="sqLab"><div class="sqPlot"><div class="sqNumbers" aria-live="off"></div><div id="sqChart"></div><p id="sqExpr"></p></div>'+
   '<div class="sqKnobs"><b id="sqRule"></b><div id="sqParams"></div><label for="sqN">'+L('Number of terms','ចំនួនតួ')+' · n (1–32)</label><div class="sqRow">'+button('less','−')+'<input id="sqN" type="number" inputmode="numeric" value="'+n+'" min="1" max="32">'+button('more','+')+button('play',L('▶ Play','▶ លេង'))+'</div><p id="sqExplain"></p>'+button('reset',glyph('M3 11A9 9 0 1 1 6 19M3 4V11H10')+L('Reset example','ចាប់ផ្ដើមឧទាហរណ៍ឡើងវិញ'))+'</div></section>'+
   '<details id="sqValues"><summary>'+L('See the numbers · rounded to 6 decimals','មើលតម្លៃ · បង្គត់ដល់ ៦ ខ្ទង់ក្រោយក្បៀស')+'</summary><div></div></details>'+
   '<article><h2>'+names[level]+' · '+L('Why it works','ហេតុផល')+'</h2><p>'+how+'</p><div class="sqFormula">'+formula+'</div><p>'+worked+'</p><b>'+L('Try it','សាកល្បង')+'</b><p>'+challenge+'</p><details><summary>'+L('Check your reasoning','ផ្ទៀងផ្ទាត់ការគិតរបស់អ្នក')+'</summary><p>'+solution+'</p></details></article>'+
   '<details><summary>'+L('How to read Σ and an infinite sum','របៀបអាន Σ និងផលបូកអនន្ត')+'</summary><p>'+L('Σ means add. In Σ from k = 1 to n, replace k by 1, 2, …, n in the rule. For example, Σ k from 1 to 4 gives 1 + 2 + 3 + 4 = 10.','Σ មានន័យថាបូក។ ក្នុង Σ ពី k = 1 ដល់ n ជំនួស k ដោយ 1, 2, …, n ក្នុងរូបមន្ត។ ឧទាហរណ៍ Σ k ពី 1 ដល់ 4 បាន 1 + 2 + 3 + 4 = 10។')+'</p><p>'+L('An infinite series converges to S if its partial sums get and stay as close to S as you wish. If no finite S works, it diverges. The chart stops at 32 terms. Use a proof to decide what happens beyond it.','ស៊េរីអនន្តរួមទៅ S បើផលបូកផ្នែកខិតទៅ ហើយនៅជិត S តាមកម្រិតដែលយើងចង់បាន។ បើគ្មាន S កំណត់បែបនេះទេ ស៊េរីមិនរួម។ ក្រាហ្វឈប់ត្រឹម 32 តួ។ ប្រើសម្រាយបញ្ជាក់ដើម្បីដឹងអ្វីកើតឡើងបន្ទាប់។')+'</p></details>'+
   connections()+'<section id="sqQuiz"></section><div class="sc">'+savedBtn(id)+actions(id,0)+'</div>'
  const ratios=[-.5,.5,.75,1,1.2],powers=[.5,1,1.1,1.5,2],steps=[-2,0,1,3,5]
  function params(){
   const values=[steps,ratios,[false,true],powers][mode]
   $s('#sqRule').textContent=['aₙ = 2 + (n − 1)d','aₙ = ½ × rⁿ⁻¹',alt?'aₙ = (−1)ⁿ⁻¹/n':'aₙ = 1/n','aₙ = 1/nᵖ'][mode]
   $s('#sqParams').innerHTML='<label>'+[L('Step','ផលសង')+' · d',L('Ratio','ផលធៀប')+' · r',L('Signs','សញ្ញា'),L('Exponent','និទស្សន្ត')+' · p'][mode]+'</label><div class="sqRow">'+list(mode===2?['+ + +','+ − +']:values,'v',values.indexOf([d,r,alt,p][mode]))+'</div>'
  }
  function draw(){
   let data=[],sum=0
   const count=Math.max(n,4)
   for(let k=1;k<=count;k++){
    const x=[2+(k-1)*d,.5*r**(k-1),(alt&&k%2===0?-1:1)/k,1/k**p][mode]
    sum+=x;data.push([k,x,sum])
   }
   const [,term,total]=data[n-1],limit=mode===1&&Math.abs(r)<1?.5/(1-r):mode===2&&alt?Math.LN2:null
   const values=data.flatMap(a=>a.slice(1)),lo=Math.min(0,...values),hi=Math.max(0,...values,limit||0)
   const width=$s('#sqChart').clientWidth<450?340:540
   const dx=(width-61)/count,X=k=>45+dx*(k-.5),Y=v=>199-(v-lo)*174/(hi-lo),zero=Y(0)
   const text=(x,y,s,c='#c8d9ee',anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="12" fill="'+c+'">'+s+'</text>'
   const line=(v,c,dash)=>'<path stroke="'+c+'" stroke-dasharray="'+dash+'" d="M42 '+Y(v)+'H'+(width-10)+'"/>'
   let svg='<defs><linearGradient id="sqMint" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#75ffe4"/><stop offset="1" stop-color="#00aaa9"/></linearGradient></defs>'
   for(let j=1;j<4;j++)svg+=line(lo+(hi-lo)*j/4,'#294360','3 5')
   svg+=line(0,'#91adbd','none')+text(37,zero+4,0,undefined,'end')
   for(const v of [hi,lo])if(Math.abs(Y(v)-zero)>16)svg+=line(v,'#345369','3 4')+text(37,Y(v)+4,+v.toPrecision(3),undefined,'end')
   if(limit!==null)svg+=line(limit,'#ff947d','6 4')+text(width-12,14,'S∞ ≈ '+fmt(limit),'#ffb19f','end')
   const w=Math.min(54,dx*.54),shown=data.slice(0,n)
   for(const [k,x] of shown){
    svg+='<rect x="'+(X(k)-w/2)+'" y="'+Math.min(zero,Y(x))+'" width="'+w+'" height="'+Math.abs(Y(x)-zero)+'" rx="2.5" fill="url(#sqMint)" opacity="'+(k===n?1:.72)+'"/>'
    if(k===n||((count<=8||k===1||k%Math.ceil(count/6)===0)&&(n-k)*dx>20))svg+=text(X(k),220,k)
   }
   svg+='<polyline fill="none" stroke="#ffd478" stroke-linejoin="round" stroke-width="2.7" points="'+shown.map(([k,x,y])=>X(k)+','+Y(y)).join(' ')+'"/>'
   svg+='<circle cx="'+X(n)+'" cy="'+Y(total)+'" r="10" fill="#ffba46" fill-opacity=".24"/>'
   for(const [k,x,y] of shown)svg+='<circle cx="'+X(k)+'" cy="'+Y(y)+'" r="'+(k===n?5:3.6)+'" fill="#ffe28b" stroke="#6d411a" stroke-width="1.2"/>'
   $s('.sqNumbers').innerHTML='<div><em aria-hidden="true"></em>'+L('Term','តួ')+' · a<sub>'+n+'</sub><b>'+fmt(term)+'</b></div><div><em aria-hidden="true"></em>'+L('Partial sum','ផលបូកផ្នែក')+' · S<sub>'+n+'</sub><b>'+fmt(total)+'</b></div>'
   $s('#sqChart').innerHTML='<svg aria-hidden="true" viewBox="0 0 '+width+' 230">'+svg+text(25,220,'n')+'</svg>'
   $s('#sqExpr').textContent=(n<=4?shown:[...shown.slice(0,2),null,shown[n-1]]).map(a=>!a?'…':a[1]<0?'('+fmt(a[1])+')':fmt(a[1])).join(' + ')+' ≈ '+fmt(total)
   $s('#sqExplain').textContent=[
    L('Each step changes the term by ','តួនីមួយៗប្រែប្រួលចំនួន ')+d+L('. The total changes by the new term.','។ ផលបូកប្រែប្រួលតាមតួថ្មី។'),
    limit===null?L('The terms do not approach zero. This series diverges.','តួមិនខិតទៅសូន្យទេ។ ស៊េរីនេះមិនរួមទេ។'):L('Distance from the limit','ចម្ងាយពីលីមីត')+' ≈ '+fmt(Math.abs(limit-total)),
    alt?L('Alternating sum · error ≤ ','ផលបូកឆ្លាស់សញ្ញា · កំហុស ≤ ')+'1/'+(n+1):L('The bars shrink but the sum has no finite limit.','កម្ពស់សសរថយចុះ ប៉ុន្តែផលបូកគ្មានលីមីតកំណត់។'),
    p>1?L('Tail bounds (rounded)','ព្រំដែនសំណល់ (បង្គត់)')+' · '+fmt((n+1)**(1-p)/(p-1))+' … '+fmt(n**(1-p)/(p-1)):L('p ≤ 1. The integral test proves divergence.','p ≤ 1។ តេស្តអាំងតេក្រាលបញ្ជាក់ថាមិនរួម។')
   ][mode]
   $s('#sqN').value=n
   $s('[data-sq=less]').disabled=n===1;$s('[data-sq=more]').disabled=n===32
   $s('#sqValues div').innerHTML='<table><thead><tr><th>n</th><th>aₙ</th><th>Sₙ</th></tr></thead><tbody>'+shown.map(row=>'<tr>'+row.map(x=>'<td>'+fmt(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
  }
  const stop=()=>{clearInterval(timer);timer=0;$s('[data-sq=play]').textContent=L('▶ Play','▶ លេង')}
  root.stop=stop
  $s('#sqN').onchange=e=>{stop();n=Math.max(1,Math.min(32,Math.round(+e.target.value)||1));draw()}
  root.onclick=e=>{
   const k=e.target.closest('[data-sq]')?.dataset.sq
   if(!k)return
   const index=Number(k.slice(1)),playing=!!timer
   stop()
   if(k.length===2&&k[0]==='l'){setLevel(index);if(index!==level){mount(root,index);$s('[data-sq="'+k+'"]').focus({preventScroll:true})}return}
   if(k.length===2&&k[0]==='m'){mode=index;all('#sqModes button',root).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));params()}
   if(k[0]==='v'){if(mode===0)d=steps[index];if(mode===1)r=ratios[index];if(mode===2)alt=!!index;if(mode===3)p=powers[index];params();$s('[data-sq="'+k+'"]').focus({preventScroll:true})}
   if(k==='reset'){
    mode=level;n=[4,4,8,16][level];d=3;r=.5;p=1.1;alt=false
    all('#sqModes button',root).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===mode)));params()
   }
   if(k==='more')n++;if(k==='less')n--
   if(k==='play'&&!playing){
    n=1;$s('[data-sq=play]').textContent=L('Ⅱ Pause','Ⅱ ផ្អាក')
    timer=setInterval(()=>{if(!root.isConnected||document.hidden)return stop();n++;draw();if(n>=32)stop()},740)
   }
   draw()
  }
  params();draw();quiz($s('#sqQuiz'),level)
 }
 function quiz(box,l){
  // Each row gives a prompt, a correct response, distractors and reasoning.
  const yes=L('Yes','បាទ/ចាស'),no=L('No','ទេ'),conv=L('Converges','រួម'),div=L('Diverges','មិនរួម'),unk=L('Inconclusive','មិនអាចសន្និដ្ឋាន')
  const q=[],put=(...x)=>q.push(x)
  if(l<2){
   for(let j=0;j<2;j++){
    const a=j+2,d=3-j,r=2+j,k=j+4,geo=l===1
    const terms=Array.from({length:k},(_,i)=>geo?a*r**i:a+d*i)
    const rule=geo?'aₙ = '+a+' × '+r+'ⁿ⁻¹':'aₙ = '+a+' + (n − 1) × '+d
    const start=(geo?L('Geometric','ធរណីមាត្រ'):L('Arithmetic','នព្វន្ត'))+' · '+terms.slice(0,3).join(', ')+', …',last=terms.at(-1),total=terms.reduce((x,y)=>x+y)
    put(start+(geo?'　r = ?':'　d = ?'),geo?r:d,terms[2],terms[1],geo?terms[1]+' ÷ '+a+' = '+r:terms[1]+' − '+a+' = '+d)
    put(rule+'　a'+['₄','₅'][j]+' = ?',last,total,terms[k-2],terms.join(', '))
    put(rule+'　S'+['₄','₅'][j]+' = ?',total,last,total-a,terms.join(' + ')+' = '+total)
   }
   if(!l){
    put('a₁ = 7, d = −2.　a₄ = ?',1,3,-1,'7, 5, 3, 1')
    put('S₆ = 28, a₇ = 8.　S₇ = ?',36,20,8,'S₇ = S₆ + a₇ = 28 + 8')
    put('S₅ = 35, S₄ = 26.　a₅ = ?',9,61,7,'a₅ = S₅ − S₄')
    put(L('How many steps from a₁ to a₁₀?','ពី a₁ ទៅ a₁₀ មានប៉ុន្មានជំហាន?'),9,10,11,'10 − 1 = 9')
   }else{
    put('½ + ¼ + ⅛ + … = ?',1,'⅞',2,'½ ÷ (1 − ½) = 1')
    put('1 − ½ + ¼ − ⅛ + … = ?','2/3',2,div,'1 ÷ (1 + ½) = 2/3')
    put('1 − 1 + 1 − 1 + …',div,'0','½','S₁ = 1, S₂ = 0, S₃ = 1, …')
    put('a₁ = 3, r = 1.　S₈ = ?',24,3,0,'8 × 3 = 24')
   }
  }else{
   for(const v of (l===2?[.5,1,2]:[.999,1.001,1.25]))put('Σ 1/nᵖ, n ≥ 1, p = '+v,v>1?conv:div,v>1?div:conv,unk,'p > 1 → '+conv+' · p ≤ 1 → '+div)
   if(l===2){
    put('aₙ → 0.　Σ aₙ ?',unk,conv,div,'Σ 1/n → ∞,　Σ 1/n² → π²/6')
    put('Σ n/(n+1), n ≥ 1',div,conv,unk,'n/(n+1) → 1 ≠ 0')
    put('Σ (−1)ⁿ/n, n ≥ 1',L('Conditionally convergent','រួមដោយមានលក្ខខណ្ឌ'),L('Absolutely convergent','រួមដាច់ខាត'),div,'1/n ↓ 0,　Σ |(−1)ⁿ/n| → ∞')
    put('Σ 1/[n(n+1)], n ≥ 1',1,2,div,'1/n − 1/(n+1)　→　Sₙ = 1 − 1/(n+1)')
    put('Σ 1/2ⁿ, n ≥ 1.　S∞ − S₅ = ?','1/32','1/64','1/16','1/64 ÷ (1 − ½) = 1/32')
    put('Σ (−1)ⁿ⁻¹/n, n ≥ 1.　|R₂₀| ≤ ?', '1/21','1/42','0',L('Use the first omitted magnitude.','ប្រើទំហំតួដែលរំលងដំបូង។'))
    put(L('Ratio test with limit 1','តេស្តផលធៀបដែលមានលីមីត 1'),unk,conv,div,'aₙ = 1/n, 1/n²　→　|aₙ₊₁/aₙ| → 1')
   }else{
    put('aₙ = n⁻ᵖ.　lim aₙ₊₁/aₙ = ?',1,0,'p','(n/(n+1))ᵖ → 1')
    put('p = 2, N = 20.　R₂₀ ≤ ?','1/20','1/21','1/400','∫₂₀^∞ x⁻² dx = 1/20')
    put('p = 3, N = 10.　R₁₀ ≤ ?','1/200','1/300','1/1000','10⁻²/2 = 1/200')
    put('p = 2.　1/N ≤ 0.001.　min N = ?',1000,100,10000,'1/0.001 = 1000')
    put(L('Uniform convergence on p ≥ 1.2?','តើរួមជាឯកសណ្ឋានលើ p ≥ 1.2 ទេ?'),yes,no,unk,'1/nᵖ ≤ 1/n^(1.2),　1.2 > 1')
    put(L('Uniform convergence on p > 1?','តើរួមជាឯកសណ្ឋានលើ p > 1 ទេ?'),no,yes,unk,'(N+1)^(1−p)/(p−1) → ∞　(p ↓ 1)')
    put(L('Can the first 32 terms alone prove convergence for an unknown rule?','បើមិនស្គាល់រូបមន្ត តើ 32 តួដំបូងអាចបញ្ជាក់ភាពរួមទេ?'),no,yes,'32',L('The same start could continue with 1/n or 1/n².','តួដើមដូចគ្នាអាចបន្តដោយ 1/n ឬ 1/n²។'))
   }
  }
  const key='nav.series.best.'+l
  let i=0,score=0
  function render(){
   const best=get(key,0)
   box.innerHTML='<strong>'+L('Quiz','តេស្ត')+' · '+L(...levels[l])+'　'+L('Best','ពិន្ទុល្អបំផុត')+' '+best+'/10</strong><div aria-live="polite"></div>'
   const pad=$('div',box)
   if(i===10){
    pad.innerHTML='<h2>'+L('Score','ពិន្ទុ')+' · '+score+'/10</h2><button>'+L('Try again','សាកម្ដងទៀត')+'</button>'
    $('button',pad).onclick=()=>{i=score=0;render()}
    return
   }
   const [prompt,ok,b,c,why]=q[i],opts=[ok,b,c]
   for(let k=2;k>0;k--){let j=Math.floor(Math.random()*(k+1));[opts[j],opts[k]]=[opts[k],opts[j]]}
   pad.innerHTML='<div class="sqTicks" aria-hidden="true">'+Array.from({length:10},(_,j)=>'<i class="'+(j<i?'sqPast':j===i?'sqCurrent':'')+'"></i>').join('')+'</div><h3>'+(i+1)+'/10　'+prompt+'</h3><div class="sqRow">'+opts.map(s=>'<button>'+s+'</button>').join('')+'</div><output></output>'
   all('button',pad).forEach((el,j)=>el.onclick=()=>{
    const good=opts[j]===ok
    if(good)score++
    else el.classList.add('sqMiss')
    all('button',pad).forEach((b,k)=>{b.disabled=true;if(opts[k]===ok)b.setAttribute('aria-pressed','true')})
    const out=$('output',pad)
    $('.sqCurrent',pad)?.classList.add('sqPast')
    out.innerHTML='<p><b>'+(good?L('Correct','ត្រឹមត្រូវ'):L('Answer','ចម្លើយ')+' · '+ok)+'</b>　'+why+'</p><button>'+(i===9?L('Show score','មើលពិន្ទុ'):L('Next','បន្ទាប់'))+' →</button>'
    if(i===9)save(key,Math.max(best,score))
    const next=$('button',out);next.focus({preventScroll:true});next.onclick=()=>{i++;render();$('button',box)?.focus({preventScroll:true})}
   })
  }
  render()
 }
 let previous=''
 return function(route,main){
  link(route)
  let panel=$('#sqPage')
  main.classList.toggle('sqOpen',route===id)
  if(route!==id){panel?.stop?.();panel?.remove();previous='';return}
  const lang=km?'km':'en',level=Math.min(3,Math.max(0,Math.trunc(+get('nav.level',1))||0))
  if(panel&&previous===lang)return
  panel?.stop?.();panel?.remove()
  panel=make('section','sqLesson');panel.lang=lang;panel.id='sqPage'
  $('#scBar').after(panel);mount(panel,level)
  if(!previous)scrollTo(0,0)
  previous=lang
 }
})()
