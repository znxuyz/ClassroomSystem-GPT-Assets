const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),S=require('sharp'),hash=require('crypto')
const D='../../../../cards/Y2-05/core/',P='../../../../previews/Y2-05/',F='../Y2-05-fx-crystalburst'
const atlas=createCanvas(4096,4096),A=atlas.getContext('2d'),{sin,cos,exp,PI,pow}=Math
let seed=101,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
const fragments=Array.from({length:108},()=>[rnd()*2*PI,rnd(),rnd(),rnd(),rnd()])
;(async()=>{
let im=await loadImage(D+'source/gems.png'),stats=[],hashes=new Set()
let cells=[0,1,2].map(i=>{let c=createCanvas(128,256);c.getContext('2d').drawImage(im,i*512,0,512,1024,0,0,128,256);return c})
for(let f=0;f<64;f++){
let canvas=createCanvas(512,512),c=canvas.getContext('2d')
c.translate(256,256)
let flash=exp(-((f-19)**2)/14),fade=(1-smooth((f-19)/44))**.65,rise=smooth((f+2)/21)
function glow(x,y,r,col,a){
let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00')
c.globalAlpha=clamp(a);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
glow(0,0,16+rise*149,'#206cfa',fade*.48)
for(let j=0;j<9;j++){
let a=j*2*PI/9+.09,h=rise*(j%2?82:114),u=clamp((f-19)/36)
c.save();c.rotate(a);c.translate(0,-u*151);c.rotate((j%2?1:-1)*u*4)
c.globalAlpha=1-smooth(u)
c.drawImage(cells[j%3],-h*.25,-h,h*.5,h);c.restore()}
for(let [a,r,z,d,h] of fragments){
let t=clamp((f-14-6*d)/43),l=(1-(1-t)**2)*(83+r*138),x=cos(a)*l,y=sin(a)*l-87*t+135*t*t
let s=(4+37*z**3)*(1-.26*t),op=smooth(t*10)*fade*clamp((233-Math.hypot(x,y))/32)
if(!op)continue
c.save();c.translate(x,y);c.rotate(a+PI/2)
let col=['#67ffef','#6685ff','#8affcc'][Math.floor(h*3)]
c.globalAlpha=op*(1-t)*.57;c.strokeStyle=col;c.lineWidth=1.4;c.beginPath();c.moveTo(0,0);c.lineTo(0,Math.min(l,81*(1-t)));c.stroke()
c.rotate((d-.5)*16*t);c.scale(.2+.8*Math.abs(cos(t*9+a)),1)
c.globalAlpha=op;c.drawImage(cells[Math.floor(h*3)],-s*.34,-s*.5,s*.68,s)
if(cos(t*31+a)>.83)glow(0,0,s*.85,'#caffff',.66*op)
c.restore()}
glow(0,0,23+flash*102,'#7fffee',flash*.91)
for(let j=0;j<16;j++){
let h=flash*(j%4==0?211:113+33*sin(j))
c.save();c.rotate(j*PI/8+.28);c.globalAlpha=flash*(j%4==0?.91:.52)
c.fillStyle=j%2?'#83ffff':'#f3fffe';c.beginPath();c.moveTo(-6,0);c.lineTo(0,h);c.lineTo(6,0);c.fill();c.restore()}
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
fs.writeFileSync('../manifest.json',JSON.stringify({themeId:'Y2-05',effect:'crystalburst',file:F.slice(3)+'.png',width:4096,height:4096,columns:8,rows:8,frames:64,frameWidth:512,frameHeight:512,fps:24,loop:false,frameOrder:'row-major-left-to-right',pivot:[.5,.5],recommendedBlend:'normal',alpha:true,peakFrameOneBased:max[0],sha256:hash.createHash('sha256').update(fs.readFileSync(F+'.png')).digest('hex')},null,2))
})()
