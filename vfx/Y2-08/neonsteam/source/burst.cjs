const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),S=require('sharp'),hash=require('crypto')
const D='../../../../cards/Y2-08/core/',P='../../../../previews/Y2-08/',F='../Y2-08-fx-neonsteam'
const atlas=createCanvas(4096,4096),A=atlas.getContext('2d'),{sin,cos,exp,PI,pow}=Math
let seed=101,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
;(async()=>{
let hashes=new Set(),stats=[],bits=Array.from({length:270},()=>[rnd(),rnd(),rnd(),rnd()])
for(let f=0;f<64;f++){
let canvas=createCanvas(512,512),c=canvas.getContext('2d')
function glow(x,y,r,col,a){
let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00')
c.globalAlpha=clamp(a);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
let fade=smooth((63-f)/13)*(1-.55*smooth((f-17)/15))
bits.forEach(([a,b,d,e],i)=>{
 let h=f+1-a*11;if(h<0)return
 let [u,v]=[[202,416],[251,419],[283,409]][i%3],side=i%2?1:-1
 let speed=i<144?1:1.6
 let t=(1-exp(-h*.065*speed)),r=8+t*(23+19*d),x=u+side*(25+103*e)*t+20*t*sin(h*.25+b*7),y=v-(95+184*b)*t-h*1.1+12*t*cos(h*.49+d*4)
 let alpha=fade*smooth(h/6)*smooth((y-r)/34)*smooth((Math.min(x,512-x)-r)/20)*exp(-h*.025)
 let col=side>0?'#11ecff':'#ff3187'
 if(i<144){glow(x,y,r,i%4?'#fff2dc':col,.29*alpha)}
 else{glow(x,y,6+d*10,col,.91*alpha);c.fillStyle=i%3?col:'#fffde4';c.globalAlpha=alpha;c.beginPath();c.arc(x,y,1.5+d*3,0,7);c.fill()}
})
for(let side of [-1,1])for(let j=0;j<3;j++){
 let t=f-4*j,alpha=smooth(t/6)*smooth((38-t)/23),h=clamp(t/17)
 if(!alpha)continue
 let col=side>0?'#09dfff':'#ff2384'
 c.save();c.translate(244,414);c.scale(side,1)
 c.beginPath()
 for(let k=0;k<=160;k++){
 let u=k/160*h,a=5.4*u+.044*t+j*.35
 let x=16+j*9+u*(111+41*sin(a)+t*.99)+19*sin(10*u)*u,y=-u*(196+j*41+t*1.26+26*cos(a))
 if(!k)c.moveTo(x,y);else c.lineTo(x,y)}
 c.lineCap='round'
 for(let [w,b,o] of [[16,col,.18],[6,col,.91],[2,'#fffdea',.92]]){
 c.globalAlpha=o*alpha;c.lineWidth=w;c.strokeStyle=b;c.stroke()}
 c.restore()
}
let data=c.getImageData(0,0,512,512).data,sum=0,edge=0
for(let k=3;k<data.length;k+=4){
 let i=k>>2,x=i%512,y=i>>9
 sum+=data[k]
 if(x==0||x==511||y==0||y==511)edge=Math.max(edge,data[k])
}
let digest=hash.createHash('sha256').update(data).digest('hex');hashes.add(digest)
stats.push([f+1,sum,edge,digest]);A.drawImage(canvas,f%8*512,(f>>3)*512)
}
console.log(hashes.size,stats.filter(v=>v[2]||!v[1]).map(v=>v.slice(0,3)))
if(hashes.size!==64||stats.some(x=>x[2])||stats[63][1])throw Error("atlas QA")
let max=stats.reduce((a,b)=>a[1]>b[1]?a:b)
console.log(max,hashes.size,stats.filter(x=>x[2]).map(x=>x.slice(0,3)))
fs.writeFileSync(P+'frames.csv','frame,alphaSum,maxBorderAlpha,sha256rgba\n'+stats.map(x=>x.join(',')).join('\n'))
fs.writeFileSync(F+'.png',atlas.toBuffer('image/png'))
await S(F+'.png').webp({lossless:true}).toFile(F+'.webp')
await S(F+'.png').resize(1024).flatten({background:'#182032'}).png().toFile(P+'sheet.png')
fs.writeFileSync('../manifest.json',JSON.stringify({themeId:'Y2-08',effect:'neonsteam',file:F.slice(3)+'.png',width:4096,height:4096,columns:8,rows:8,frames:64,frameWidth:512,frameHeight:512,fps:24,loop:false,frameOrder:'row-major-left-to-right',pivot:[244/512,414/512],recommendedBlend:'normal',alpha:true,peakFrameOneBased:max[0],sha256:hash.createHash('sha256').update(fs.readFileSync(F+'.png')).digest('hex')},null,2))
})()
