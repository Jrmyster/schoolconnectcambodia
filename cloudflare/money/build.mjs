import {labs,js as labScript,css as labStyle} from './futures/build.mjs'
import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {scene} from './observatory.mjs'
const file=f=>new URL(f,import.meta.url)
const read=f=>fs.readFileSync(file(f),'utf8')
const root='/scc-study/computing-automation'
const poster=fs.readFileSync(file('poster.webp')).toString('base64')
const garden=fs.readFileSync(file('observatory.webp')).toString('base64')
const gardenSmall=fs.readFileSync(file('observatory-small.webp')).toString('base64')
const captions={en:read('en.vtt'),km:read('km.vtt')}
const filmCaps={en:read('film/en-v2.vtt'),km:read('film/km-v2.vtt')}
const filmPoster=fs.readFileSync(file('film/atelier.webp')).toString('base64')
const deflationCaps={en:read('deflation/en-v3.vtt'),km:read('deflation/km-v3.vtt')}
const deflationPoster=fs.readFileSync(file('deflation/poster.webp')).toString('base64')
const spokenCaps={en:read('narration/en-v4.vtt'),km:read('narration/km-v4.vtt')}
const client=read('lesson.js')
new vm.Script(client)
export const feature=read('feature.js')
function page(lang){
 const km=lang==='km'
 const t=(e,k)=>km?k:e
 const subs=spokenCaps[lang].trim().split(/\n\n+/).slice(1).map(s=>s.split('\n').slice(1).join(' '))
 assert.equal(subs.length,km?40:75)
 const starts=Array.from(spokenCaps[lang].matchAll(/^00:(\d{2}):(\d{2}\.\d+) -->/gm),m=>60*Number(m[1])+Number(m[2]))
 const chapters=[
  [0,t('Machines take over','ម៉ាស៊ីនធ្វើការជំនួសមនុស្ស')],
  [49.3,t('What is deflation?','តើបរិត្តផរណាជាអ្វី?')],
  [79,t('What wages can buy','អំណាចទិញនៃប្រាក់ឈ្នួល')],
  [130.2,t('Debt and falling demand','បំណុល និងការធ្លាក់ចុះនៃតម្រូវការ')],
  [197.4,t('How society responds','តើសង្គមឆ្លើយតបដូចម្តេច?')],
  [262.6,t('Close the budget gap','បំពេញប្រាក់ដែលខ្វះ')]
 ]
 assert.equal(starts.length,subs.length)
 assert(chapters.every(([time])=>starts.includes(time)))
 const title=t('Automation, wages and the future of money','ស្វ័យប្រវត្តិកម្ម ប្រាក់ឈ្នួល និងអនាគតនៃប្រាក់')
 const back=t('Future Technologies & Civilization','បច្ចេកវិទ្យាអនាគត និងអរិយធម៌')
 return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
 <title>${title} · School Connect Cambodia</title><meta name="theme-color" content="#06242c"><style>${read('lesson.css')}${read('observatory.css')}${labStyle}${read('film.css')}</style></head>
 <body id="top">${scene(root)}<nav><a href="/#home"><img alt="" width="57" height="55" src="/scc-study/computing-logo-b75614ea.webp">School Connect Cambodia</a>
 <button hidden id="ambience" type="button"><svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path class="stop" d="M4 3H8V17H4ZM12 3H16V17H12Z"/><path class="play" d="M5 2L18 10L5 18Z"/></svg><span></span></button>
 <a class="pill" lang="${t('km','en')}" href="?lang=${t('km','en')}">${t('ខ្មែរ','English')}</a></nav>
 <main><header><a href="/#learn/future">← ${back}</a>
 <h1>${title.replace(t('the future of money','អនាគតនៃប្រាក់'),'<em>$&</em>')}</h1><p>${t('Machines do most of the work. Prices keep falling. What happens to a town when weekly wages fall even faster?', 'ម៉ាស៊ីនធ្វើការងារភាគច្រើន។ តម្លៃបន្តធ្លាក់ចុះ។ តើនឹងមានអ្វីកើតឡើងក្នុងក្រុងមួយ បើប្រាក់ឈ្នួលប្រចាំសប្ដាហ៍ធ្លាក់ចុះលឿនជាងនេះទៀត?')}</p><a class="fxStart" href="#future-city">${t('Explore six future labs ↓','ស្វែងយល់ពីពិសោធន៍អនាគតទាំងប្រាំមួយ ↓')}</a></header>
 <div class="grid"><figure><video width="1280" height="720" playsinline controls preload="none" poster="${root}-v3.webp" aria-label="${title}" src="${root}-v4.mp4">
 <track kind="captions" label="English" srclang="en" src="${root}-en-v4.vtt">
 <track kind="captions" label="ខ្មែរ" srclang="km" src="${root}-km-v4.vtt"></video>
 <div id="capArea" hidden><div id="reading"></div><div id="capSpace" aria-hidden="true"></div></div>
 <figcaption>${t('4 min 36 sec · AI narration in English · Fictional scenario in Cambodia','៤ នាទី ៣៦ វិនាទី · សំឡេង AI ជាភាសាអង់គ្លេស · សេណារីយ៉ូសន្មតនៅកម្ពុជា')}</figcaption>
 <div class="meta"><label for="cc">${t('Captions','អក្សររត់')}</label><select id="cc"><option value="en" ${km?'':'selected'}>English</option><option value="km" ${km?'selected':''}>ខ្មែរ</option><option value="off">${t('Off','បិទ')}</option></select>
 <a href="${root}-v4.mp4" download="Automation-and-Deflation.mp4">${t('Download video','ទាញយកវីដេអូ')} (9.92 MB)</a>
 <a id="capFile" href="${root}-${lang}-v4.vtt" download="Automation-and-Deflation.${lang}.vtt">${t('Captions file','ឯកសារអក្សររត់')}</a></div>
 <details id="text"><summary>${t('Read the transcript','អានអត្ថបទវីដេអូ')}</summary>
 ${chapters.map(([time,name],i)=>'<h3>'+name+'</h3><p>'+subs.filter((s,j)=>starts[j]>=time&&starts[j]<(chapters[i+1]?.[0]??Infinity)).join(' ')+'</p>').join('')}</details></figure>
 <aside class="filmGuide"><span class="tag">${t('Video chapters','ផ្នែកនៃវីដេអូ')}</span>
 <h2>${t('Automation and deflation','ស្វ័យប្រវត្តិកម្ម និងបរិត្តផរណា')}</h2>
 <p>${t('Follow Dara from a robotic warehouse to a town meeting. Who can still afford what the machines produce?', 'តាមដានដារាពីឃ្លាំងប្រើរ៉ូបូតទៅកិច្ចប្រជុំសហគមន៍។ តើនរណានៅតែអាចទិញទំនិញដែលម៉ាស៊ីនផលិត?')}</p>
 <div class="cuts">${chapters.map(([time,name])=>'<button type="button" data-chapter="'+time+'"><span>'+Math.floor(time/60)+':'+String(Math.floor(time%60)).padStart(2,'0')+'</span>'+name+'</button>').join('')}</div>
 <a class="pill cta" href="#budget">${t('Try Dara’s budget ↓','សាកគណនាថវិការបស់ដារា ↓')}</a></aside></div>
 <section id="budget">
 <span class="tag">${t('Film challenge · One week in riel','លំហាត់ពីវីដេអូ · ប្រាក់រៀលក្នុងមួយសប្ដាហ៍')}</span>
 <h2>${t('Can Dara cover both bills?','តើដារាអាចបង់ចំណាយទាំងពីរបានទេ?')}</h2>
 <div class="budgetGrid">
 <div><p>${t('A basket of goods and services fell from 200,000 to 150,000 riel. Dara’s weekly pay fell from 400,000 to 200,000. Her loan payment stayed at 100,000.', 'ទំនិញ និងសេវាមួយកញ្ចប់ចុះពី ២០០ ០០០ មក ១៥០ ០០០ រៀល។ ប្រាក់ឈ្នួលប្រចាំសប្ដាហ៍របស់ដារាថយពី ៤០០ ០០០ មក ២០០ ០០០ រៀល។ នាងនៅតែត្រូវសងកម្ចី ១០០ ០០០ រៀល។')}</p>
 <h3>${t('How much extra does she need?', 'តើនាងខ្វះប្រាក់ប៉ុន្មាន?')}</h3>
 <div class="row" id="gapChoices">${[25000,50000,100000].map(n=>'<button type="button" aria-pressed="false" data-gap="'+n+'">'+n.toLocaleString('en-US')+' ៛</button>').join('')}</div>
 <p role="status" id="gapResult"></p></div>
 <div class="ledger">
 <h3>${t('Try a community response','សាកវិធីដោះស្រាយរបស់សហគមន៍')}</h3>
 <div class="row" id="policies">${[t('No change','នៅដដែល'),t('Dividend','ភាគលាភ'),t('Protect pay','រក្សាប្រាក់ឈ្នួល'),t('Extend loan','ពន្យារកម្ចី')].map((title,i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+title+'</button>').join('')}</div>
 <div id="outcome" role="status" aria-atomic="true"></div></div></div>
 <details><summary>${t('How did pay fall by half?', 'ហេតុអ្វីប្រាក់ឈ្នួលធ្លាក់ពាក់កណ្ដាល?')}</summary>
 <p>${t('Dara’s hourly rate falls 20%, from 10,000 to 8,000 riel. Her hours also fall, from 40 to 25. Multiply the two. The old week paid 400,000 riel and the new week pays 200,000. Before the loan payment, she can buy 1⅓ baskets instead of 2. Her buying power falls by a third.', 'ប្រាក់ឈ្នួលក្នុងមួយម៉ោងធ្លាក់ ២០% ពី ១០ ០០០ មក ៨ ០០០ រៀល។ ម៉ោងធ្វើការថយពី ៤០ មក ២៥។ គុណម៉ោងនឹងប្រាក់ឈ្នួលក្នុងមួយម៉ោង។ ប្រាក់ឈ្នួលប្រចាំសប្ដាហ៍ថយពី ៤០០ ០០០ មក ២០០ ០០០ រៀល។ មុនបង់សងកម្ចី នាងទិញបានមួយកញ្ចប់និងមួយភាគបី ជំនួសពីរកញ្ចប់។ អំណាចទិញធ្លាក់មួយភាគបី។')}</p></details>
 <p class="meta">${t('Illustrative amounts. A price drop in one industry alone does not establish economy-wide deflation.', 'តួលេខសន្មត។ ការចុះថ្លៃក្នុងវិស័យតែមួយមិនគ្រប់គ្រាន់ដើម្បីបញ្ជាក់ថាមានបរិត្តផរណាទូទាំងសេដ្ឋកិច្ចទេ។')}
 <a href="https://www.bankofengland.co.uk/explainers/what-is-deflation">${t('Bank of England · Deflation','ធនាគារអង់គ្លេស · បរិត្តផរណា')} ↗</a>
 <a href="https://www.imf.org/en/Blogs/Articles/2021/11/18/sharing-the-gains-of-automation-the-role-of-fiscal-policy">${t('IMF · Sharing the gains','IMF · ការចែករំលែកផលប្រយោជន៍')} ↗</a></p>
 </section>
 <section id="try"><div class="grid"><div><span class="tag">${t('Another example · Clothing','ឧទាហរណ៍ផ្សេងទៀត · សម្លៀកបំពាក់')}</span>
 <h2>${t('How many shirts can one day’s pay buy?','តើប្រាក់ឈ្នួលមួយថ្ងៃទិញអាវបានប៉ុន្មាន?')}</h2>
 <p>${t('Start with 60,000 riel a day and a 10,000 riel shirt. Pick a scenario or enter your own amounts.', 'ចាប់ផ្ដើមជាមួយប្រាក់ឈ្នួល ៦០ ០០០ រៀលក្នុងមួយថ្ងៃ និងអាវតម្លៃ ១០ ០០០ រៀល។ ជ្រើសរើសស្ថានភាព ឬបញ្ចូលចំនួនទឹកប្រាក់ដោយខ្លួនឯង។')}</p>
 <div class="row" id="presets">${[t('Before','ពីមុន'),t('Cut shifts','កាត់វេន'),t('Share savings','ចែកផលសន្សំ'),t('Keep pay','រក្សាប្រាក់ឈ្នួល')].map((s,i)=>'<button aria-pressed="'+(i===1)+'">'+s+'</button>').join('')}</div>
 <div class="fields">${[t('Daily pay','ប្រាក់ឈ្នួល'),t('Extra income','ចំណូលបន្ថែម'),t('Shirt price','តម្លៃអាវ')].map((s,i)=>'<label>'+s+'<input inputmode="numeric" type="number" min="'+(i===2?1:0)+'" step="1" max="999999999" required value="'+[30000,0,7500][i]+'"></label>').join('')}</div>
 </div><output aria-live="polite" aria-atomic="true"><b id="answer"></b><div id="shirts" aria-hidden="true"></div><div id="math"></div><p id="compare"></p></output></div>
 <p class="meta">${t('We spend all available income on shirts to compare buying power. A real household also needs food, housing and transport. These figures are invented, not a wage survey.', 'យើងប្រើចំណូលទាំងអស់ទិញអាវដើម្បីប្រៀបធៀបអំណាចទិញ។ គ្រួសារពិតក៏ត្រូវការអាហារ ផ្ទះ និងការធ្វើដំណើរ។ តួលេខទាំងនេះគឺសន្មតឡើងសម្រាប់មេរៀន។')}</p>
 <div id="priceTask"><span class="tag">${t('Shirt price challenge','លំហាត់តម្លៃអាវ')}</span>
 <h3>${t('Dara has 30,000 riel. What’s the highest price she can pay per shirt and still buy six?', 'ដារាមាន ៣០ ០០០ រៀល។ តើអាវមួយអាចមានតម្លៃខ្ពស់បំផុតប៉ុន្មាន បើនាងចង់ទិញអាវ ៦?')}</h3>
 <div class="row">${[4500,5000,6000].map(n=>'<button type="button" data-price="'+n+'" aria-pressed="false">'+n.toLocaleString('en-US')+t(' riel',' រៀល')+'</button>').join('')}</div>
 <p id="priceFeedback" role="status"></p></div></section>
 <div class="read"><article><span class="tag">01 · ${t('The hypothesis','សម្មតិកម្ម')}</span><h2>${t('Can very cheap labor shrink demand?','តើកម្លាំងពលកម្មថោកខ្លាំងអាចធ្វើឱ្យតម្រូវការថយចុះទេ?')}</h2>
 <p>${t('Once installed, a cutter can process another batch with little human time. The factory still pays for machines, fabric, power and repairs. Competition can push some savings into lower prices. Owners might keep the rest as profit.', 'បន្ទាប់ពីដំឡើងរួច ម៉ាស៊ីនអាចកាត់ក្រណាត់មួយបាច់ទៀតដោយប្រើពេលវេលាមនុស្សតិច។ រោងចក្រនៅតែចំណាយលើម៉ាស៊ីន ក្រណាត់ អគ្គិសនី និងការជួសជុល។ ការប្រកួតប្រជែងអាចធ្វើឱ្យតម្លៃចុះថោក ហើយម្ចាស់អាចរក្សាប្រាក់ដែលសន្សំបានមួយចំណែកជាប្រាក់ចំណេញ។')}</p>
 <p>${t('If many workers lose hours and those gains stay with a few owners who spend less of them, total spending can fall. Stock piles up, shops order less and factories may cut shifts again. New work, investment, shared profits or public services can change this outcome.', 'បើកម្មករជាច្រើនបាត់បង់ម៉ោងការងារ ហើយផលចំណេញប្រមូលផ្ដុំនៅម្ចាស់តិចតួចដែលចំណាយតែបន្តិច ការចំណាយសរុបអាចធ្លាក់ចុះ។ ស្តុកកើនឡើង ហាងបញ្ជាទិញតិច ហើយរោងចក្រអាចកាត់វេនទៀត។ ការងារថ្មី ការវិនិយោគ ការចែកប្រាក់ចំណេញ ឬសេវាសាធារណៈអាចផ្លាស់ប្ដូរលទ្ធផលនេះ។')}</p></article>
 <article><span class="tag">02 · ${t('Evidence','ភស្តុតាង')}</span><h2>${t('Is money collapsing worldwide?','តើប្រព័ន្ធរូបិយវត្ថុកំពុងដួលរលំទូទាំងពិភពលោកឬ?')}</h2>
 <p>${t('The evidence here does not support that conclusion. From 2018 to 2022, the World Bank estimates industrial robots displaced 1.4 million lower-skilled formal workers and created about 2 million skilled formal jobs in Indonesia, Malaysia, the Philippines, Thailand and Viet Nam. Cambodia was outside this study.', 'ភស្តុតាងនេះមិនគាំទ្រសេចក្ដីសន្និដ្ឋាននោះទេ។ តាមការប៉ាន់ស្មានរបស់ធនាគារពិភពលោក ពីឆ្នាំ ២០១៨ ដល់ ២០២២ រ៉ូបូតឧស្សាហកម្មបានជំនួសកម្មករជំនាញទាប ១,៤ លាននាក់ និងបង្កើតការងារជំនាញប្រហែល ២ លានកន្លែងក្នុងវិស័យផ្លូវការនៅឥណ្ឌូណេស៊ី ម៉ាឡេស៊ី ហ្វីលីពីន ថៃ និងវៀតណាម។ ការសិក្សានេះមិនរាប់បញ្ចូលកម្ពុជាទេ។')}</p>
 <p>${t('A new job may go to someone else. To test the wage story, track hours, household income and prices. To test a breakdown of money, ask whether people can still price goods, pay each other and save in their currency.', 'ការងារថ្មីអាចបានទៅមនុស្សផ្សេង។ ដើម្បីសិក្សាប្រាក់ឈ្នួល ត្រូវតាមដានម៉ោងការងារ ចំណូលគ្រួសារ និងតម្លៃ។ ដើម្បីពិនិត្យថាតើប្រព័ន្ធប្រាក់បាត់បង់មុខងារឬទេ សូមសួរថាតើមនុស្សនៅអាចកំណត់តម្លៃ ទូទាត់ និងសន្សំជារូបិយប័ណ្ណរបស់ពួកគេបានដែរឬទេ។')}</p>
 <a href="https://www.worldbank.org/en/news/feature/2025/08/05/how-new-technologies-are-reshaping-work-in-east-asia-and-pacific">${t('World Bank · Robots and work','ធនាគារពិភពលោក · រ៉ូបូត និងការងារ')} ↗</a><br><a href="https://www.bankofengland.co.uk/explainers/what-is-money">${t('Bank of England · What is money?','ធនាគារអង់គ្លេស · តើប្រាក់ជាអ្វី?')} ↗</a></article></div>
 <section class="future"><span class="tag">03 · ${t('Thought experiment','ពិសោធន៍តាមការស្រមៃ')}</span>
 <h2>${t('What if the cost of human labor approached zero?','ចុះបើថ្លៃពលកម្មមនុស្សជិតស្មើសូន្យ?')}</h2>
 <p>${t('Imagine the same change spreading from clothing to farms, transport and shops around the world. Machines produce more, yet most families still need wages to pay for food and rent. If wages vanish and no other income replaces them, even very cheap goods can sit unsold. A family with zero income and no savings cannot afford even a 100 riel shirt.', 'ស្រមៃថាការផ្លាស់ប្ដូរដូចគ្នានេះរាលដាលពីវិស័យកាត់ដេរទៅកសិកម្ម ការដឹកជញ្ជូន និងហាងទំនិញជុំវិញពិភពលោក។ ម៉ាស៊ីនផលិតបានកាន់តែច្រើន តែគ្រួសារភាគច្រើននៅតែពឹងលើប្រាក់ឈ្នួលដើម្បីទិញអាហារ និងបង់ថ្លៃផ្ទះ។ បើបាត់បង់ប្រាក់ឈ្នួល ហើយគ្មានចំណូលផ្សេងមកជំនួស សូម្បីតែទំនិញថោកក៏អាចលក់មិនដាច់។ គ្រួសារដែលគ្មានចំណូល និងគ្មានប្រាក់សន្សំ សូម្បីតែអាវតម្លៃ ១០០ រៀលក៏មិនអាចទិញបានដែរ។')}</p>
 <p>${t('In that scenario, relying on wages to distribute goods breaks down. One community might pay everyone a share of machine earnings. Another might provide essentials directly, as a school does with free textbooks. Both could still use money for scarce things like land. Try setting pay to zero and a shirt to 100 riel, then add a dividend. What changed?', 'ក្នុងស្ថានភាពនេះ ការពឹងផ្អែកលើប្រាក់ឈ្នួលដើម្បីចែកចាយទំនិញលែងដំណើរការ។ សហគមន៍មួយអាចចែកចំណូលពីម៉ាស៊ីនដល់មនុស្សគ្រប់គ្នា។ សហគមន៍មួយទៀតអាចផ្ដល់របស់ចាំបាច់ដោយផ្ទាល់ ដូចសាលាផ្ដល់សៀវភៅសិក្សាឥតគិតថ្លៃ។ សហគមន៍ទាំងពីរនៅតែអាចប្រើប្រាក់សម្រាប់របស់កម្រ ដូចជាដី។ សាកដាក់ប្រាក់ឈ្នួលស្មើសូន្យ និងតម្លៃអាវ ១០០ រៀល រួចបន្ថែមចំណែកចំណូល។ តើមានអ្វីប្រែប្រួល?')}</p>
 <a href="#try" id="zero">${t('Test a world without wages ↑','សាកល្បងពិភពលោកគ្មានប្រាក់ឈ្នួល ↑')}</a></section>
 <section id="quiz"><span class="tag">${t('Check your idea','សាកល្បងចំណេះដឹង')}</span><h2>${t('What would restore the original buying power?','តើធ្វើដូចម្តេចទើបអំណាចទិញត្រឡប់ដូចដើម?')}</h2>
 <p>${t('With pay of 30,000 riel and shirts at 7,500 each, how much extra income buys exactly six shirts?', 'បើប្រាក់ឈ្នួល ៣០ ០០០ រៀល ហើយអាវមួយតម្លៃ ៧ ៥០០ រៀល តើត្រូវការចំណូលបន្ថែមប៉ុន្មានដើម្បីទិញអាវបាន ៦ ល្មម?')}</p>
 <div class="row">${['7,500','15,000','30,000'].map(s=>'<button aria-pressed="false">'+s+' ៛</button>').join('')}</div><p role="status" id="feedback"></p>
 <p>${t('Discuss in class. If the workers owned the machines together, how might they divide the savings between lower prices, shorter hours and higher pay?', 'ពិភាក្សាក្នុងថ្នាក់។ បើកម្មករជាម្ចាស់ម៉ាស៊ីនរួមគ្នា តើពួកគេអាចចែកផលសន្សំរវាងការបញ្ចុះតម្លៃ ការកាត់បន្ថយម៉ោងការងារ និងការដំឡើងប្រាក់ឈ្នួលយ៉ាងដូចម្តេច?')}</p></section>
 ${labs(t)}
 <p class="row"><a class="pill" href="https://bfiworldgame.com/" target="_blank" rel="noopener noreferrer">${t('Explore BFI World Game','ស្វែងយល់ពី BFI World Game')} <span aria-hidden="true">↗</span></a><span class="meta">bfiworldgame.com · ${t('Opens in a new tab','បើកក្នុងផ្ទាំងថ្មី')}</span></p>
 </main><footer><a href="/#learn/future">← ${back}</a><a href="/#learn/future/post-scarcity-economics">${t('Post-Scarcity Economics','សេដ្ឋកិច្ចក្រោយភាពខ្វះខាត')} →</a><a class="pill" href="#top">↑ ${t('Top','ខាងលើ')}</a></footer>
 <script>${client}</script><script src="${root}-next-v1.js"></script></body></html>`
}
export const moneyData={spokenCaps,deflationCaps,deflationPoster,labScript,filmCaps,filmPoster,poster,garden,gardenSmall,captions,en:page('en'),km:page('km')}
export const moneyWorker=read('serve.js')
