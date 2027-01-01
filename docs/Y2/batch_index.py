"""After staging new Y2 assets, run with batch number, title and evidence note."""
import csv,sys,subprocess,hashlib
from pathlib import Path
n,title,note=sys.argv[1:]
doc=Path('docs/Y2')
rows=list(csv.reader((doc/'progress.csv').read_text(encoding='utf-8-sig').splitlines()))
for r in rows[1:]:
 y=r[0]
 files=subprocess.check_output(['git','ls-files',f'cards/{y}',f'previews/{y}',f'vfx/{y}'],text=True).splitlines()
 (doc/(y[-2:]+'.sha256')).write_text(''.join(hashlib.sha256(Path(f).read_bytes()).hexdigest()+'  '+f+'\n' for f in files))
 r[-1]=f'第{n}批{title}；聽感及實機待驗'
 if n=='98':r[8]='格式通過·待實機'
 with (doc/(y+'-QA.md')).open('a') as f:f.write(f'\n## 第{n}批 {title}\n'+note.replace('MONTH',y)+'\n')
with (doc/'progress.csv').open('w',encoding='utf-8-sig',newline='') as f:csv.writer(f).writerows(rows)
with (doc/'README.md').open('a') as f:f.write(f'\n第{n}批 [{title}](supplement.md)\n')
