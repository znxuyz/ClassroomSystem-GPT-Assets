// Noto Sans CJK TC Bold, SIL OFL 1.1
const {createCanvas}=require('@napi-rs/canvas'),S=require('sharp')
let a=createCanvas(3200,960),g=a.getContext('2d');g.scale(2,2)
let seed=402,rnd=()=>((seed=16807*seed%2147483647)/2147483647)
function line(x,y,X,Y,d){
if(!d)return g.lineTo(X,Y)
let u=(x+X)/2,v=(y+Y)/2+(rnd()-.5)*(X-x)*.32
line(x,y,u,v,d-1);line(u,v,X,Y,d-1)}
for(let i=0;i<2;i++){
g.beginPath();g.moveTo(48,247);line(48,247,260,138+i*195,4)
for(let j=0;j<5;j++)line(260+j*211,138+i*195,471+j*211,138+i*195,5)
line(1315,138+i*195,1552,237,5)
for(let [c,w] of [['#1d2359',12],['#3463fe',8],['#70faff',4],['#ffffff',1.7]]){
g.shadowColor='#5079ff';g.shadowBlur=29;g.lineWidth=w;g.strokeStyle=c;g.stroke()}}
g.shadowBlur=0;g.font='bold 224px "Noto Sans CJK TC"';g.textAlign='center';g.lineJoin='round'
Array.from('雷雨天氣精靈').forEach((ch,i)=>{
g.save();g.translate(204+i*238,233+Math.abs(2.5-i)*5);g.transform(1,0,-.11,1.14,0,0)
let grad=g.createLinearGradient(0,-111,0,110)
for(let [t,c] of [[0,'#5087fe'],[.21,'#bbfcff'],[.43,'#ffffff'],[.44,'#7baaff'],[.53,'#4054bf'],[.8,'#aa96ff'],[1,'#eaffff']])grad.addColorStop(t,c)
for(let [w,c,y] of [[24,'#0a1032',12],[21,'#6842c0',10],[17,'#232b77',7],[16,'#38dfff',1],[11,'#15163f',0],[3,'#1831a1',3],[1.6,'#f8ffff',-1],[0,grad,0]]){
g.lineWidth=w||1;g.fillStyle=g.strokeStyle=c
if(w)g.strokeText(ch,0,85+y);g.fillText(ch,0,85+y)}
g.restore()})
g.globalCompositeOperation='destination-over';for(let side of [-1,1]){
g.save();g.translate(800,228);g.scale(side,1)
g.beginPath();g.moveTo(649,-196);for(let [x,y] of [[450,-75],[572,-92],[504,-45],[730,-134],[615,-130]])g.lineTo(x,y);g.closePath()
g.lineWidth=8;g.strokeStyle='#191e55'
let m=g.createLinearGradient(0,-190,0,-45);m.addColorStop(0,'#fffcc9');m.addColorStop(.5,'#ffbb3c');m.addColorStop(1,'#ff7625')
g.fillStyle=m;g.fill();g.stroke();g.restore()}
;(async()=>{let p='../Y2-04-title'
await S(a.toBuffer('image/png')).resize(1600).png().toFile(p+'.png')
await S(p+'.png').webp({lossless:true}).toFile(p+'.webp')})()
