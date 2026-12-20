import fs from 'node:fs'
import {gameGuide} from './guide.mjs'
import vm from 'node:vm'
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')
export const js=['base','catalog','render','city','policies','meaning','civ-map','civ-model','atlas-relief','atlas-engine','machines','tech-landscape','tech-district','tech-lab','atlas-city','atlas-view','atlas-activities','civ-render','civ-game','challenges','app'].map(f=>read(f+'.js')).join('\n')
new vm.Script(js)
export const css=read('style.css')+read('civ.css')+read('atlas.css')+read('guide.css')+read('technology.css')
export function labs(t){
 return `<section id="futures" aria-labelledby="fxHeading"><div class="fxHead"><div>
 <span class="tag">SCC · 2026 — 2100</span><h2 id="fxHeading">${t('Design a future for Cambodia','រចនាអនាគតសម្រាប់កម្ពុជា')}</h2>
 <a id="cgLink" href="#future-game">${t('How to play Civilization 2100 →','របៀបលេងអរិយធម៌ ២១០០ →')}</a></div>
 <label>${t('Level','កម្រិត')}<select id="fxLevel"></select></label></div>
 <div id="fxTabs" role="navigation"></div>
 <h3 id="fxQuestion"></h3>${gameGuide(t)}<div id="fxSub" class="fxRow"></div>
 <div id="fxGate" hidden></div>
 <div id="fxPanel">
  <div class="fxVision">
   <div class="fxStage"><div id="ftEntry"><button type="button" data-open-tech>◇ ${t('Explore 11 future technologies','ស្វែងយល់ពីបច្ចេកវិទ្យាអនាគត ១១ ប្រភេទ')}</button></div><div id="civNav"></div><div id="atlasBar"></div><canvas tabindex="0" width="560" height="385"></canvas>
    <div id="civQuick"></div><div class="fxTools">
    <button data-camera="left" aria-label="${t('Rotate left','បង្វិលឆ្វេង')}">↶</button>
    <button data-camera="right" aria-label="${t('Rotate right','បង្វិលស្ដាំ')}">↷</button>
    <button data-camera="out" aria-label="${t('Zoom out','បង្រួម')}">−</button>
    <button data-camera="in" aria-label="${t('Zoom in','ពង្រីក')}">+</button>
    <button data-camera="center" aria-label="${t('Reset view','កំណត់ទិដ្ឋភាពឡើងវិញ')}">⌂</button>
    <button data-camera="pause"></button></div>
    <p id="fxHint"></p><div id="civTime"></div>
   </div>
   <div id="fxObservation" tabindex="-1"></div>
  </div>
  <div class="fxBench"><strong class="tag">${t('Classroom model · illustrative values','គំរូសិក្សា · តម្លៃសន្មត')}</strong><h3 id="fxTitle" tabindex="-1"></h3><p id="fxTip"></p><div id="fxInputs"></div><button type="button" class="fxJump" data-jump="fxObservation">${t('See results ↓','មើលលទ្ធផល ↓')}</button></div>
 </div>
 <div id="fxLabBook" hidden><h3>${t('Research notebook','សៀវភៅស្រាវជ្រាវ')}</h3>
 <p>${t('Keep snapshots during this visit. Download before leaving or changing language.','កត់ត្រាពេលនៅទីនេះ។ ទាញយកមុនចាកចេញ ឬប្ដូរភាសា។')}</p>
 <button id="fxSave">${t('Capture trial','កត់លទ្ធផល')}</button> <button disabled id="fxExport">${t('Export CSV','ទាញយក CSV')}</button><div id="fxTrials" aria-live="polite"></div></div>
 <div id="fxCheck"></div>
 <div class="fxRow"><button type="button" data-jump="fxTabs">${t('All six labs ↑','ពិសោធន៍ទាំងប្រាំមួយ ↑')}</button><button type="button" id="fxNext"></button></div>
 <details><summary>${t('How to read the models and evidence','របៀបអានគំរូ និងភស្តុតាង')}</summary>
 <p>${t('The classroom equations, future events, routes and scores are invented to test ideas. They do not predict Cambodian jobs, war, extinction or the best economic system. Compare one change at a time. Identify a missing assumption before drawing a conclusion.','សមីការ ព្រឹត្តិការណ៍អនាគត ផ្លូវ និងពិន្ទុសន្មតឡើងសម្រាប់តេស្តគំនិត។ វាមិនទស្សន៍ទាយការងារ សង្គ្រាម ការផុតពូជ ឬប្រព័ន្ធសេដ្ឋកិច្ចល្អបំផុតទេ។ ប្ដូរម្ដងមួយ។ ស្វែងរកសម្មតិកម្មខ្វះមុនសន្និដ្ឋាន។')}</p>
 <a href="https://www.worldbank.org/en/region/eap/publication/future-jobs">World Bank · Future Jobs ↗</a> · <a href="https://science.nasa.gov/mission/dart/">NASA · DART ↗</a> · <a href="https://internationalaisafetyreport.org/publication/2026-report-extended-summary-policymakers">International AI Safety Report ↗</a>
 </details><noscript>${t('Turn on JavaScript for the six interactive labs.','បើក JavaScript ដើម្បីប្រើពិសោធន៍ប្រាំមួយ។')}</noscript></section>`
}
