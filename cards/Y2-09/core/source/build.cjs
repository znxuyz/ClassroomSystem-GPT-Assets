const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
const V='../../../../previews/Y2-09/',N=2048,canvas=()=>createCanvas(N,N),meta={size:N,origin:'top left',center:[1024,1024],scale:1,layers:[]}
const sheet=createCanvas(1200,400),q=sheet.getContext('2d')
function save(c,n,pivot,angle=0){
 let a=c.getContext('2d').getImageData(0,0,N,N).data,l=N,t=N,r=0,b=0
 for(let i=3;i<a.length;i+=4)if(a[i]>0){let x=(i>>2)%N,y=i>>13;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 if(Math.min(l,t,N-1-r,N-1-b)<=0)throw Error(n+' clipped')
 fs.writeFileSync('../Y2-09-'+n+'.png',c.toBuffer('image/png'))
 meta.layers.push({n,pivot,clockwiseDegrees:angle,boundsInclusive:[l,t,r,b],center:[(l+r)/2,(t+b)/2]})
}
;(async()=>{
let slab=canvas(),parts=Array.from({length:8},canvas),lit=canvas(),crack=canvas()
let ctx=c=>c.getContext('2d'),data=c=>ctx(c).getImageData(0,0,N,N)
ctx(slab).drawImage(await loadImage('slab.png'),397,397)
let src=data(slab).data,tiles=parts.map(data),fissure=data(crack),labels=new Int8Array(N*N).fill(-1)
for(let j=0;j<labels.length;j++){
 let i=j*4;if(!src[i+3])continue
 let x=j%N-1024,y=(j>>11)-1024,r=Math.hypot(x,y)
 let a=Math.atan2(y,x)+Math.PI+.13+.062*Math.sin(r*.042)+.021*Math.sin(r*.173)
 let k=Math.floor(a*4/Math.PI)%8;labels[j]=k;tiles[k].data.set(src.subarray(i,i+4),i)
 if((labels[j-1]>=0&&labels[j-1]!=k)||(labels[j-N]>=0&&labels[j-N]!=k))fissure.data.set([255,238,163,255],i)
}
ctx(crack).putImageData(fissure,0,0)
save(slab,'rune-tablet',[1024,1024]);save(crack,'fracture',[1024,1024])
let loose=canvas(),assembled=canvas()
for(let [k,c] of parts.entries()){
 ctx(c).putImageData(tiles[k],0,0)
 let t=(k+.5)*Math.PI/4-Math.PI-.13,dx=Math.round(213*Math.cos(t)),dy=Math.round(213*Math.sin(t))
 save(c,'piece-'+k,[1024,1024]);meta.layers.at(-1).offset=[dx,dy]
 ctx(assembled).drawImage(c,0,0);ctx(loose).drawImage(c,dx,dy)
}
if(!Buffer.from(src).equals(Buffer.from(data(assembled).data)))throw Error('join')
save(loose,'tablet-pieces',[1024,1024])
let g=ctx(lit)
g.drawImage(slab,0,0);g.globalCompositeOperation='lighter'
let mask=canvas(),v=data(mask)
for(let i=0;i<src.length;i+=4)if(src[i]>220&&src[i+1]>100&&src[i+2]<110&&src[i+3]>190)v.data.set([255,133,12,148],i)
ctx(mask).putImageData(v,0,0);g.shadowColor='#ffad21';g.shadowBlur=49;g.drawImage(mask,0,0);g.drawImage(crack,0,0)
save(mask,'rune-light',[1024,1024]);save(lit,'rune-glow',[1024,1024])
for(let [i,c] of [loose,slab,lit].entries()){q.fillStyle=i==1?'#efdcca':'#162733';q.fillRect(i*400,0,400,400);q.drawImage(c,i*400,0,400,400)}
fs.writeFileSync(V+'core.png',sheet.toBuffer('image/png'));fs.writeFileSync('../assembly.json',JSON.stringify(meta,null,2))
let door=await loadImage('doors.png'),ls=[]
for(let i=0;i<2;i++){
 let c=createCanvas(278,645)
 ctx(c).drawImage(door,i*door.width/2,0,door.width/2,door.height,0,0,278,645);ls.push(c)
 fs.writeFileSync('../Y2-09-door-'+['left','right'][i]+'.png',c.toBuffer('image/png'))}
let layers=await Promise.all(['back','frame','front'].map(n=>loadImage('../../scene/Y2-09-traverse-'+n+'.png')))
let overview=createCanvas(1440,270)
for(let j=0;j<3;j++){
 let c=createCanvas(2560,1440),g=ctx(c);g.drawImage(layers[0],0,0)
 g.save();g.beginPath();g.rect(1002,384,556,645);g.clip()
 for(let i=0;i<2;i++)g.drawImage(ls[i],1002+278*i+(i?1:-1)*139*j,384)
 g.restore();g.drawImage(layers[1],0,0);g.drawImage(layers[2],0,0)
 ctx(overview).drawImage(c,j*480,0,480,270)}
fs.writeFileSync(V+'doors.png',overview.toBuffer('image/png'))
})()
