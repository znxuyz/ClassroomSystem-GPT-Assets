"""Run at repository root. Requires numpy, scipy and ffmpeg."""
import numpy as np,scipy.io.wavfile as wav,scipy.signal as sig,subprocess as sp,json
from pathlib import Path
R=48000
events={'open':.25,'gather':1.1,**{f'rank{i}':3.25+i*.46 for i in range(1,6)},'burst':6,'form':7,'reveal':8.5}
def fade(t,start):return .5-.5*np.cos(np.pi*np.clip((t-start)/.65,0,1))
for root in sorted(Path('audio').glob('Y2-??')):
 y=root.name;out=Path('previews')/y/'audio';out.mkdir(exist_ok=True)
 def read(d,n):
  rate,a=wav.read(root/d/f'{y}-{d}-{n}.wav',mmap=True);assert rate==R
  return a
 tracks=[read('bgm',n) for n in ['base','energy','reveal']]
 n=len(tracks[0]);report=dict(sampleRate=R,bpm=round(R*256*60/n,4),frames=n,eventsSeconds=events,bgmGain=.65,sfxGain=.56,results={})
 def emit(name,a):
  a=a.copy()
  ramp=fade(np.arange(R)/R,0)[:,None];a[:R]*=ramp;a[-R:]*=ramp[::-1]
  path=out/(name+'.ogg')
  sp.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar','48000','-ac','2','-i','-','-c:a','libvorbis','-q:a','6',str(path)],input=a.astype('<f4').tobytes(),check=True)
  b=np.frombuffer(sp.check_output(['ffmpeg','-loglevel','error','-i',str(path),'-f','f32le','-']),np.float32).reshape(-1,2)
  peak=float(abs(sig.resample_poly(b,4,1,axis=0)).max());assert peak<.707 and len(a)==len(b)
  report['results'][name]=dict(seconds=len(b)/R,dBTP=round(20*np.log10(peak),3))
 def progressive(sec,t1,t2):
  t=np.arange(sec*R)[:,None]/R
  return .65*sum(a[:sec*R].astype(float)*g/32768 for a,g in zip(tracks,[1,fade(t,t1),fade(t,t2)]))
 emit('progressive',progressive(24,8,16))
 loops=[]
 for k in (1,2,3):
  clip=sum(np.vstack((a[-3*R:],a[:3*R])).astype(float)/32768 for a in tracks[:k])
  clip[:R]*=fade(np.arange(R)/R,0)[:,None];clip[-R:]*=fade(np.arange(R)/R,0)[::-1,None]
  loops.append(clip)
 emit('loop-joint',np.vstack(loops))
 for rank in ['ssr','ur']:
  a=progressive(13,1.1,6)
  for event,t in events.items():
   cue=read('sfx',event+'-'+rank if event=='reveal' else event)
   i=round(t*R);a[i:i+len(cue)]+=.56*cue.astype(float)/32768
  emit('mix-'+rank,a)
 sp.run(['ffmpeg','-loglevel','error','-y','-i',str(root/'sfx/listen-all.wav'),'-filter_complex','showwavespic=s=1280x240:colors=0x53cce7|0xffb060:split_channels=1','-frames:v','1',str(out/'waveforms.png')],check=True)
 (out/'metrics.json').write_text(json.dumps(report,indent=2))
 print(y,report['bpm'],flush=True)
