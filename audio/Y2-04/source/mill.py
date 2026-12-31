import numpy as np, scipy.signal as sig, scipy.io.wavfile as wav, subprocess as sp
from pathlib import Path
R=48000
rng=np.random.default_rng(4890)
pi=np.pi
def time(s):return np.arange(round(s*R))/R
def noise(t,f,band='lowpass'):return sig.sosfilt(sig.butter(2,f,band,fs=R,output='sos'),rng.normal(size=len(t)))
def place(buf,a,start,g,pan):
 i=round(start*R)%len(buf);n=min(len(a),len(buf)-i)
 a=a[:,None]*g*np.sqrt([.5-pan*.5,.5+pan*.5])
 buf[i:i+n]+=a[:n]
 if n<len(a):buf[:len(a)-n]+=a[n:]
def save(name,a):
 p=Path('../'+name+'.wav')
 assert np.max(abs(a))<.8
 wav.write(p,R,np.rint(a*32767).astype('int16'))
 sp.run(['ffmpeg','-loglevel','error','-y','-i',str(p),'-c:a','libvorbis','-q:a','7',str(p.with_suffix('.ogg'))],check=True)
def synth(k,m,d,slide=0):
 t=time(d);f=440*2**((m-69)/12)
 p=2*pi*f*(t+slide*(1-np.exp(-16*t))/16)
 if k in ['reed','horn']:
  p+=.09*np.sin(2*pi*5.8*t)*np.minimum(1,t*6)
  a=np.zeros_like(t)
  for j in range(1,23):
   if j*f>17600:break
   g=(np.exp(-((j*f-492)/275)**2)+.55*np.exp(-((j*f-1200)/415)**2)) if k=='reed' else np.exp(-((j*f-945)/810)**2)
   a+=np.sin(j*p+.5*j)*(g+.34)*(1 if j%2 or k=='horn' else .52)/j**.63
  a+=noise(t,2600)*.052
  a*=np.minimum(1,t*46)*np.minimum(1,(d-t)*13)*(.72+.25*np.exp(-12*t))
 elif k=='pluck':
  a=sum(np.sin(j*p*(1+.00005*j*j)+.4)*np.exp(-t*(5+j*.9)/d)*np.sin(j*1.12)/j for j in range(1,11))
 elif k=='knock':
  a=(np.sin(p)+.4*np.sin(p*2.32)+.27*noise(t,4200))*np.exp(-60*t)
 elif k=='brush':
  a=noise(t,[2300,9200],'bandpass')*np.exp(-39*t)
 elif k=='spring':
  a=sum(np.sin(j*(p+.82*np.sin(99*t)*np.exp(-5*t)))*np.exp(-t*(6+j))/j for j in [1,1.97,3.04,5.12])
 else:
  a=np.sin(p)*np.exp(-5*t/d)+.28*np.sin(p*(3.02 if k=='bar' else 2.736))*np.exp(-8*t/d)+.19*np.sin(p*6.3)*np.exp(-19*t/d)
  a+=noise(t,6600)*np.exp(-240*t)*.28
 return a*np.minimum(1,t/.002)*np.minimum(1,(d-t)/.014)
def room(b,g):
 for c in range(2):
  t=time(.72);ir=noise(t,5800)*np.exp(-8*t);ir[:830]=0;ir*=g/np.linalg.norm(ir)
  wet=sig.oaconvolve(b[:,c],ir)
  b[:,c]+=wet[:len(b)];b[:len(wet)-len(b),c]+=wet[len(b):]
 return b
def timp(m,d):
 t=time(d);p=2*pi*440*2**((m-69)/12)*(t-.004*np.exp(-36*t))
 a=sum(np.sin(p*r)*g*np.exp(-j*t/d) for r,g,j in [(1,1,4),(1.49,.6,6),(2.02,.35,8),(2.44,.16,9),(3.01,.2,11),(4.13,.11,18)])
 return (a+noise(t,1100)*np.exp(-63*t)*.82)*np.minimum(1,t*550)*np.minimum(1,(d-t)*21)
def trem(m,d):
 t=time(d);p=2*pi*440*2**((m-69)/12)*t
 a=sum(np.sin(j*p*r+.1*np.sin(33*t))*np.exp(-.17*j)/j**.44 for r in [.998,1.003] for j in range(1,10))
 return (a+noise(t,4700)*.125)*(.66+.28*np.sin(2*pi*104*4/60*t))*np.sin(pi*t/d)**.7
