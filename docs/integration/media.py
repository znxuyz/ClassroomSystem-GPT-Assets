"""Read-only content validation of exhibition audio and image assets, before packaging."""
import numpy as np,soundfile as sf
from pathlib import Path
from PIL import Image
import json,csv
catalog=json.loads(Path('catalog.js').read_text().split('=',1)[1])
records=[]
for a in catalog:
 y=a['id']
 def rgba(name):
  with Image.open(name) as im:return np.asarray(im.convert('RGBA'))
 pack=rgba(a['pack'])
 assert pack.shape==(1480,1000,4)
 assert np.array_equal(pack[:192],rgba(a['pack'].replace('.png','-top.png'))),y
 assert np.array_equal(pack[192:],rgba(a['pack'].replace('.png','-body.png'))),y
 assert rgba(a['title']).shape==(480,1600,4)
 assert rgba(a['poster']).shape==(480,960,4)
 stems=[]
 for group in ['audio','cues','mix']:
  for path in a[group]:
   with sf.SoundFile(path) as stream:
    n=0;peak=0.
    for block in stream.blocks(65536,dtype='float32'):
     peak=max(peak,float(np.abs(block).max()));n+=len(block)
    assert n==stream.frames and n and peak>0 and stream.samplerate==48000,(path,n,stream.frames,stream.samplerate)
    if group=='audio':stems.append((n,stream.channels))
    records.append([y,path,n,stream.samplerate,stream.channels,round(peak,6)])
 assert len(set(stems))==1,(y,stems)
 print(y,stems[0],flush=True)
with open('docs/integration/audio.csv','w',newline='') as f:
 w=csv.writer(f,lineterminator='\n');w.writerow(['month','file','frames','Hz','channels','linear_sample_peak']);w.writerows(records)
