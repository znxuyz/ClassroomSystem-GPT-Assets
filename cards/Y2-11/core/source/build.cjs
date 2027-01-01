const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
const V='../../../../previews/Y2-11/',N=2048,canvas=()=>createCanvas(N,N),meta={size:N,origin:'top left',center:[1024,1024],scale:1,layers:[]}
const sheet=createCanvas(1200,400),q=sheet.getContext('2d')
function save(c,n,pivot,angle=0){
 let a=c.getContext('2d').getImageData(0,0,N,N).data,l=N,t=N,r=0,b=0
 for(let i=3;i<a.length;i+=4)if(a[i]>0){let x=(i>>2)%N,y=i>>13;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 if(Math.min(l,t,N-1-r,N-1-b)<=0)throw Error(n+' clipped')
 fs.writeFileSync('../Y2-11-'+n+'.png',c.toBuffer('image/png'))
 meta.layers.push({n,pivot,clockwiseDegrees:angle,boundsInclusive:[l,t,r,b],center:[(l+r)/2,(t+b)/2]})
}
;(async()=>{
const red=['#ff7761','#dc2630','#700c21'],navy=['#409ccc','#175196','#081945'],maple=['#fff1b3','#f8b758','#ad491a'],gold=['#fffbd8','#f39b14','#8d3607']
let seed=712,rand=()=>((seed=seed*16807%2147483647)/2147483647)
let body=canvas(),b=body.getContext('2d'),g,parts=[]
function grad(y,h,p,metal=false){
 const a=g.createLinearGradient(0,y,metal?h*.27:0,y+h)
 if(metal)[2,1,0,1,2,1,0,1,2].forEach((j,i)=>a.addColorStop(i/8,p[j]))
 else [0,.15,.8,1].forEach((t,i)=>a.addColorStop(t,p[[0,1,1,2][i]]))
 return a
}
function slab(x,y,w,h,r,p,metal=false){
 g.save();g.translate(x,y);g.beginPath();g.roundRect(0,0,w,h,r)
 g.fillStyle=grad(0,h,p,metal);g.fill();g.strokeStyle=p[2];g.lineWidth=7;g.stroke()
 g.clip()
 if(!metal)for(let i=0;i<h*2;i++){
 let v=rand()*h;g.beginPath();g.moveTo(0,v);g.bezierCurveTo(w*.38,v+rand()*29-14,w*.47,v+rand()*32-16,w,v+rand()*10)
 g.strokeStyle=rand()>.5?'#ffffff19':'#33091020';g.lineWidth=rand()*2;g.stroke()
 }
 g.beginPath();g.roundRect(8,8,w-16,h-16,r*.89);g.strokeStyle='#fff8d396';g.lineWidth=4;g.stroke();g.restore()
}
function disc(x,y,r,p,m=false){slab(x-r,y-r,r*2,r*2,r,p,m)}
function star(x,y,r){
 g.beginPath();for(let i=0;i<10;i++){let a=i*Math.PI/5,h=i%2?r*.49:r;g.lineTo(x+h*Math.sin(a),y-h*Math.cos(a))}
 g.closePath();g.fillStyle=grad(y-r,r*2,gold,false);g.fill();g.strokeStyle='#773710';g.lineWidth=5;g.stroke()
}
function part(n,x,y,draw,parent,at){
 let c=canvas();g=c.getContext('2d');draw();save(c,n,[x,y]);parts.push(c)
 Object.assign(meta.layers.at(-1),{parent,contact:at,phase:parts.length})
 b.save();b.shadowColor='#2007158a';b.shadowBlur=12;b.shadowOffsetY=9;b.drawImage(c,0,0);b.restore()
}
part('chassis',1024,1390,()=>{slab(184,1300,1680,180,41,red);slab(194,1346,1660,44,19,gold,true)},null,null)
part('boiler',701,1050,()=>{
 slab(296,800,810,500,64,navy)
 for(let x of [353,988])slab(x,800,62,500,20,gold,true)
 slab(198,871,98,358,41,maple);disc(701,1050,162,navy);star(701,1050,135)
},'chassis',[701,1300])
part('stack',556,665,()=>{
 slab(446,530,220,270,33,red);slab(394,435,324,120,31,navy);slab(392,505,328,46,20,gold,true);slab(430,736,252,64,19,gold,true)
},'boiler',[556,800])
part('cab',1416,919,()=>{
 slab(1106,538,620,762,38,red);slab(1206,606,420,292,55,maple);slab(1232,632,368,240,38,navy)
 slab(1394,628,44,248,16,maple);slab(1228,730,376,44,16,maple)
 disc(1416,1090,162,navy);disc(1416,1090,129,gold,true);disc(1416,1090,91,navy)
},'chassis',[1416,1300])
part('roof',1416,460,()=>{slab(1016,378,800,160,63,navy);slab(1016,480,800,58,25,gold,true)},'cab',[1416,538])
for(let [i,x] of [456,1024,1592].entries())part('wheel'+i,x,1510,()=>{
 disc(x,1510,229,navy);disc(x,1510,202,gold,true);disc(x,1510,174,red)
 for(let j=0;j<8;j++){g.save();g.translate(x,1510);g.rotate(j*Math.PI/4);slab(-19,-164,38,141,16,maple);g.restore()}
 disc(x,1510,73,navy);disc(x,1510,53,gold,true)
},'chassis',[x,1440])
const spindle=canvas();g=spindle.getContext('2d');disc(1416,1090,84,red);slab(1369,1043,94,94,12,['#322025','#150f25','#070313']);save(spindle,'spindle',[1416,1090])
save(body,'toy-blocks',[1024,1090])
const key=canvas();g=key.getContext('2d')
for(let x of [1234,1598])disc(x,1090,187,gold,true)
g.globalCompositeOperation='destination-out'
for(let x of [1234,1598]){g.beginPath();g.arc(x,1090,104,0,7);g.fill()}
g.globalCompositeOperation='source-over';disc(1416,1090,99,gold,true);disc(1416,1090,64,navy);star(1416,1090,50)
save(key,'windup-key',[1416,1090])
let pin=canvas();g=pin.getContext('2d');slab(1374,1048,84,84,10,gold,true);save(pin,'tenon',[1416,1090])
let all=canvas();g=all.getContext('2d');g.drawImage(body,0,0);g.drawImage(spindle,0,0);g.drawImage(pin,0,0);g.drawImage(key,0,0);save(all,'assembled',[1024,1090])
let glow=canvas();g=glow.getContext('2d');let a=g.createRadialGradient(701,1050,12,701,1050,322);a.addColorStop(0,'#fffacc');a.addColorStop(.33,'#ffc218dc');a.addColorStop(1,'#ff850000');g.fillStyle=a;g.fillRect(370,720,665,665);save(glow,'glow',[701,1050])
meta.socket={center:[1416,1090],square:94,tenon:84,axis:'Z toward viewer',turnTogether:['windup-key','tenon','spindle'],groundY:1742}
b.drawImage(spindle,0,0);for(let [i,c] of [body,all,glow].entries()){if(i===2)q.drawImage(all,800,0,400,400);q.drawImage(c,i*400,0,400,400)}
const test=createCanvas(1200,400),t=test.getContext("2d");for(let i=0;i<6;i++){t.save();t.beginPath();t.rect(i*200,0,200,400);t.clip();t.translate(i*200+100,200);t.scale(.23,.23);t.translate(-1416,-1090);t.drawImage(await loadImage("../Y2-11-toy-blocks.png"),0,0);t.translate(1416,1090);t.rotate(i*Math.PI/5);for(const c of [spindle,pin,key])t.drawImage(c,-1416,-1090);t.restore()}fs.writeFileSync(V+"turn.png",test.toBuffer("image/png"))
fs.writeFileSync(V+'core.png',sheet.toBuffer('image/png'));fs.writeFileSync('../assembly.json',JSON.stringify(meta,null,2))
})()
