from offline import *
from pathlib import Path
import sys,re
voice=.76*k.voices["af_heart"]+.17*k.voices["af_bella"]+.07*k.voices["af_nicole"]
lines=Path("lines.txt").read_text().splitlines()
speed=[.925,.91,.97,.97,.98,.95,1,.965,.99,.925,.94,.92,.966,.90,.98,.91,.90,.91,.90,.935,.958,.94,.93,.964,.985,.971,.94,.97,.95,.965,.965,.99,.955,.93,.98,.98,.94,.90,.90,.925]
nums={'200,000':'two hundred thousand','150,000':'a hundred and fifty thousand','10,000':'ten thousand','40':'forty','400,000':'four hundred thousand','25':'twenty five','8,000':'eight thousand','50,000':'fifty thousand','100,000':'a hundred thousand'}
for i in (map(int,sys.argv[1:]) if len(sys.argv)>1 else range(len(lines))):
 if Path(f'c{i}.wav').exists():continue
 line=re.sub(r'\d[\d,]*\d',lambda x:nums[x[0]],lines[i]).replace("riel","ree-el").replace('“','').replace('”','')
 ph=k.tokenizer.phonemize(line)
 ph=ph.replace('dˈɑːɹɹə','dˈɑːɹɑː').replace("ɹˈiːˌɛl","ɹiˈɛl")
 a,_=k.create(ph,voice=voice,speed=speed[i],is_phonemes=True,trim=False,sentence_pause=.33,clause_pause=.1)
 print(i,round(len(a)/24000,2),ph,flush=True)
 save(f'c{i}',a)
