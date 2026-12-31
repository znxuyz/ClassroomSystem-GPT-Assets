const S=require('sharp'),fs=require('fs'),V='../../../../previews/Y2-07/',P='../Y2-07-'
;(async()=>{
let meta=JSON.parse(fs.readFileSync('../rig.json')),tiles=[]
meta.bounds={}
for(const [i,n] of ['normal','underside','glow','skateboard','skateboard-wheels'].entries()){
 let im=S(P+n+'.png'),{data,info}=await im.raw().toBuffer({resolveWithObject:true})
 if(info.channels!=4||info.width!=2048||info.height!=2048)throw Error(n)
 let l=2048,r=0,t=2048,b=0
 for(let j=3;j<data.length;j+=4)if(data[j]){let x=(j>>2)%2048,y=j>>13;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 if(Math.min(l,t,2047-b,2047-r)<=0||l>=r)throw Error('bounds '+n)
 meta.bounds[n]={inclusive:[l,t,r,b],center:[(l+r)/2,(t+b)/2]}
 tiles.push({input:await im.extract({left:0,top:384,width:2048,height:1280}).resize(420).png().toBuffer(),left:i%3*420,top:Math.floor(i/3)*263})
}
meta.units='3D distances in dm. PNG pixel coordinates for bounds, pivot and axles. Composite wheels first, deck above.'
fs.writeFileSync('../rig.json',JSON.stringify(meta,null,2))
tiles.push({input:await S(P+'skateboard-wheels.png').composite([{input:P+'skateboard.png'}]).png().toBuffer().then(b=>S(b).extract({left:0,top:384,width:2048,height:1280}).resize(420).png().toBuffer()),left:840,top:263})
await S({create:{width:1260,height:526,channels:3,background:'#b8cde7'}}).composite(tiles).png().toFile(V+'core.png')
})()
