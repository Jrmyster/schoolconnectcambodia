import numpy as np,wave
sr=24000
song=np.zeros(sr*110)
def tone(start,n,vol,length,pl):
 x=int(start*sr);y=min(len(song),x+int(length*sr));t=np.arange(y-x)/sr
 if not len(t):return
 f=440*2**((n-69)/12)
 a=2*np.pi*t*f
 s=(.61*np.sin(a)+.23*np.sin(1.003*a)+.11*np.sin(2*a+.14*np.sin(3*t))+.05*np.sin(3.004*a))
 env=(1-np.exp(-t/(.006 if pl else .66)))*np.exp(-(t/length)*(4.7 if pl else 1.2))*np.minimum(1,(length-t)/.8)
 song[x:y]+=vol*s*env
for i in range(22):
 e=i in [4,6,8,9,11]
 base=38 if e else [38,41,36,43,38,46,38,41][i%8]
 for k,j in enumerate([0,7,12,15 if e or base in (38,43) else 16,19]):tone(i*5+.09*k,base+j,.14 if k==0 else .079,6.25,False)
 notes=[62,65,67,69,72,74,77,79,81]
 for k,a in enumerate([0,1,3,5,6]):
  if e and k>1:continue
  tone(i*5+.625*a,notes[([0,2,4,3,1][k]+[0,3,1,2,0,2][i%6])%9]-(12 if e else 0),.112 if k else .155,3.6,True)
for off in [.38,.76]:
 j=int(off*sr);song[j:]+=song[:-j]*.15
song[:sr]*=np.linspace(0,1,sr);song[-2*sr:]*=np.linspace(1,0,sr*2)
with wave.open('strata.wav','w') as f:
 f.setparams((1,2,sr,0,'NONE','NONE'));f.writeframes((np.tanh(song*1.2)*30000).astype('<i2').tobytes())
