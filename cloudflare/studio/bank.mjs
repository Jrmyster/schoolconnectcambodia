// Three targeted exercises per model + the authored model challenge at Upper Secondary.
// Discrete items start with a zero-based index into the unshuffled choices.
// Numerical items start with one setting, two settings for B-A (>), or B/A (/).
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
export function attachQuestions(rows){
 const seen=new Map()
 const used=new Set()
 for(const file of ['questions.txt','numeric.txt']){
  for(const line of fs.readFileSync(new URL(file,import.meta.url),'utf8').trim().split(/\r?\n/)){
   const i=line.indexOf(' '),id=+line.slice(0,i),r=rows[id-1]
   assert(r&&r.id===id&&!used.has(id),'Missing or repeated lab '+id)
   used.add(id)
   assert.equal(file==='numeric.txt',!!r.controls,'Mode '+id)
   const q=line.slice(i+1).split('|')
   assert.equal(q.length,3,'Levels '+id)
   q.splice(1,0,r.task)
   r.study=q.map((raw,L)=>{
    const context=id+'.'+L
    let prompt=raw,mark=null
    if(L!==1){
     if(r.controls){
      const pos=raw.indexOf(' '),code=raw.slice(0,pos)
      prompt=raw.slice(pos+1)
      const ratio=code.includes('/'),points=code.split(/[>/]/).map(p=>p.split(',').map(Number))
      assert.equal(points.length,L?2:1,context)
      const calc=vm.runInNewContext(r.calculate.slice(5,-4))
      points.forEach(([x,y=0],j)=>{
       assert.equal(points[j].length,r.controls.length,context)
       points[j].forEach((v,k)=>{
        const c=r.controls[k],n=(v-c.min)/c.step
        assert(v>=c.min&&v<=c.max&&Math.abs(n-Math.round(n))<1e-6,'Invalid setting '+context+' '+v)
       })
       const [value]=calc(x,y)
       assert(Number.isFinite(value)&&!(ratio&&!j&&!value)&&!(id===145&&y>x)&&!([193,318].includes(id)&&value<0),context)
      })
      if(L)assert.notDeepEqual(points[0],points[1],context)
      mark={points,ratio}
     }else{
      mark=Number(raw[0])
      assert(/^[0-3]/.test(raw)&&r.choices[mark],context)
      prompt=raw.slice(1)
     }
     assert(prompt.includes('?')&&prompt===prompt.trim(),context)
    }
    const cut=L>=2?prompt.indexOf('?')+1:prompt.length
    const lead=prompt.slice(0,cut),note=prompt.slice(cut).trim()
    if(L>=2)assert(note.length>10,context)
    for(const s of [lead,note].filter(Boolean)){
     const key=s.toLowerCase().replace(/[\s\p{P}]+/gu,'')
     assert(!seen.has(key),'Repeated item '+context+' / '+seen.get(key)+' '+s)
     seen.set(key,context)
    }
    return {lead,note,mark}
   })
  }
 }
 assert.equal(used.size,rows.length)
 return rows
}
