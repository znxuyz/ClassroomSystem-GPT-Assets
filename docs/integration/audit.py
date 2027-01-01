"""Verify the final integration and showcase refs without regenerating any content."""
from pathlib import Path
import subprocess as sp,json,re,hashlib,csv
def tree(ref):
 return {path:(mode,blob) for line in sp.check_output(['git','ls-tree','-r',ref],text=True).splitlines() for mode,kind,blob,path in [line.split(maxsplit=3)]}
current=tree('HEAD')
snapshot=tree('ad938b71a8a138c9e4457d93645a8d81b7591587')
site={p:current['docs/'+p] for p in snapshot}
assert all(site[p]==snapshot[p] for p in snapshot if p!='gallery.js')
assert 'docs/.nojekyll' in current and '/tree/main/cards/' in Path('docs/gallery.js').read_text()
original=list(csv.DictReader(open('docs/integration/source.tsv'),delimiter='\t'))
assert len(original)==2824
for row in original:
 path=row['path']
 if path in ('index.html','README.md'):path='docs/integration/original/'+path
 assert current[path]==(row['mode'],row['blob']),path
print('Preserved all 2824 source entries')
for p in ['README.md','docs/CLAUDE-INTEGRATION.md','docs/integration/IMPORT.md','docs/integration/QA.md','videos/Y2/README.md']:
 for link in re.findall(r'\]\(([^)]+)\)',Path(p).read_text()):
  if not link.startswith(('http','#')):assert (Path(p).parent/link.split('#')[0]).exists(),(p,link)
items=json.loads(Path('catalog.js').read_text().split('=',1)[1])
links=set()
for i,a in enumerate(items):
 assert a['id']==f'Y{1+i//12}-{i%12+1:02}'
 for k in ['poster','title','pack','story','loop','audio','cues','mix']:
  for p in [a[k]] if isinstance(a[k],str) else a[k]:
   assert p not in links and current[p]==site[p],p
   links.add(p)
assert len(items)==24 and len(links)==482 and len(site)==584
for p in ['index.html','catalog.js','gallery.js','gallery.css']:assert current[p]==site[p]
print('24 months, 482 distinct media paths, 584 showcase files')
films=json.load(open('docs/integration/films.json'))
assert len(films)==len({x['file'] for x in films})==48
for x in films:
 p=Path('videos')/x['file'][:2]/x['file']
 assert str(p) in links and hashlib.sha256(p.read_bytes()).hexdigest()==x['sha256'],p
assert sum(x['frames'] for x in films)==10368
print('48 SHA-256 checks and 10368 decoded frames in report')
