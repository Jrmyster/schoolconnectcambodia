import fs from 'node:fs'
const read=name=>fs.readFileSync(new URL('./'+name,import.meta.url),'utf8')
const data=f=>JSON.parse(read(f+'.json'))
const table=(f,n,m)=>{const rows=read(f+'.txt').trim().split('\n').map(x=>x.split('|'));if(rows.length!==n||rows.some(t=>t.length!==m||t.some(s=>!s.trim())))throw Error(f+JSON.stringify(rows.filter(t=>t.length!==m).map(r=>r[0])));return rows}
const paths=data('paths'),cases=table('lessons',48,10),steps=data('steps'),directory=data('directory'),lenses=table('lenses',16,8),refs=data('sources')
if(paths.length!==48||steps.filter(Boolean).length!==269||new Set(cases.map(r=>r[0])).size!==48||directory.studio.length!==353||directory.legacy.length!==304||directory.videos.length!==383)throw Error('Index mismatch')
export const curriculum={paths,cases,steps,directory,lenses,refs}
export const style=read('style.css')
export const inquiry=read('inquiry.js')
export const corrections=read('correct.js').replace('/*EDITS*/',()=>JSON.stringify(data('corrections'))).replace('/*REFERENCES*/',()=>JSON.stringify(refs))
