// Native disclosure keeps the instructions available without covering the map.
export function gameGuide(t){
 const step=(n,heading,body)=>`<li><b><i aria-hidden="true">${n}</i>${heading}</b><p>${body}</p></li>`
 return `<details id="civGuide">
 <summary><span>${t('How to play','របៀបលេង')}</span><small id="civHint"></small></summary>
 <div class="cgBody">
 <p>${t('You lead Cambodia through 10 decisions from 2026 to 2100. Each decision changes a city, the economy and daily life. Can you reach your goal without leaving anyone behind?','អ្នកដឹកនាំកម្ពុជាពីឆ្នាំ ២០២៦ ដល់ ២១០០ ដោយធ្វើការសម្រេចចិត្ត ១០ ដង។ ការសម្រេចចិត្តនីមួយៗផ្លាស់ប្ដូរទីក្រុង សេដ្ឋកិច្ច និងជីវិតប្រចាំថ្ងៃ។ តើអ្នកអាចសម្រេចគោលដៅដោយមិនទុកនរណាម្នាក់ចោលបានទេ?')}</p>
 <ol>
 ${step(1,t('Choose a goal','ជ្រើសគោលដៅ'),t('In Play, find Your goal below the three choices. Choose Community, Discovery or Sustainability before your first decision. The goal sets which scores count toward your average.','ក្នុងផ្ទាំង «លេង» រក «គោលដៅ» នៅក្រោមជម្រើសទាំងបី។ ជ្រើសសហគមន៍ របកគំហើញ ឬចីរភាព មុនពេលសម្រេចចិត្តលើកដំបូង។ គោលដៅកំណត់ថាតើពិន្ទុណាខ្លះត្រូវយកមកគណនាមធ្យមភាគ។'))}
 ${step(2,t('Compare three responses','ប្រៀបធៀបជម្រើសបី'),t('Read the event and tap a response to preview it. ◆ shows the cost. + and − show which scores rise or fall. Use Before and After to compare the city. Try another response for free or choose Cancel to go back.','អានព្រឹត្តិការណ៍ ហើយចុចជម្រើសមួយដើម្បីមើលលទ្ធផលជាមុន។ ◆ បង្ហាញថ្លៃចំណាយ។ + និង − បង្ហាញពិន្ទុដែលកើន ឬថយ។ ចុច «មុន» និង «ក្រោយ» ដើម្បីប្រៀបធៀបទីក្រុង។ អ្នកអាចសាកជម្រើសផ្សេងដោយមិនអស់ថវិកា ឬចុច «បោះបង់» ដើម្បីត្រឡប់ក្រោយ។'))}
 ${step(3,t('Decide and advance','សម្រេចចិត្ត ហើយបន្ត'),t('Choose Adopt policy (Adopt on a phone) to spend the points and move to the next year shown. Check the new budget and read how a resident’s life changed. Undo takes back your last decision.','ចុច «អនុវត្តជម្រើស» ឬ «អនុវត្ត» លើទូរសព្ទ ដើម្បីចំណាយពិន្ទុ ហើយបន្តទៅឆ្នាំដែលបង្ហាញ។ ពិនិត្យថវិកាដែលនៅសល់ និងអានពីការផ្លាស់ប្ដូរជីវិតអ្នកស្រុក។ ចុច «ថយមួយវេន» ដើម្បីដកការសម្រេចចិត្តចុងក្រោយ។'))}
 </ol>
 <div class="cgGoal"><strong id="cgScore"></strong> <span id="cgRule"></span></div>
 <p id="cgExample"></p>
 <div class="fxRow"><button type="button" id="cgTry"></button><button type="button" id="cgClose">${t('Close guide','បិទការណែនាំ')}</button></div>
 <details class="cgMore"><summary><span>${t('Maps, history and city projects','ផែនទី ប្រវត្តិ និងគម្រោងក្រុង')}</span></summary>
 <div class="cgExplore">
 <p><b>${t('Explore the map','ស្វែងយល់ពីផែនទី')}</b> ${t('Tap a city name, then choose Expand. Drag to rotate, switch to Pan to move, or pinch to zoom. Viewpoints takes you to local landmarks. Map returns to Cambodia.','ចុចឈ្មោះក្រុង រួចចុច «ពង្រីក»។ អូសដើម្បីបង្វិល ចុច «ផ្លាស់ទី» ដើម្បីរំកិល ឬប្រើម្រាមដៃពីរដើម្បីពង្រីកនិងបង្រួម។ «ទិដ្ឋភាព» នាំអ្នកទៅទីតាំងសំខាន់ៗ។ «ផែនទី» នាំអ្នកត្រឡប់ទៅផែនទីកម្ពុជា។')}</p>
 <p><b>${t('Look back','មើលឡើងវិញ')}</b> ${t('History lets you revisit a year. Residents shows who benefited. Economy tracks production, jobs and buying power. Return to Play to continue.','«ប្រវត្តិ» អាចឱ្យអ្នកមើលឆ្នាំមុនៗ។ «អ្នកស្រុក» បង្ហាញថាអ្នកណាទទួលផល។ «សេដ្ឋកិច្ច» បង្ហាញផលិតកម្ម ការងារ និងអំណាចទិញ។ ត្រឡប់ទៅ «លេង» ដើម្បីបន្ត។')}</p>
 <p><b>${t('City projects','គម្រោងក្រុង')}</b> ${t('Try a separate challenge in each city. Tap a site to build or remove a project. Meet both targets in the dry season and monsoon using only the local budget.','សាកល្បងលំហាត់ដាច់ដោយឡែកក្នុងក្រុងនីមួយៗ។ ចុចទីតាំងដើម្បីសង់ ឬដកគម្រោង។ សម្រេចគោលដៅទាំងពីរនៅរដូវប្រាំង និងរដូវវស្សា ដោយប្រើតែថវិកាក្រុង។')}</p>
 </div>
 </details>
 </div></details>`
}
