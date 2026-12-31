const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),S=require('sharp'),hash=require('crypto')
const D='../../../../cards/Y2-03/core/',P='../../../../previews/Y2-03/',F='../Y2-03-fx-spores'
const atlas=createCanvas(4096,4096),A=atlas.getContext('2d'),{sin,cos,exp,PI,pow}=Math
let seed=101,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
const spores=Array.from({length:215},()=>[rnd()*6.28,rnd(),rnd(),rnd(),rnd()])
;(async()=>{
let petal=await loadImage(D+'source/petal.png'),stats=[],hashes=new Set()
for(let f=0;f<64;f++){
let canvas=createCanvas(512,512),c=canvas.getContext('2d')
c.translate(256,256)
let t=f/63,rise=smooth((f+2)/21),decay=(1-smooth((f-19)/44))**.78,flash=exp(-((f-19)**2)/58)
function glow(x,y,r,col,a){
let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00')
c.globalAlpha=clamp(a);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
glow(0,0,17+rise*167,'#92ff43',.24*rise*decay+.56*flash)
for(let i=0;i<11;i++){
c.save();c.rotate(i*2*PI/11+t*1.85)
let L=14+rise*(127+18*sin(i*4))+46*t
c.globalAlpha=decay*(.22+.78*rise)
c.strokeStyle=i%2?'#bbff51':'#65ffcb'
c.shadowColor=c.strokeStyle;c.shadowBlur=7
c.lineWidth=1.9
c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.72,0,L,L*.32);c.stroke()
for(let k=1;k<8;k++){
let u=k/9,x=L*(1.44*u-.44*u*u),y=L*.32*u*u
c.lineWidth=1.12
for(let j of [-1,1]){
c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+13*rise,y+6*rise,x+23*rise,y+(8+j*16)*rise);c.stroke()
}}
c.restore()
}
for(let i=0;i<14;i++){
let u=smooth((f-i%4)/32),r=6+u*(137+17*sin(i*3)),h=(14+rise*78)*(1-.42*u)
c.save();c.rotate(i*2*PI/14+t*2.7);c.translate(0,-r);c.rotate(u*1.38)
c.globalAlpha=(.15+.85*rise)*(1-smooth((f-19)/28))
c.drawImage(petal,-h*.22,-h,h*(.33+.21*cos(i+t*7)),h)
c.restore()
}
glow(0,0,20+92*flash,'#ffffbe',.22*decay+flash*.74)
for(let [a,b,d,e,z] of spores){
let u=clamp((f-14*b)/49),r=(55+149*d)*(1-(1-u)**3),w=a+u*(1.3+e)
let x=r*cos(w),y=r*sin(w)-22*u*u,s=1+4*z*z,op=smooth(u*7)*decay*(.7+.3*sin(30*u+a))
if(!op)continue
glow(x,y,s*3.7,b<.47?'#d05aff':'#adff24',op)
c.save();c.translate(x,y);c.rotate(w+u*6);c.globalAlpha=op;c.fillStyle=b<.47?'#ffdcff':'#faffad'
c.beginPath();c.ellipse(0,0,s*.68,s*1.39,0,0,2*PI);c.fill();c.restore()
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
if(hashes.size!==64||stats.some(x=>x[2])||stats[63][1])throw Error("atlas QA")
let max=stats.reduce((a,b)=>a[1]>b[1]?a:b)
console.log(max,hashes.size,stats.filter(x=>x[2]).map(x=>x.slice(0,3)))
fs.writeFileSync(P+'frames.csv','frame,alphaSum,maxBorderAlpha,sha256rgba\n'+stats.map(x=>x.join(',')).join('\n'))
fs.writeFileSync(F+'.png',atlas.toBuffer('image/png'))
await S(F+'.png').webp({lossless:true}).toFile(F+'.webp')
await S(F+'.png').resize(1024).flatten({background:'#182032'}).png().toFile(P+'sheet.png')
fs.writeFileSync('../manifest.json',JSON.stringify({themeId:'Y2-03',effect:'spores',file:F.slice(3)+'.png',width:4096,height:4096,columns:8,rows:8,frames:64,frameWidth:512,frameHeight:512,fps:24,loop:false,frameOrder:'row-major-left-to-right',pivot:[.5,.5],recommendedBlend:'normal',alpha:true,peakFrameOneBased:max[0],sha256:hash.createHash('sha256').update(fs.readFileSync(F+'.png')).digest('hex')},null,2))
})()
