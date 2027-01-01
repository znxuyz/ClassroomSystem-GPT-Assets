"""Verify a public branch against a local Git commit via GitHub's recursive trees API."""
import subprocess as sp,json,sys
def run(*arg):return sp.check_output(arg,text=True).strip()
local,branch=sys.argv[1:3]
repo='znxuyz/ClassroomSystem-GPT-Assets'
sha=run('git','rev-parse',local)
tip=run('git','ls-remote','origin','refs/heads/'+branch).split()[0]
assert tip==sha,(tip,sha)
tree=run('git','rev-parse',sha+'^{tree}')
payload=json.loads(run('gh','api','repos/'+repo+'/git/trees/'+tree+'?recursive=1'))
assert not payload['truncated'] and payload['sha']==tree
remote={x['path']:(x['mode'],x['sha']) for x in payload['tree'] if x['type']=='blob'}
expected={p:(mode,blob) for l in run('git','ls-tree','-r',sha).splitlines() for mode,kind,blob,p in [l.split(maxsplit=3)]}
assert expected==remote,(expected.keys()^remote.keys(),len(remote))
print(json.dumps(dict(branch=branch,commit=sha,tree=tree,paths=len(remote),bytes=sum(x['size'] for x in payload['tree'] if x['type']=='blob'),mismatches=0),indent=2))
