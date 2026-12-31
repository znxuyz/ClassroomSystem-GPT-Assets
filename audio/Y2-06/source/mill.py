import numpy as np, scipy.signal as sig, scipy.io.wavfile as wav, subprocess as sp
from pathlib import Path
R=48000
rng=np.random.default_rng(9025)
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
  b[:,c]+=wet[:len(b)]
  if len(b)>R*10:b[:len(wet)-len(b),c]+=wet[len(b):]
 return b
def dojo(k,m,d):
 t=time(d);p=440*2**((m-69)/12)*2*pi*t
 if k=='di':
  p+=.22*np.sin(34*t)*np.minimum(t*4,1)+1.4*np.exp(-43*t)
  a=(np.sin(p)+.27*np.sin(2*p)+.17*np.sin(3*p)+.09*np.sin(6*p)+.14*noise(t,[2000,7500],'bandpass'))*np.minimum(1,t*45)*np.minimum(1,(d-t)*14)
 elif k=='gu':
  p+=4*(1-np.exp(-36*t))
  a=(np.sin(p)+.41*np.sin(1.59*p)+.25*np.sin(2.13*p))*np.exp(-6*t/d)+.53*noise(t,5600)*np.exp(-115*t)
 elif k=='bell':
  a=sum(np.sin(p*j)*np.exp(-t*(4+j*.57)/d)/j**.7 for j in [1,1.007,1.51,2.38,3.08,4.37,6.81])
 elif k=='pa':
  a=synth('pluck',m,d,.023)+.32*synth('pluck',m+.08,d,-.012)+.23*noise(t,8500)*np.exp(-155*t)
 else:return synth(k,m,d)
 return a*np.minimum(1,t*620)*np.minimum(1,(d-t)*50)
