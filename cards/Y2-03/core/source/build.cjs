const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
const V='../../../../previews/Y2-03/',N=2048,canvas=()=>createCanvas(N,N),meta={size:N,origin:'top left',center:[1024,1024],scale:1,layers:[]}
const sheet=createCanvas(1200,400),q=sheet.getContext('2d')
function save(c,n,pivot,angle=0){
 let a=c.getContext('2d').getImageData(0,0,N,N).data,l=N,t=N,r=0,b=0
 for(let i=3;i<a.length;i+=4)if(a[i]>0){let x=(i>>2)%N,y=i>>13;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 if(Math.min(l,t,N-1-r,N-1-b)<=0)throw Error(n+' clipped')
 fs.writeFileSync('../Y2-03-'+n+'.png',c.toBuffer('image/png'))
 meta.layers.push({n,pivot,clockwiseDegrees:angle,boundsInclusive:[l,t,r,b],center:[(l+r)/2,(t+b)/2]})
}
;(async()=>{
let layers=[]
for(let [n,f,x,y,w,h] of [['vine','root',256,1000,1536,1024],['petal-left','petal',780,216,550,1100],['petal-right','petal',780,216,550,1100],['bud','bud',397,65,1254,1254],['pollen-glow']]){
 let c=canvas(),g=c.getContext('2d')
 if(f){
 if(n.endsWith('right')){g.translate(N,0);g.scale(-1,1)}
 g.drawImage(await loadImage(f+'.png'),x,y,w,h)
 }else{
 let seed=923,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function light(x,y,r,color){let gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,color);gr.addColorStop(1,color.slice(0,7)+'00');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
 light(1024,695,640,'#ffaaff57')
 for(let i=0;i<185;i++){let a=rand()*6.283,r=395+rand()*360,x=1024+Math.sin(a)*r,y=850+Math.cos(a)*r,d=rand()*8+2;light(x,y,d*5,i%3?'#dfff45be':'#df76ffc4');light(x,y,d,'#ffffcaff')}
 }
 layers.push(c);save(c,n,n=='vine'?[1024,1936]:[1024,1278],n.endsWith('left')?-58:n.endsWith('right')?58:0)
}
for(let k=0;k<3;k++){
 let c=canvas(),g=c.getContext('2d')
 layers.forEach((im,i)=>{g.save();g.translate(1024,1278);g.rotate(meta.layers[i].clockwiseDegrees*k*Math.PI/360);if(i==4)g.globalAlpha=k/2;g.drawImage(im,-1024,-1278);g.restore()})
 save(c,['normal','opening','charged'][k],[1024,1936])
 q.fillStyle=['#16282d','#ede2ce','#182332'][k];q.fillRect(k*400,0,400,400);q.drawImage(c,k*400,0,400,400)
}
meta.references=meta.layers.splice(5);meta.growth="Reveal vine bottom up from y=1936. Anchor bud at (1024,1278), then rotate outer petals and fade in glow. Do not stack references."
fs.writeFileSync('../rig.json',JSON.stringify(meta,null,2));fs.writeFileSync(V+'core.png',sheet.toBuffer('image/png'))
})()
