import {life} from './time/assemble.mjs'
import {pathway,pathStyle} from './pathway/build.mjs'
import {feature,moneyData,moneyWorker} from '../money/build.mjs'
import {day,resources,loadDay} from '../day/build.mjs'
import {colors} from '../color/build.mjs'
import {progression,boot} from '../progression/build.mjs'
import {curriculum,style as knowledgeCSS,inquiry,corrections} from './knowledge/build.mjs'
import {studio,opener} from '../studio/build.mjs'
import fs from 'node:fs'
import vm from 'node:vm'
const read=f=>fs.readFileSync(f,'utf8')
const page=read('../../artifacts/chuy-sala/public/computing.html')
const pic=fs.readFileSync('../../artifacts/chuy-sala/public/computing.webp').toString('base64')
const addon=read("computing-link.js").replace("document.querySelector('main a[href=\"#learn/computing\"]')?.parentElement","document.querySelector('main .cxGrid a[href=\"#learn/computing\"]')?.parentElement")
const js=page.split('<script>')[1].split('</script>')[0]
const cs=vm.runInNewContext(js.slice(0,js.indexOf('// Orthographic'))+';courses.map((r,i)=>["@lesson-"+(i+1),...r[0].split("|"),r[1]])')
const bio=read('biology.js').replace('/*BIOSTYLE*/',()=>JSON.stringify(read('biology.css')))+ '\n;' + read('evolution.js').replace('/*STORY*/',()=>life).replace('/*EVOSTYLE*/',()=>JSON.stringify(read('evolution.css')))
new vm.Script(bio)
const chem=read('../chemistry/chemistry.js')
const listings=JSON.parse(chem.match(/^const directory=(.*)$/m)[1])
const [earthLoader,earth]=read('../geology/geology.js').split('// EARTH MODULE\n')
if(!earth)throw Error('Missing geology lab')
new vm.Script(earth)
const voices=JSON.parse(read('voices.json'))
if(voices.length!==140||new Set(voices.map(v=>v[0])).size!==140||voices.some(v=>v.length!==6||v.some(x=>!x)||!v.slice(4).every(x=>x.startsWith('https://'))))throw Error('Check the quote collection')
const systems=JSON.parse(read('voices-systems.json'))
if(!systems.length||systems.some(v=>v.length!==9||v.some(x=>!x)||!v.slice(4,6).every(x=>x.startsWith('https://'))))throw Error('Check systems quotes')
voices.push(...systems)
if(new Set(voices.map(v=>v[3])).size!==voices.length)throw Error('Repeated quotation')
const shelf=read('voices.js').replace('/*VOICES*/',()=>JSON.stringify(voices))
const goTop=read('return.js').replace('/*UPCSS*/',()=>JSON.stringify(read('return.css')))
const mathArt='\n;(()=>{\n'+read('atlas/figures.js')+'\n'+read('atlas/mount.js').replace('/*CONCEPTS*/',()=>read('atlas/concepts.json').trim()).replace('/*ATLAS_CSS*/',()=>JSON.stringify(read('atlas/atlas.css')))+'\n})()'
const sharedBar=read('gamebar-2b96d1926330.js')+'\n'+goTop+'\n'+read('legacy-links.js')+'\n'+corrections+'\n'+boot+'\n'+colors+'\n'+loadDay+mathArt
new vm.Script(sharedBar)
const nav=goTop+'\n'+read('navigation.js').replace('/*UNIVERSITY*/',()=>read('university.js').replace('/*SCIENCE_DATA*/',()=>read('science-data.js')).replace('/*STUDIO3D*/',()=>read('university-3d.js').replace('/*SCIENCE_HELPERS*/',()=>read('science-helpers.js')).replace('/*SCIENCE_CASES*/',()=>read('science-scenes.js')))).replace('/*REVOLUTION*/',()=>read('revolution.js').replace('/*REV_CSS*/',()=>JSON.stringify(read('revolution.css')))).replace('/*SERIES*/',()=>read('series/lesson.js')).replace('/*CURRICULUM*/',()=>JSON.stringify(curriculum)).replace('/*INQUIRY*/',()=>inquiry.replace('/*PATHWAY*/',()=>pathway)).replace('/*SHELF*/',()=>shelf).replace('/*INDEX*/',()=>read('subjects.json').trim()).replace('/*CS*/',()=>JSON.stringify(cs)).replace('/*CSS*/',()=>JSON.stringify(read('navigation.css')+'\n'+read('voices.css')+'\n'+knowledgeCSS+'\n'+pathStyle+'\n'+read('series/lesson.css')))
.replace('const labList=[',()=> 'const labList=[...'+JSON.stringify(listings)+',')+'\n'+chem+'\n'+read('../waterfall/waterfall.js')+'\n'+read('../footer/footer.js')+'\n'+earthLoader+'\n'+opener+'\n'+boot+'\n'+colors+'\n'+loadDay+"\n"+feature+"\n"+read("circuit-lab.js")
new vm.Script(nav)
const code=read('worker.template').replace("/*MONEY*/",()=>moneyWorker.replace("/*MONEY_DATA*/",()=>JSON.stringify(moneyData))).replace('/*CAMPUS*/',()=>JSON.stringify(day)).replace('/*ASSETS*/',()=>JSON.stringify(resources)).replace('/*LEVELS*/',()=>JSON.stringify(progression)).replace('/*BAR*/',()=>JSON.stringify(sharedBar)).replace('/*MARK*/',()=>JSON.stringify(read('school-mark.webp.b64').trim())).replace('/*HOMELOGO*/',()=>JSON.stringify(read('home-logo.webp.b64').trim())).replace('/*STUDIO*/',()=>JSON.stringify(studio)).replace('/*EARTH*/',()=>JSON.stringify(earth)).replace('/*BIO*/',()=>JSON.stringify(bio)).replace('/*BIOACTIVE*/',()=>String(process.argv.includes('--biology')||process.argv.includes('--live'))).replace('/*PAGE*/',()=>JSON.stringify(page)).replace('/*PIC*/',()=>JSON.stringify(pic)).replace('/*LINK*/',()=>JSON.stringify(addon)).replace('/*NAV*/',()=>JSON.stringify(nav)).replace('/*LIVE*/',()=>String(process.argv.includes('--live')))

// Keep an invalid candidate out of the deployable output, even when a subprocess fails.
import {execFileSync} from 'node:child_process'
const args=process.argv.includes('--live')?['--live']:[]
fs.rmSync('worker.mjs',{force:true})
try{
 fs.writeFileSync('worker.mjs',code)
 for(const check of ['verify.mjs','check-lessons.mjs','check-navigation.mjs','check-biology.mjs','university.spec.mjs'])execFileSync(process.execPath,[check,...args],{stdio:'inherit'})
}catch(err){fs.rmSync('worker.mjs',{force:true});throw err}
