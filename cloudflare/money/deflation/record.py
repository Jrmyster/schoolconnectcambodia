"""Run in a staging folder with the Lessac medium Piper voice and matching config."""
from pathlib import Path
import onnxruntime
onnxruntime.disable_telemetry_events()
from piper_tts import PiperVoice,SynthesisConfig
import wave,math,json
voice=PiperVoice.load('voice.onnx')
rows=[]
t=0
def stamp(v):return f'00:{v//600:02}:{v//10%60:02}.{v%10}00'
with wave.open('read.wav','wb') as dest:
 dest.setparams((1,2,22050,0,'NONE','NONE'))
 for i,line in enumerate(Path(__file__).with_name('story.txt').read_text().splitlines()):
  num,en,km,*speech=line.split('|')
  fn=Path('line%d.wav'%i)
  if not fn.exists():
   with wave.open(str(fn),'wb') as f: voice.synthesize_wav((speech or [en])[0],f,syn_config=SynthesisConfig(length_scale=1.055,noise_scale=.48,noise_w_scale=.58))
  with wave.open(str(fn)) as f: d=f.readframes(f.getnframes())
  duration=math.ceil(len(d)/4410)+2
  n=duration+(46 if num=='8' else 18 if i==39 else 5 if i in [1,7,11,15,18,20,26,30,35,37] else 3)
  dest.writeframes(bytes(4410)+d+bytes((n-1)*4410-len(d)))
  rows.append(dict(scene=int(num),en=en,km=km,start=t,end=t+duration,length=n))
  t+=n
  print(i,num,stamp(t),duration,flush=True)
for lang in ('en','km'):
 with open(lang+'-v3.vtt','w') as dest:
  print('WEBVTT\n',file=dest)
  for row in rows:print(stamp(row['start']),'-->',stamp(row['end']),file=dest);print(row[lang]+'\n',file=dest)
Path('timing.json').write_text(json.dumps(rows,ensure_ascii=False,indent=1))
print('total',t/10)
