"""Insert the Chinese Room lesson into an exported School Connect Worker."""
from pathlib import Path as P
import re,sys,json
worker=P(sys.argv[1]).read_text()
src=re.search('^const navigation=(.*)$',worker,re.M)
s=json.loads(src[1])
def patch(old,new):
 global s
 assert s.count(old)==1,(s.count(old),old)
 s=s.replace(old,new)
patch('const rows=[...uni.rows,seriesRow,',"""const roomRow=['#learn/philosophy/chinese-room','The Chinese Room','បន្ទប់ភាសាចិន','Chinese room experiment John Searle artificial intelligence AI syntax semantics philosophy of mind Turing test thought experiment បន្ទប់ចិន បញ្ញាសិប្បនិម្មិត']
const rows=[...uni.rows,roomRow,seriesRow,""")
patch("flat.concat([...uni.rows,seriesRow", "flat.concat([...uni.rows,roomRow,seriesRow")
patch("topics[i].slice(1).flatMap(r=>r[0]==='#learn/math/calculus-ii'","topics[i].slice(1).flatMap(r=>r[0]==='#learn/philosophy/philosophy-of-mind'?[r[0],roomRow[0]]:r[0]==='#learn/math/calculus-ii'")
patch("function easy(){\n if(uni.lookup", "function easy(){\n if(route()===roomRow[0]){modal.close();return $('#crPage')?.simplify()}\n if(uni.lookup")
patch("function goQuiz(){\n if(uni.lookup", "function goQuiz(){\n if(route()===roomRow[0])return $('#crPage')?.quiz()\n if(uni.lookup")
patch('const container=uni.lookup.has(id)||id===seriesRow[0]', 'const container=id===roomRow[0]||uni.lookup.has(id)||id===seriesRow[0]')
patch('const syncSeries=(()=>{',P(__file__).with_name('chinese-room.js').read_text()+'\nconst syncSeries=(()=>{')
patch(' syncSeries(id,main)\n',' syncSeries(id,main)\n syncRoom(id,main)\n')
worker=worker[:src.start(1)]+json.dumps(s,ensure_ascii=False)+worker[src.end(1):]
assert "const asset=path+'-nav-r27.js'" in worker
worker=worker.replace("const asset=path+'-nav-r27.js'","const asset=path+'-nav-r28.js'").replace("p===asset||p===path+'-nav-r26.js'","p===asset||p===path+'-nav-r27.js'||p===path+'-nav-r26.js'")
P(sys.argv[2]).write_text(worker)
