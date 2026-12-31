const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),S=require('sharp'),hash=require('crypto')
const D='../../../../cards/Y2-06/core/',P='../../../../previews/Y2-06/',F='../Y2-06-fx-qiburst'
const atlas=createCanvas(4096,4096),A=atlas.getContext('2d'),{sin,cos,exp,PI,pow}=Math
let seed=101,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
;(async()=>{
let hashes=new Set(),stats=[],bits=Array.from({length:156},(_,i)=>[rnd()*PI*2,95+115*rnd(),rnd(),rnd()])
for(let f=0;f<64;f++){
let canvas=createCanvas(512,512),c=canvas.getContext('2d')
function glow(x,y,r,col,a){
let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00')
c.globalAlpha=clamp(a);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
c.translate(256,256)
const t=f-13,fade=smooth((63-f)/17),p=exp(-((t-6)**2)/23)
glow(0,0,54+121*p,'#8bfecf',.9*p+.17*exp(-t*t/85))
glow(0,0,85,'#fffac4',p)
for(let k=0;k<3;k++){
 let h=t-k*4,r=h<0?9-h*3:213*(1-exp(-h*.135))+9,a=h<0?.35*smooth((22+h)/20):exp(-h*.093)
 c.globalAlpha=a*fade
 let g=c.createRadialGradient(0,0,r*.72,0,0,r)
 ;['#00755800','#107357aa','#d3ffe1','#fff9c3','#d09c2400'].forEach((s,i)=>g.addColorStop([0,.64,.84,.88,1][i],s))
 c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2)
 for(let m=0;m<10;m++){
 let v=m*PI/5+h*.047+k*.4
 c.beginPath();c.arc(0,0,r*(.84+.17*sin(8*v+h*.16)),v,v+.39)
 c.lineWidth=(1+m%4)*1.15;c.strokeStyle=m%2?'#ffffde':'#ffc54a';c.stroke()
 }}
bits.forEach(([v,d,b,u],i)=>{
 let h=t-b*6;if(h<0)return
 let l=(1-exp(-h*.103))*d,w=v+.45*sin(h*.084+u),x=l*cos(w),y=l*sin(w)+.041*h*h
 if(i>=32){glow(x*.94,l*sin(w)*.25+73,3+b*12,'#ffce86',.58*fade*exp(-h*.075));return}
 c.save();c.translate(x,y);c.rotate(w+h*.115);c.scale(.7+u,.33+.8*Math.abs(cos(h*.22+v)))
 c.globalAlpha=fade*smooth((239-Math.hypot(x,y))/28)*smooth(h/3)
 c.beginPath();c.moveTo(-14,0);c.quadraticCurveTo(0,-10,14,0);c.quadraticCurveTo(-3,8,-14,0)
 c.fillStyle=i%4?'#338645':'#db7b13';c.fill()
 c.lineTo(14,0);c.fillStyle=i%4?'#afe358':'#ffdc61';c.fill()
 c.strokeStyle='#ffe88e';c.lineWidth=.72;c.stroke();c.restore()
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
fs.writeFileSync('../manifest.json',JSON.stringify({themeId:'Y2-06',effect:'qiburst',file:F.slice(3)+'.png',width:4096,height:4096,columns:8,rows:8,frames:64,frameWidth:512,frameHeight:512,fps:24,loop:false,frameOrder:'row-major-left-to-right',pivot:[.5,.5],recommendedBlend:'normal',alpha:true,peakFrameOneBased:max[0],sha256:hash.createHash('sha256').update(fs.readFileSync(F+'.png')).digest('hex')},null,2))
})()
