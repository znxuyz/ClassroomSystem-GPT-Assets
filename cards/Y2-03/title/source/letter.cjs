// Noto Serif CJK TC Bold, SIL OFL 1.1, fonts-noto-cjk
const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),S=require('sharp')
let a=createCanvas(3200,960),g=a.getContext('2d');g.scale(2,2)
;(async()=>{
let petal=await loadImage('../../core/source/petal.png')
for(let side of [1,-1]){
g.save();g.translate(side===1?215:1385,362);g.scale(side,1)
for(let i=0;i<5;i++){g.save();g.rotate(-1.86+i*.42);let l=[163,191,231,229,201][i];g.drawImage(petal,-l*.23,-l,l*.5,l);g.restore()}
g.restore()}
let grad=g.createLinearGradient(0,70,0,382)
for(let [t,c] of [[0,'#fffce2'],[.35,'#edffa7'],[.52,'#c4ee4b'],[.54,'#9fdf3d'],[.87,'#50db93'],[1,'#e2ffbc']])grad.addColorStop(t,c)
g.font='bold 304px "Noto Serif CJK TC"';g.textAlign='center';g.lineJoin='round'
for(let [w,c,dy] of [[32,'#0f2533',10],[28,'#5c3380',6],[23,'#e7ce87',0],[18,'#073a35',0],[7,'#215332',6],[4,'#58a248',3],[3,'#fffdcb',-2],[0,grad,0]]){
Array.from('變異花園').forEach((ch,i)=>{
g.lineWidth=w||1;g.strokeStyle=c;g.fillStyle=c
let x=326+316*i,y=345+(i==0||i==3?19:0)+dy
if(w)g.strokeText(ch,x,y);g.fillText(ch,x,y)
})}
g.globalCompositeOperation='source-atop'
for(let i=0;i<4;i++){
g.save();g.translate(326+316*i,365)
g.strokeStyle='#faffbc77';g.lineWidth=1.3
for(let j=-5;j<=5;j++){g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(20*j,-160,32*j,-300);g.stroke()}
g.restore()}
g.globalCompositeOperation='source-over'
for(let side of [-1,1]){
g.save();g.translate(800,417);g.scale(side,1)
for(let [c,w] of [['#183336',9],['#a2d74f',5],['#fffa9d',1]]){
g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(188,-79,408,93,601,-37);g.stroke()}
g.restore()}
g.drawImage(petal,780,369,40,80)
let p='../Y2-03-title'
await S(a.toBuffer('image/png')).resize(1600).png().toFile(p+'.png')
await S(p+'.png').webp({lossless:true}).toFile(p+'.webp')
})()
