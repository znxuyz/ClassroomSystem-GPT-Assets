const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),S=require('sharp'),hash=require('crypto')
const D='../../../../cards/Y2-07/core/',P='../../../../previews/Y2-07/',F='../Y2-07-fx-graffitiburst'
const atlas=createCanvas(4096,4096),A=atlas.getContext('2d'),{sin,cos,exp,PI,pow}=Math
let seed=101,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
;(async()=>{
let hashes=new Set(),stats=[],bits=Array.from({length:320},(_,i)=>[rnd(),rnd(),rnd(),rnd(),rnd()])
const palette=['#ff6811','#00cafe','#c5f413','#993dff','#ff3564']
for(let f=0;f<64;f++){
let canvas=createCanvas(512,512),c=canvas.getContext('2d')
function glow(x,y,r,col,a){
let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00')
c.globalAlpha=clamp(a);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
c.translate(256,326)
let fade=smooth((63-f)/20)
bits.forEach(([a,b,d,e,g],i)=>{
 let h=f-7*b,sg=i%2?1:-1,col=palette[i%5]
 if(i<58){
  glow(sg*(14+a*187)*(1-exp(-f*.11)),d*29-1-f*e*.6,16+g*20,'#f5dcb8',.52*exp(-f*.068)*fade)
  return}
 if(h<=0)return
 let u=(1-exp(-h*.115)),x=sg*(25+163*a)*u,y=-(25+247*d)*u+.081*h*h
 let alpha=fade*smooth(h/5)*smooth((146-y)/40)
 c.save();c.translate(x,y)
 if(i<83){
  for(let j=0;j<22;j++){
   let z=j*.34+h*.27+5*g
   c.globalAlpha=alpha*(.7+.3*cos(z));c.fillStyle=cos(z)>0?col:'#fff8d4'
   c.beginPath();c.ellipse(9*sin(z)+j*.45*sg,j*1.84,3.5+1.7*cos(z),2.24,.64*cos(z),0,PI*2);c.fill()
  }
 }else if(i<120){
  c.rotate(Math.atan2(y,x));c.globalAlpha=alpha*smooth((40-f)/17)
  let l=Math.hypot(x,y)*(.5+e*.43),w=4+g*13
  c.fillStyle=col;c.beginPath();c.moveTo(-l,0);c.lineTo(-l*.44,-w*.72);c.lineTo(-l*.46,-w*.23)
  c.bezierCurveTo(-l*.24,-w*.16,-10,-w*1.65,2,-w*.81)
  c.bezierCurveTo(18,w*.4,0,w*1.2,-14,w*.69);c.lineTo(-l,0);c.fill()
  c.fillStyle='#ffffffae';c.beginPath();c.ellipse(0,-.56*w,4,1.4,0,0,7);c.fill()
 }else{
  c.rotate(Math.atan2(y,x));c.globalAlpha=alpha*(.74+.26*g)*smooth((54-f)/18)
  c.fillStyle=col;c.beginPath();c.ellipse(0,0,i%7?1+5*g:15,1+3*e,0,0,7);c.fill()
 }
 c.restore()
})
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
fs.writeFileSync('../manifest.json',JSON.stringify({themeId:'Y2-07',effect:'graffitiburst',file:F.slice(3)+'.png',width:4096,height:4096,columns:8,rows:8,frames:64,frameWidth:512,frameHeight:512,fps:24,loop:false,frameOrder:'row-major-left-to-right',pivot:[.5,.63671875],recommendedBlend:'normal',alpha:true,peakFrameOneBased:max[0],sha256:hash.createHash('sha256').update(fs.readFileSync(F+'.png')).digest('hex')},null,2))
})()
