import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')
const json=f=>JSON.parse(read(f+'.json'))
const names=['inter','plus-jakarta-sans','kantumruy-pro','noto-sans-khmer']
export const resources=Object.fromEntries([...names.map(n=>n+'.woff2'),'angkor.webp','riverside.webp','bastille.webp'].map(f=>[f,read(f+'.b64').trim()]))
resources['licenses.txt']=names.map(n=>read(n+'.LICENSE')).join('\n\n')
const cards=json('scenes'),subjects=json('../computing/subjects').subjects.map(([id,name,kh])=>[id.slice(7),name,kh])
const days=read('days.txt').trim().split('\n').map(s=>s.split('|'))
for(const row of days)assert(cards['#learn/'+row[0]]&&[7,9].includes(row.length),row[0])
const areas=Object.fromEntries(subjects.map(([id],i)=>[id,i]))
const entries=['course-a8','pic-185df898de','course-a13','pic-a720f95332','pic-827f96b253','pic-84fb9bda0a','pic-11983ab524','course-b22','course-c4','course-d1','angkor','course-d25','course-e15','course-e16','pic-a30e78b4e0',cards['#learn/future/smart-cities']]
for(let i=0;i<16;i++)cards['#learn/'+subjects[i][0]]=entries[i]
cards['#learn/history/the-khmer-empire']='angkor'
const paths=[...json('../progression/catalog0'),...json('../progression/catalog207')].map(r=>r[0].replace(/^\/#/,'#'))
const cats={A:12,L:8,T:3,B:2,G:6,S:11,D:14,C:1,H:10,P:1,M:0,E:7}
const routes=json('../studio/routes')
function index(path,defaultIndex){
 if(path.startsWith('#learn/'))return areas[path.split('/')[1]]
 if(/^@|^\/scc-study\/computing/.test(path))return 4
 if(/astronom|space|solar-system/.test(path))return 7
 if(/biolog|anatomy|genetic/.test(path))return 2
 if(/medicine|health|nutrition/.test(path))return 5
 if(/agriculture|farming/.test(path))return 13
 if(/programming|computer|technology|coding/.test(path))return 4
 if(/philosophy|logic-/.test(path))return 9
 return defaultIndex
}
const studio=json('../studio/data').map(({cat},i)=>index(routes[i][0],cats[cat]))
const extra=json('../progression/catalog207').slice(355-207).map((r,i)=>index(paths[i+355],JSON.parse(read('../progression/build.mjs').match(/const clusters=(\[.*?\])/)[1])[i]))
const pathIds=paths.map((s,i)=>i<307?index(s):i<355?Math.floor((i-307)/3):extra[i-355])
const specials=Object.fromEntries(paths.slice(307).map((p,i)=>[p,pathIds[i+307]]))
assert([...studio,...pathIds].every(i=>Number.isInteger(i)&&i>=0&&i<16))
const courseMap=new Map(json('../computing/subjects').topics.flat().map(r=>[r[0].slice(7),r.slice(0,3)]))
const rows=read('projects.txt').trim().split('\n').map(s=>s.split('|'))
assert.equal(rows.length,78)
const outlook=read("outlook.txt").trim().split("\n").map(s=>s.split("|"))
assert.equal(outlook.length,18)
outlook.forEach((r,i)=>assert.equal(r.length,i%3===2?2:4))
const plans=Array.from({length:6},(_,i)=>{
 const [path,...r]=rows.slice(13*i,13*i+13)
 assert(path.length===5&&path[4].startsWith('https://'))
 return [path,...[0,6].map(start=>{
  const pack=r.slice(start,start+6)
  assert.deepEqual(pack.map(p=>p.length),[5,2,2,9,2,6])
  const links=pack[0].pop().split(' ').map(key=>{assert(courseMap.has(key),key);return courseMap.get(key)})
  assert.equal(links.length,3)
  return [...pack,links]
 })]
})
const payload=JSON.stringify({outlook,plans,cards,subjects,days,studio,pathIds,specials,css:read('look.css')+'\n'+read('future.css')+'\n'+read('town.css')+'\n'+read('welcome.css')})
export const day=";(()=>{'use strict';\nif(window.sccCampus)return;window.sccCampus=true;\nconst {outlook,plans,cards,subjects,days,studio,pathIds,specials,css}="+payload+"\n"+['city.js','town-render.js','town-model.js','town.js','future.js','guide.js','welcome.js','experience.js'].map(read).join('\n')+"\n})()"
new vm.Script(day)
export const loadDay=";(()=>{if(document.getElementById('sccDayScript'))return;const s=document.createElement('script');s.id='sccDayScript';s.src='/scc-study/computing-day-v1.js';s.defer=true;document.head.append(s)})()"
