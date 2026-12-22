"""Apply the 113 interactive lessons to the r28 SCC Worker export. Usage: python apply-extension-lessons.py input.mjs output.mjs"""
from pathlib import Path as P
import json,re,sys
worker=P(sys.argv[1]).read_text()
src=re.search('^const navigation=(.*)$',worker,re.M)
s=json.loads(src[1])
def patch(old,new):
 global s
 assert s.count(old)==1,(s.count(old),old)
 s=s.replace(old,new)
patch('const rows=[...uni.rows,roomRow,seriesRow,',P(__file__).with_name('extension-lessons.js').read_text()+'\nconst rows=[...ext.rows,...uni.rows,roomRow,seriesRow,')
patch('flat.concat([...uni.rows,roomRow,seriesRow','flat.concat([...ext.rows,...uni.rows,roomRow,seriesRow')
patch("const plan=i=>i===0?corePlan(i).concat(uni.order):i===1?corePlan(i).concat(uni.scienceOrder):corePlan(i)","""const baseLearningPath=i=>i===0?corePlan(i).concat(uni.order):i===1?corePlan(i).concat(uni.scienceOrder):corePlan(i)
const plan=i=>baseLearningPath(i).concat(ext.rows.filter(r=>r[0].startsWith(subjects[i][0]+'/')).map(r=>r[0]))""")
patch("function easy(){\n if(route()===roomRow","function easy(){\n if(ext.lookup.has(route())){modal.close();return $('#extPage')?.simplify()}\n if(route()===roomRow")
patch("function goQuiz(){\n if(route()===roomRow","function goQuiz(){\n if(ext.lookup.has(route()))return $('#extPage')?.quiz()\n if(route()===roomRow")
patch('const container=id===roomRow[0]||','const container=ext.lookup.has(id)||id===roomRow[0]||')
patch(' uni.sync(id,main)\n',' uni.sync(id,main)\n ext.sync(id,main)\n')
patch('...record(k).filter(i=>i!==id)].slice(0,80)','...record(k).filter(i=>i!==id)].slice(0,k==="nav.recent"?80:byId.size)')
worker=worker[:src.start(1)]+json.dumps(s,ensure_ascii=False)+worker[src.end(1):]
assert "const asset=path+'-nav-r28.js'" in worker and "p===asset||p===path+'-nav-r27.js'" in worker
worker=worker.replace("const asset=path+'-nav-r28.js'","const asset=path+'-nav-r29.js'").replace("p===asset||p===path+'-nav-r27.js'","p===asset||p===path+'-nav-r28.js'||p===path+'-nav-r27.js'")
P(sys.argv[2]).write_text(worker)
