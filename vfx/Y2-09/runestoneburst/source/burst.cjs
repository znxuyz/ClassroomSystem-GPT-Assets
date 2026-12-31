const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),S=require('sharp'),hash=require('crypto')
const D='../../../../cards/Y2-09/core/',P='../../../../previews/Y2-09/',F='../Y2-09-fx-runestoneburst'
const atlas=createCanvas(4096,4096),A=atlas.getContext('2d'),{sin,cos,exp,PI,pow}=Math
let seed=101,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
;(async()=>{
let hashes=new Set(),stats=[],bits=Array.from({length:198},()=>[rnd()*PI*2,rnd(),rnd(),rnd()])
const pieces=await Promise.all(Array.from({length:8},(_,i)=>loadImage(D+'Y2-09-piece-'+i+'.png')))
const crack=await loadImage(D+'Y2-09-fracture.png')
for(let f=0;f<64;f++){
let canvas=createCanvas(512,512),c=canvas.getContext('2d')
function glow(x,y,r,col,a){
let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00')
c.globalAlpha=clamp(a);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
c.translate(256,256)
let t=f-13,p=exp(-((f-20)**2)/31),fade=smooth((63-f)/18)
glow(0,0,90+132*p,'#ffbd32',p*.91+.1*fade)
bits.forEach(([a,b,d,e],i)=>{
 let h=t-b*6;if(h<0)return
 let r=18+(1-exp(-h*.105))*(56+107*d),x=cos(a)*r,y=sin(a)*r+.059*h*h
 let alpha=fade*smooth(h/6)*smooth((236-Math.hypot(x,y))/44)
 if(i<100){glow(x,y,16+23*b,'#cfa262',alpha*.4*exp(-h*.047));return}
 c.save();c.translate(x,y);c.rotate(a+h*d*.24);c.globalAlpha=alpha
 let w=2+b*7;c.beginPath();c.moveTo(-w,-.4*w);c.lineTo(w,-w);c.lineTo(w*.57,w*.51);c.lineTo(-.8*w,w);c.closePath()
 c.fillStyle=i%4?'#5e5648':'#ffb322';c.fill();c.strokeStyle='#ffeabc';c.stroke();c.restore()
})
let h=Math.max(0,t)
for(let [i,img] of pieces.entries()){
 let a=(i+.5)*PI/4-PI-.13,r=113*(1-exp(-h*.083)),s=1-.73*smooth(h/34)
 c.save();c.translate(r*cos(a),r*sin(a)+.022*h*h)
 c.rotate(h*.026*(i%2?-1:1));c.scale(s,s)
 c.globalAlpha=(.045+.955*smooth(f/16))*smooth((43-f)/17)
 c.drawImage(img,-150,-150,300,300);c.restore()
}
if(f<19){
 c.save();c.globalAlpha=smooth(f/10)*smooth((19-f)/6);c.shadowBlur=12;c.shadowColor='#ff9c10'
 for(let i=0;i<4;i++)c.drawImage(crack,-150,-150,300,300);c.restore()}
for(let i=0;i<3;i++){
 c.save();c.rotate(PI/4);let w=18+i*17+33*smooth(h/11)
 c.globalAlpha=smooth(t/6)*smooth((46-f)/24);c.strokeStyle=i==1?'#ffa00b':'#fff4a8';c.lineWidth=i==1?6:2
 c.shadowColor='#ff7f17';c.shadowBlur=9;c.strokeRect(-w,-w,w*2,w*2);c.restore()}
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
fs.writeFileSync('../manifest.json',JSON.stringify({themeId:'Y2-09',effect:'runestoneburst',file:F.slice(3)+'.png',width:4096,height:4096,columns:8,rows:8,frames:64,frameWidth:512,frameHeight:512,fps:24,loop:false,frameOrder:'row-major-left-to-right',pivot:[.5,.5],recommendedBlend:'normal',alpha:true,peakFrameOneBased:max[0],sha256:hash.createHash('sha256').update(fs.readFileSync(F+'.png')).digest('hex')},null,2))
})()
