const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
const V='../../../../previews/Y2-04/',N=2048,canvas=()=>createCanvas(N,N),meta={size:N,origin:'top left',center:[1024,1024],scale:1,layers:[]}
const sheet=createCanvas(1200,400),q=sheet.getContext('2d')
function save(c,n,pivot,angle=0){
 let a=c.getContext('2d').getImageData(0,0,N,N).data,l=N,t=N,r=0,b=0
 for(let i=3;i<a.length;i+=4)if(a[i]>0){let x=(i>>2)%N,y=i>>13;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 if(Math.min(l,t,N-1-r,N-1-b)<=0)throw Error(n+' clipped')
 fs.writeFileSync('../Y2-04-'+n+'.png',c.toBuffer('image/png'))
 meta.layers.push({n,pivot,clockwiseDegrees:angle,boundsInclusive:[l,t,r,b],center:[(l+r)/2,(t+b)/2]})
}
;(async()=>{
let layers=[],em=[1024,658],tip=[1024,1192],foot=[1024,1976],seed=58672,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
for(let [n,f,x,y,w,h,p] of [['bank-left','wisp',85,190,975,325,[572,352]],['bank-right','wisp',975,253,1000,333,[1475,420]],['stormcloud','mass',132,44,1774,887,em],['weather-vane','vane',412,1180,1224,816,foot]]){
let a=canvas();a.getContext('2d').drawImage(await loadImage(f+'.png'),x,y,w,h)
save(a,n,p);layers.push(a)}
let bolt=canvas(),fork=canvas(),contact=canvas()
function split(a,b,d){
 if(!d)return [a,b]
 let dx=b[0]-a[0],dy=b[1]-a[1],r=.56*(rnd()-.5),m=[a[0]+dx*.5+r*dy,a[1]+dy*.5-r*dx]
 return [...split(a,m,d-1).slice(0,-1),...split(m,b,d-1)]}
function strike(c,points,size){
 let g=c.getContext('2d');g.lineJoin='miter';g.lineCap='round'
 for(let [s,color,b] of [[1.6,'#177aff31',52],[.97,'#05ccff59',25],[.72,'#a5ffffcc',11],[.43,'#ffffff',3]]){
 g.strokeStyle=color;g.shadowColor='#179cff';g.shadowBlur=b;g.lineWidth=s*size
 g.beginPath();points.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}}
let path=split(em,tip,7);strike(bolt,path,10)
for(let i=0;i<12;i++){
 let p=path[8+i*8],sign=i%2?1:-1
 let q=split(p,[p[0]+sign*(125+285*rnd()),p[1]+183*rnd()],6)
 strike(fork,q,1.3+2*rnd())
 for(let k of [17,46])strike(fork,split(q[k],[q[k][0]+sign*85,q[k][1]+100*rnd()],4),.93)}
for(let [x,y] of [tip,em]){
 let g=contact.getContext('2d'),gr=g.createRadialGradient(x,y,0,x,y,212)
 gr.addColorStop(0,'white');gr.addColorStop(.12,'#83ffffea');gr.addColorStop(1,'#075cff00')
 g.fillStyle=gr;g.fillRect(x-212,y-212,424,424)}
for(let [a,n] of [[fork,'branches'],[bolt,'lightning-core'],[contact,'contact']]){save(a,n,tip);layers.push(a)}
for(let k=0;k<3;k++){
let a=canvas(),g=a.getContext('2d')
layers.forEach((l,i)=>{if(i>3&&k<2)return;g.globalAlpha=i==2&&!k?.14:1;g.drawImage(l,!k&&i<2?(i?55:-55):0,0)})
save(a,['gather','normal','charged'][k],foot)
q.fillStyle=['#162039','#e9e2d5','#172638'][k];q.fillRect(k*400,0,400,400);q.drawImage(a,k*400,0,400,400)}
meta.references=meta.layers.splice(7);Object.assign(meta,{em,tip,foot,arrowAxis:[1024,1558],initialBankOffsetsX:[-55,55]})
fs.writeFileSync('../rig.json',JSON.stringify(meta,null,2));fs.writeFileSync(V+'core.png',sheet.toBuffer('image/png'))
})()
