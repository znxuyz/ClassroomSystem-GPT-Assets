from pathlib import Path
import numpy as np,subprocess as sp,scipy.io.wavfile as wav,scipy.signal as sig,hashlib,json,sys
root=Path('..')/sys.argv[1]
seen=set()
print('file codec rate channels frames seconds sample_dBFS true_dBTP RMS_dBFS edge_delta loop_step_ratio sha256')
def db(a):return round(20*np.log10(a+1e-12),3)
for p in sorted(root.glob('*.*')):
 if p.suffix not in ('.wav','.ogg'):continue
 md=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(p)]))['streams'][0]
 assert md['channels']==2 and md['sample_rate']=='48000'
 a=np.frombuffer(sp.check_output(['ffmpeg','-loglevel','error','-i',str(p),'-f','f32le','-']),np.float32).reshape(-1,2)
 if root.name=='bgm':assert len(a)==6582857,(str(p),len(a))
 sha=hashlib.sha256(p.read_bytes()).hexdigest()
 assert sha not in seen
 seen.add(sha)
 tp=max(abs(sig.resample_poly(a[max(0,i-16):i+480016],4,1,axis=0,window=('kaiser',9))).max() for i in range(0,len(a),480000))
 edge=max(abs(a[0]-a[-1]))
 print(p.name,md['codec_name'],48000,2,len(a),round(len(a)/48000,6),db(abs(a).max()),db(tp),db(np.mean(a*a)**.5),round(float(edge),6),round(float(edge/np.max(abs(np.diff(a,axis=0)))),4),sha,flush=True)
 assert tp<.708
