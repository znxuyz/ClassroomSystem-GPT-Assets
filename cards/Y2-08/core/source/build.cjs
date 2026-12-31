const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
const V='../../../../previews/Y2-08/',N=2048,canvas=()=>createCanvas(N,N),meta={size:N,origin:'top left',center:[1024,1024],scale:1,layers:[]}
const sheet=createCanvas(1200,400),q=sheet.getContext('2d')
function save(c,n,pivot,angle=0){
 let a=c.getContext('2d').getImageData(0,0,N,N).data,l=N,t=N,r=0,b=0
 for(let i=3;i<a.length;i+=4)if(a[i]>0){let x=(i>>2)%N,y=i>>13;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 if(Math.min(l,t,N-1-r,N-1-b)<=0)throw Error(n+' clipped')
 fs.writeFileSync('../Y2-08-'+n+'.png',c.toBuffer('image/png'))
 meta.layers.push({n,pivot,clockwiseDegrees:angle,boundsInclusive:[l,t,r,b],center:[(l+r)/2,(t+b)/2]})
}
;(async()=>{
let sign=canvas(),b=canvas(),glow=canvas(),mist=canvas()
sign.getContext('2d').drawImage(await loadImage('sign.png'),397,362)
b.getContext('2d').drawImage(await loadImage('basket.png'),500,958,1048,699)
const bun='M-94 32 Q-100 -7 -23 -43 L-30 -59 Q0 -48 30 -59 L23 -43 Q100 -7 94 32 C90 81 -90 81 -94 32 M-14 -31 Q-38 -11 -42 16 M14 -31 Q38 -11 42 16 M0 -28 V0'
let lamps=[[-256,'#00ceff'],[0,'#ff297a'],[256,'#ff9023']]
for(let [i,[x,col]] of lamps.entries()){
 let light=canvas()
 for(let [target,on] of [[sign,0],[light,1]]){
 let g=target.getContext('2d')
 g.translate(1024+x,560);g.lineJoin=g.lineCap='round'
 let shape=new (require('@napi-rs/canvas').Path2D)(bun+(i===0?'M-147 -31 h-51 M-147 1 h-83 M-147 33 h-51':i===2?'M147 -31 h51 M147 1 h83 M147 33 h51':''))
 for(let [w,c,r] of on?[[14,col,38],[11,col,16],[5,'#fffdea',6]]:[[16,'#030618',0],[11,'#424960',0],[3,'#72748c',0]]){
 g.lineWidth=w;g.shadowColor=col;g.shadowBlur=r;g.strokeStyle=c;g.stroke(shape)}
 g.resetTransform()}
 save(light,'tube-'+(i+1),[1024+x,560]);glow.getContext('2d').drawImage(light,0,0)}
meta.vents=[[914,1183],[1109,1195],[1239,1157]]
let g=mist.getContext('2d')
for(let [i,[x,y]] of meta.vents.entries())for(let j=0;j<110;j++){
 let t=j/110,r=13+t*70,u=x+Math.sin(11*t+i)*t*64,v=y-t*401
 let a=g.createRadialGradient(u,v,0,u,v,r);a.addColorStop(0,'#fff1df');a.addColorStop(1,'#fff1df00')
 g.globalAlpha=.125*(1-t);g.fillStyle=a;g.fillRect(u-r,v-r,2*r,2*r)}
for(let [o,n,p] of [[sign,'neon-sign',[1024,1590]],[b,'steamer',[1024,1644]],[glow,'neon-glow',[1024,560]],[mist,'steam',[1109,1195]]])save(o,n,p)
for(let i=0;i<3;i++){
 let c=canvas(),g=c.getContext('2d');g.drawImage(sign,0,0);g.drawImage(b,0,0)
 if(i)g.drawImage(glow,0,0)
 if(i==2)g.drawImage(mist,0,0)
 save(c,['normal','lit','glow'][i],[1024,1644]);q.fillStyle=i==1?'#fce6d4':'#16204a';q.fillRect(i*400,0,400,400);q.drawImage(c,i*400,0,400,400)}
fs.writeFileSync('../assembly.json',JSON.stringify(meta,null,2));fs.writeFileSync(V+'core.png',sheet.toBuffer('image/png'))
})()
