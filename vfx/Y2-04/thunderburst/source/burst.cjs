const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),S=require('sharp'),hash=require('crypto')
const D='../../../../cards/Y2-04/core/',P='../../../../previews/Y2-04/',F='../Y2-04-fx-thunderburst'
const atlas=createCanvas(4096,4096),A=atlas.getContext('2d'),{sin,cos,exp,PI,pow}=Math
let seed=101,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
let drops=Array.from({length:151},()=>[rnd(),rnd(),rnd(),rnd(),rnd()])
function fork(x,y,X,Y,k){
 if(!k)return [[x,y],[X,Y]]
 let a=(rnd()-.5)*.58,u=(x+X)/2+(Y-y)*a,v=(y+Y)/2+(x-X)*a
 return fork(x,y,u,v,k-1).slice(0,-1).concat(fork(u,v,X,Y,k-1))}
let rays=[]
for(let i=0;i<10;i++){
let a=i*.628+rnd()*.25,r=147+rnd()*58,p=fork(0,0,r*cos(a),r*sin(a),6)
rays.push([p,0,3])
for(let j of [16,29,43]){
let [x,y]=p[j],b=a+(j==29?-.75:.8)
rays.push([fork(x,y,x+61*cos(b),y+61*sin(b),4),j/64,1.15])}}
;(async()=>{
let stats=[],hashes=new Set()
for(let f=0;f<64;f++){
let canvas=createCanvas(512,512),c=canvas.getContext('2d')
c.translate(256,256)
let flash=exp(-((f-19)**2)/15),fade=(1-smooth((f-19)/44))**.66
function glow(x,y,r,col,a){
let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00')
c.globalAlpha=clamp(a);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
glow(0,0,22+f*.92+flash*132,'#4855ff',(.38+flash*.55)*fade)
for(let j=0;j<3;j++){
let t=clamp((f-12-j*4)/38),r=12+214*(1-(1-t)**2)
if(!t)continue
c.save();c.scale(1,.58+j*.16);c.globalAlpha=.83*(1-t)**1.7
for(let i=0;i<2;i++){
 c.strokeStyle=i?'#bfffff':'#5080ff88';c.lineWidth=i?1.9:10;c.beginPath();c.arc(0,0,r,0,2*PI);c.stroke()}
c.restore()}
for(let [p,start,w] of rays){
let u=clamp(((f+1)/19-start)/(1-start)),tail=smooth((f-20)/18)
if(u<=tail)continue
c.globalAlpha=(.23+flash*.77)*(1-tail)
c.beginPath()
for(let j=Math.floor(tail*(p.length-1));j<=Math.ceil(u*(p.length-1));j++){
let [x,y]=p[j];c.lineTo(x+2*sin(f*.74+j)*sin(j*PI/(p.length-1)),y)}
for(let [k,color] of [[5,'#322aff40'],[2,'#46beffa1'],[.72,'#ebffff']]){
c.strokeStyle=color;c.lineWidth=k*w;c.lineJoin='round';c.stroke()}}
glow(0,0,12+flash*86,'#eeffff',.34*fade+.65*flash)
for(let [a,b,d,e,z] of drops){
let u=clamp((f-11-8*z)/44),v=1-exp(-3*u),x=cos(a*6.28)*(60+131*b)*v+30*u*u,y=sin(a*6.28)*(50+103*b)*v-173*e*u+197*u*u
let opacity=fade*smooth(u*8)*clamp((238-Math.hypot(x,y))/31)
if(!opacity)continue
let l=1+3*d
c.save();c.translate(x,y);c.rotate(Math.atan2(sin(a*6.28)*3*(50+103*b)*(1-v)-173*e+394*u,cos(a*6.28)*3*(60+131*b)*(1-v)+60*u))
c.scale(l*(3-1.8*u),l);c.globalAlpha=opacity;c.fillStyle='#529bffc0';c.beginPath();c.arc(0,0,1,0,2*PI);c.fill()
c.fillStyle='#ecffff';c.beginPath();c.ellipse(.21,-.29,.52,.34,0,0,2*PI);c.fill();c.restore()}
let data=c.getImageData(0,0,512,512).data,sum=0,edge=0
for(let k=3;k<data.length;k+=4){
 let i=k>>2,x=i%512,y=i>>9
 sum+=data[k]
 if(x==0||x==511||y==0||y==511)edge=Math.max(edge,data[k])
}
let digest=hash.createHash('sha256').update(data).digest('hex');hashes.add(digest)
stats.push([f+1,sum,edge,digest]);A.drawImage(canvas,f%8*512,(f>>3)*512)
}
if(hashes.size!==64||stats.some(x=>x[2])||stats[63][1])throw Error("atlas QA")
let max=stats.reduce((a,b)=>a[1]>b[1]?a:b)
console.log(max,hashes.size,stats.filter(x=>x[2]).map(x=>x.slice(0,3)))
fs.writeFileSync(P+'frames.csv','frame,alphaSum,maxBorderAlpha,sha256rgba\n'+stats.map(x=>x.join(',')).join('\n'))
fs.writeFileSync(F+'.png',atlas.toBuffer('image/png'))
await S(F+'.png').webp({lossless:true}).toFile(F+'.webp')
await S(F+'.png').resize(1024).flatten({background:'#182032'}).png().toFile(P+'sheet.png')
fs.writeFileSync('../manifest.json',JSON.stringify({themeId:'Y2-04',effect:'thunderburst',file:F.slice(3)+'.png',width:4096,height:4096,columns:8,rows:8,frames:64,frameWidth:512,frameHeight:512,fps:24,loop:false,frameOrder:'row-major-left-to-right',pivot:[.5,.5],recommendedBlend:'normal',alpha:true,peakFrameOneBased:max[0],sha256:hash.createHash('sha256').update(fs.readFileSync(F+'.png')).digest('hex')},null,2))
})()
