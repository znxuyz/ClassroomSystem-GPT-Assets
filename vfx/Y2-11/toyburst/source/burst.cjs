const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),S=require('sharp'),hash=require('crypto')
const D='../../../../cards/Y2-11/core/',P='../../../../previews/Y2-11/',F='../Y2-11-fx-toyburst'
const atlas=createCanvas(4096,4096),A=atlas.getContext('2d'),{sin,cos,exp,PI,pow}=Math
let seed=101,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
;(async()=>{
let parts=require(D+'assembly.json').layers.slice(0,8)
for(let o of parts)o.img=await loadImage(D+'Y2-11-'+o.n+'.png')
const key=await loadImage(D+'Y2-11-windup-key.png')
const stats=[],hashes=new Set(),papers=Array.from({length:105},()=>[rnd(),rnd(),rnd(),rnd()])
for(let f=0;f<64;f++){
let canvas=createCanvas(512,512),c=canvas.getContext('2d')
function glow(x,y,r,col,a){
let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00')
c.globalAlpha=clamp(a);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
let t=clamp((f-10)/53),p=exp(-(((f-19)/6)**2))
glow(256,256,20+182*p,'#ffbf37',.8*p+.15*(1-t))
c.save();c.translate(256,256);c.rotate(Math.min(f,11)*.41);c.globalAlpha=(1-smooth((f-10)/7))*.97
let z=.043+smooth(f/10)*.11;c.scale(z,z);c.drawImage(key,-1416,-1090);c.restore()
for(let i=0;i<8;i++){
 let o=parts[i],u=clamp((f-10-i%3)/40),ang=[3.45,4.23,4.88,5.51,6.03,2.8,1.41,.31][i]
 let s=1-(1-u)**5,x=256+Math.cos(ang)*169*s,y=256+Math.sin(ang)*139*s-44*s+195*u*u
 let alpha=smooth(10*u)*(1-smooth((u-.51)/.48)),m=(.6+.4*p)*alpha
 if(!alpha)continue
 c.save();c.translate(256,256);c.rotate(Math.atan2(y-256,x-256));let d=Math.hypot(x-256,y-256)
 c.beginPath();for(let j=0;j<=90;j++){let w=j/90;c.lineTo(w*d+5*sin(j*.46),9*sin(j*.46+1.5))}
 c.globalAlpha=alpha*(1-smooth(u*2));c.strokeStyle='#ffaf23';c.lineWidth=5;c.stroke();c.strokeStyle='#fffaac';c.lineWidth=2;c.stroke();c.restore()
 c.save();c.globalAlpha=alpha;c.translate(x,y);c.rotate((i%2?1:-1)*u*(6+i))
 let [l,h,r,b]=o.boundsInclusive,w=r-l+1,v=b-h+1,k=m*(i===0?104:74)/Math.max(w,v)
 c.scale(k,k);c.drawImage(o.img,l,h,w,v,-w/2,-v/2,w,v);c.restore()
}
papers.forEach(([a,b,d,e],i)=>{
 let u=clamp((f-11-b*4)/(47+b)),v=1-(1-u)**6
 if(!u)return
 let x=256+(a-.5)*416*v+sin(16*u+9*e)*12,y=256-(28+169*d)*v+u*u*275
 c.save();c.translate(x,y);c.rotate(13*e+12*u);c.globalAlpha=smooth(u*14)*(1-smooth((u-.46)/.54));c.fillStyle=['#ff284a','#37cafc','#ffdf53','#fff6bb','#42dcab'][i%5]
 c.fillRect(-4,-6,8,12*cos(u*24+e));c.restore()
})
glow(256,256,44,'#ffae34',.24*(1-t))
let data=c.getImageData(0,0,512,512).data,sum=0,edge=0
for(let k=3;k<data.length;k+=4){
 let i=k>>2,x=i%512,y=i>>9
 sum+=data[k]
 if(x==0||x==511||y==0||y==511)edge=Math.max(edge,data[k])
}
let digest=hash.createHash('sha256').update(data).digest('hex');hashes.add(digest)
stats.push([f+1,sum,edge,digest]);A.drawImage(canvas,f%8*512,(f>>3)*512)
}
console.log(hashes.size,stats.filter(x=>x[2]).map(x=>x[0]),stats[63][1])
if(hashes.size!==64||stats.some(x=>x[2])||stats[63][1])throw Error("atlas QA")
let max=stats.reduce((a,b)=>a[1]>b[1]?a:b)
console.log(max,hashes.size,stats.filter(x=>x[2]).map(x=>x.slice(0,3)))
fs.writeFileSync(P+'frames.csv','frame,alphaSum,maxBorderAlpha,sha256rgba\n'+stats.map(x=>x.join(',')).join('\n'))
fs.writeFileSync(F+'.png',atlas.toBuffer('image/png'))
await S(F+'.png').webp({lossless:true}).toFile(F+'.webp')
await S(F+'.png').resize(1024).flatten({background:'#182032'}).png().toFile(P+'sheet.png')
fs.writeFileSync('../manifest.json',JSON.stringify({themeId:'Y2-11',effect:'toyburst',file:F.slice(3)+'.png',width:4096,height:4096,columns:8,rows:8,frames:64,frameWidth:512,frameHeight:512,fps:24,loop:false,frameOrder:'row-major-left-to-right',pivot:[.5,.5],recommendedBlend:'normal',alpha:true,peakFrameOneBased:max[0],sha256:hash.createHash('sha256').update(fs.readFileSync(F+'.png')).digest('hex')},null,2))
})()
