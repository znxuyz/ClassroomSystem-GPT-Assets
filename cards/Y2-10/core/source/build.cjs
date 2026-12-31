const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
const V='../../../../previews/Y2-10/',N=2048,canvas=()=>createCanvas(N,N),meta={size:N,origin:'top left',center:[1024,1024],scale:1,layers:[]}
const sheet=createCanvas(1200,400),q=sheet.getContext('2d')
function save(c,n,pivot,angle=0){
 let a=c.getContext('2d').getImageData(0,0,N,N).data,l=N,t=N,r=0,b=0
 for(let i=3;i<a.length;i+=4)if(a[i]>0){let x=(i>>2)%N,y=i>>13;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 if(Math.min(l,t,N-1-r,N-1-b)<=0)throw Error(n+' clipped')
 fs.writeFileSync('../Y2-10-'+n+'.png',c.toBuffer('image/png'))
 meta.layers.push({n,pivot,clockwiseDegrees:angle,boundsInclusive:[l,t,r,b],center:[(l+r)/2,(t+b)/2]})
}
;(async()=>{
const pivot=[1024,1120],a=canvas(),b=canvas(),ctx=c=>c.getContext('2d')
ctx(a).drawImage(await loadImage('shell.png'),397,397)
ctx(b).drawImage(await loadImage('back.png'),397,397,1254,1254)
save(a,'pumpkin',pivot);save(b,'pumpkin-back',pivot)
const face=ctx(a).getImageData(0,0,N,N),d=face.data,g=canvas(),h=ctx(g)
for(let [x,y,r,n] of [[830,852,136,'left'],[1213,852,136,'right'],[1020,1220,452,'mouth']]){
 let c=canvas(),u=ctx(c),v=u.createImageData(N,N)
 for(let j=y-r;j<y+r;j++)for(let i=x-r;i<x+r;i++){
 let k=(N*j+i)*4
 if((n=='mouth'&&j<970)||(j<750)||d[k+3]<180||d[k]>65)continue
 let t=Math.min(1,Math.hypot(i-x,j-y-r*.2)/r)
 v.data.set([255,255-130*t*t,191*(1-t),Math.min(255,(65-d[k])*7)],k)
 d[k+3]=255-v.data[k+3]
 }
 u.putImageData(v,0,0);save(c,'light-'+n,[x,y]);h.drawImage(c,0,0)
}
let shell=canvas();ctx(shell).putImageData(face,0,0);save(shell,'rim',pivot)
let glow=canvas(),l=ctx(glow);l.shadowColor='#ffac16';l.shadowBlur=54;l.drawImage(g,0,0);l.shadowBlur=23;l.drawImage(g,0,0)
save(glow,'pumpkin-glow',pivot)
let lit=canvas();ctx(lit).drawImage(a,0,0);ctx(lit).drawImage(glow,0,0);save(lit,'lit',pivot)
const sweets=await loadImage('sweets.png')
for(let i=0;i<4;i++){
 let c=canvas();ctx(c).drawImage(sweets,i%2*627,Math.floor(i/2)*627,627,627,711,711,627,627)
 save(c,'candy-'+i,[1024,1040])
 q.drawImage(c,700,860,650,350,820+i%2*185,275+Math.floor(i/2)*62,112,61)
}
for(let [i,c] of [a,lit,b].entries())q.drawImage(c,360,360,1328,1328,i*400,0,i===2?270:400,i===2?270:400)
meta.emitter=[1020,1220];meta.candyScale=.18;meta.order=['light-left','light-right','light-mouth','candy behind','rim','candy outside'];meta.yawDegrees={pumpkin:0,'pumpkin-back':180}
fs.writeFileSync('../assembly.json',JSON.stringify(meta,null,2))
fs.writeFileSync(V+'core.png',sheet.toBuffer('image/png'))
})()
