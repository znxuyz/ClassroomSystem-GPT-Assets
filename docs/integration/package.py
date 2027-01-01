"""Prepare a Pages-only tree in a temporary index. Does not change the current checkout or push."""
import os,sys,tempfile,subprocess as sp,json,hashlib
from pathlib import Path
site=Path(sys.argv[1]).resolve()
assert not site.is_relative_to(Path.cwd())
catalog=json.loads((site/'catalog.js').read_text().split('=',1)[1])
assert len(catalog)==24
allowed={'catalog.js','index.html','gallery.js','gallery.css','.nojekyll','docs/Y2/review.html'}
for r in catalog:
 for k in ['title','pack','loop','story','poster']:allowed.add(r[k])
 for k in ['audio','cues','mix']:allowed.update(r[k])
 y=r['id']
 if y.startswith('Y2'):
  allowed.update([f'previews/{y}/scene.webp',f'cards/{y}/scene/{y}-traverse.webp',f'vfx/{y}/ambient/{y}-fx-ambient.png'])
  allowed.update(f'screen/{y}-{k}.webp' for k in ['burst','rare','core','top','body'])
files={str(p.relative_to(site)) for p in site.rglob('*') if p.is_file()}
assert files==allowed,files^allowed
assert len(files)==584 and sum((site/p).stat().st_size for p in files)<1000000000
with tempfile.TemporaryDirectory() as tmp:
 env={**os.environ,'GIT_INDEX_FILE':tmp+'/web-index'}
 def git(*args,data=None):return sp.check_output(['git','-c','core.compression=1',*args],input=data,env=env,text=True).strip()
 names=sorted(files)
 hashes=git('hash-object','-w','--stdin-paths',data=''.join(str(site/p)+'\n' for p in names)).splitlines()
 assert len(hashes)==len(files)
 index=''
 for p,h in zip(names,hashes):
  if p not in ['.nojekyll','docs/Y2/review.html'] and not p.startswith('screen/'):
   assert Path(p).read_bytes()==(site/p).read_bytes(),p
  index+=f'100644 blob {h}\t{p}\n'
 git('update-index','--index-info',data=index)
 tree=git('write-tree')
 print(tree)
