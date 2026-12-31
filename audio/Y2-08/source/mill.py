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
def room(b,g):
 for c in range(2):
  t=time(.72);ir=noise(t,5800)*np.exp(-8*t);ir[:830]=0;ir*=g/np.linalg.norm(ir)
  wet=sig.oaconvolve(b[:,c],ir)
  b[:,c]+=wet[:len(b)]
  if len(b)>R*10:b[:len(wet)-len(b),c]+=wet[len(b):]
 return b
def stall(k,m,d):
 t=time(d);f=440*2**((m-69)/12);p=2*pi*t*f
 if k=='neon':
  a=np.sin(p+(2.2*np.exp(-7*t)+.18)*np.sin(p*2))+.34*np.sin(p*1.004)
 elif k=='bass':a=np.tanh(1.8*np.sin(p+.35*np.sin(2*p)))
 elif k=='gong':
  a=sum(np.sin(p*n+.61*np.sin(34*t))*np.exp(-n*t/d)/n**.61 for n in (1,1.031,1.52,2.44,4.27,6.84))
 elif k=='block':a=np.sin(p)+.74*np.sin(2.87*p)+noise(t,4700)*np.exp(-88*t)
 elif k=='tin':a=noise(t,[3600,11900],'bandpass')+.21*(np.sin(5.4*p)+np.sin(p*7.12))
 elif k=='pad':a=np.sin(p+.51*np.sin(p*3))+.63*np.sin(p*.994)
 else:
  p+=4.2*(1-np.exp(-57*t))
  a=np.sin(p)+.34*np.sin(1.64*p)+.44*noise(t,4700)*np.exp(-140*t)
 return a*np.exp(-(1.5 if k in ['bass','pad'] else 5.5)*t/d)*np.minimum(1,t*(9 if k=='pad' else 1100))*np.minimum(1,(d-t)*40)
