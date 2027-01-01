const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
const V='../../../../previews/Y2-12/',N=2048,canvas=()=>createCanvas(N,N),meta={size:N,origin:'top left',center:[1024,1024],scale:1,layers:[]}
const sheet=createCanvas(1200,400),q=sheet.getContext('2d')
function save(c,n,pivot,angle=0){
 let a=c.getContext('2d').getImageData(0,0,N,N).data,l=N,t=N,r=0,b=0
 for(let i=3;i<a.length;i+=4)if(a[i]>0){let x=(i>>2)%N,y=i>>13;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 if(Math.min(l,t,N-1-r,N-1-b)<=0)throw Error(n+' clipped')
 fs.writeFileSync('../Y2-12-'+n+'.png',c.toBuffer('image/png'))
 meta.layers.push({n,pivot,clockwiseDegrees:angle,boundsInclusive:[l,t,r,b],center:[(l+r)/2,(t+b)/2]})
}
;(async()=>{
const ctx=c=>c.getContext('2d'),crystal=canvas(),g=ctx(crystal),pivot=[1024,1754]
g.beginPath();for(let [x,y] of [[512,32],[782,339],[785,1459],[660,1498],[364,1498],[239,1459],[239,345]])g.lineTo(x+512,y+256)
g.closePath();g.clip();g.drawImage(await loadImage('crystal.png'),512,256)
save(crystal,'ice-crystal',pivot)
const base=canvas(),glow=canvas()
ctx(base).drawImage(await loadImage('../../scene/source/stage.png'),120,1512,1808,603)
save(base,'root',pivot)
for(let [x,y,r,col] of [[1024,1012,932,'#78ccff'],[1024,1660,343,'#7effec'],[1024,330,316,'#e6dcff']]){
 let c=ctx(glow),a=c.createRadialGradient(x,y,0,x,y,r)
 a.addColorStop(0,col+'e1');a.addColorStop(.55,col+"45");a.addColorStop(1,col+'00');c.fillStyle=a;c.fillRect(x-r,y-r,2*r,2*r)
}
save(glow,'cold-light',pivot)
function ribbon(phase,progress){
 let layers=[canvas(),canvas()]
 for(let i=0;i<2800;i++){
 let u=i/2800,t=u*Math.PI*4.7+phase,r=425+u*408,x=1024+Math.cos(t)*r,y=402+u*1250+Math.sin(t)*181
 let c=ctx(layers[Number(Math.sin(t)>0)]),a=c.createLinearGradient(x,y-190,x,y+64)
 a.addColorStop(0,'#9d69ff00');a.addColorStop(.46,'#a577ff35');a.addColorStop(.69,'#30ffc289');a.addColorStop(.76,'#afffffa6');a.addColorStop(1,'#6bcfff00')
 c.globalAlpha=.36*(.15+.85*Math.abs(Math.sin(t)))*Math.min(1,u*9,(1-u)*12,Math.max(0,(progress-u)*14))*(.8+.17*Math.cos(i*.39))
 c.fillStyle=a;c.fillRect(x-5,y-190,11,255)
 }
 return layers.map(layer=>{let o=canvas(),z=ctx(o);z.filter="blur(9px)";z.drawImage(layer,0,0);return o})
}
function scene(p){
 let [back,front]=ribbon(p*2.7,p),a=canvas(),c=ctx(a)
 c.drawImage(base,0,0);c.drawImage(back,0,0);c.globalAlpha=p;c.drawImage(glow,0,0);c.globalAlpha=1
 c.save();c.translate(...pivot);c.scale(.34+.66*p,p);c.drawImage(crystal,-1024,-1754);c.restore()
 c.drawImage(front,0,0)
 if(p===1){
 save(back,'ribbon-back',pivot);save(front,'ribbon-front',pivot)
 let band=canvas();ctx(band).drawImage(back,0,0);ctx(band).drawImage(front,0,0)
 save(band,'aurora-ribbon',pivot);save(a,'assembled',pivot)
 }
 return a
}
for(let [i,p] of [.23,.61,1].entries())q.drawImage(scene(p),400*i,0,400,400)
meta.order=['root','ribbon-back','cold-light','ice-crystal','ribbon-front'];meta.track='ribbon(phase radians,progress 0..1) in build.cjs';meta.contact=pivot
fs.writeFileSync('../assembly.json',JSON.stringify(meta,null,2))
fs.writeFileSync(V+'core.png',sheet.toBuffer('image/png'))
})()
