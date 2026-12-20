import numpy as np,wave,json,re,math
from pathlib import Path
rows=json.loads(Path('../cloudflare/money/deflation/timing.json').read_text())
lines=Path('lines.txt').read_text().splitlines()
def stamp(v):return f'00:{v//600:02}:{v//10%60:02}.{v%10}00'
def cue(a,b,line):return stamp(a)+' --> '+stamp(b)+'\n'+line+'\n\n'
S=24000
en=km='WEBVTT\n\n'
lead=[2]*40
lead[0]=4
trails=[2,5,2,3,2,4,2,5,3,5,2,6,2,4,1,6,43,2,6,2,6,1,4,1,4,2,5,2,5,3,4,5,1,5,3,6,3,6,3,16]
translations={12:'បើប្រាក់ឈ្នួលនៅដដែល អ្នកនឹងទិញបានច្រើនជាងមុន។ នៅចាំបាវអង្ករទាំងនោះទេ? ដារាធ្លាប់ជាអ្នកវេចខ្ចប់វា។',29:'នៅកិច្ចប្រជុំសហគមន៍ កម្មករសុំកាត់ម៉ោងការងារដោយរក្សាប្រាក់ឈ្នួល។ ម្ចាស់អាជីវកម្មថា «ប៉ុន្តែការលក់របស់យើងកំពុងធ្លាក់ចុះ»។',25:'តើអ្នកបានកត់សម្គាល់អ្វីខ្លះ? ដំបូងតម្លៃធ្លាក់ដោយសារបច្ចេកវិទ្យាកាន់តែប្រសើរ។ ឥឡូវតម្លៃធ្លាក់ដោយសារមនុស្សតិចពេកមានលទ្ធភាពទិញ។'}
t=0
with wave.open('dry.wav','wb') as f:
 f.setparams((1,2,S,0,'NONE','NONE'))
 for i,(row,line) in enumerate(zip(rows,lines,strict=True)):
  with wave.open(f'c{i}.wav') as src:
   assert src.getframerate()==S
   x=np.frombuffer(src.readframes(src.getnframes()),'<i2')/32768
  active=np.flatnonzero(abs(x)>.002)
  x=x[max(0,active[0]-2400):active[-1]+3600]
  x[:240]*=np.linspace(0,1,240)
  x[-240:]*=np.linspace(1,0,240)
  gain=min(.93/abs(x).max(),.087/np.sqrt((x*x).mean()),1.65)
  d=math.ceil(len(x)/2400)+lead[i]-1
  n=d+trails[i]
  f.writeframes(bytes(4800*(lead[i]-1))+(x*gain*32767).astype('<i2').tobytes()+bytes((n-lead[i]+1)*4800-len(x)*2))
  row.update(start=t,end=t+d,length=n,en=line,km=translations.get(i,row['km']))
  # Assign a sentence break to the closest long pause near the midpoint.
  breaks=list(re.finditer(r'[.?] ',line))
  cut=None
  if breaks and len(line)>74:
   offset=min([m.start()+1 for m in breaks],key=lambda n:abs(n-len(line)/2))
   proportion=offset/len(line)
   quiet=np.max(abs(x[:len(x)//240*240].reshape(-1,240)),axis=1)<.005
   edges=np.flatnonzero(np.diff(np.r_[0,quiet,0])).reshape(-1,2)
   options=[((a+b)/200,(b-a)/100) for a,b in edges if b-a>9 and a>105 and b<len(quiet)-92 and abs((a+b)/(2*len(quiet))-proportion)<.18]
   if options:
    secs,width=max(options,key=lambda pair:pair[1]-.45*abs(pair[0]/(len(x)/S)-proportion))
    cut=round(secs*10)+lead[i]-1
  if cut:
   en+=cue(t,t+cut,line[:offset])+cue(t+cut,t+d,line[offset+1:])
  else:en+=cue(t,t+d,line)
  km+=cue(t,t+d,row['km'])
  print(i,row['scene'],t/10,d/10,cut)
  t+=n
Path('timing.json').write_text(json.dumps(rows,ensure_ascii=False,indent=1))
Path('en-v4.vtt').write_text(en)
Path('km-v4.vtt').write_text(km)
print('duration',t/10,'cues',en.count('-->'))

