const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),S=require('sharp'),hash=require('crypto')
const D='../../../../cards/Y2-10/core/',P='../../../../previews/Y2-10/',F='../Y2-10-fx-pumpkinparty'
const atlas=createCanvas(4096,4096),A=atlas.getContext('2d'),{sin,cos,exp,PI,pow}=Math
let seed=101,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
;(async()=>{
const candy=await Promise.all([0,1,2,3].map(i=>loadImage(D+'Y2-10-candy-'+i+'.png')))
const stats=[],hashes=new Set(),particles=Array.from({length:93},(_,i)=>[6.28*(i+rnd()*.64)/17,95+100*rnd(),rnd(),rnd(),rnd()])
for(let f=0;f<64;f++){
let canvas=createCanvas(512,512),c=canvas.getContext('2d')
function glow(x,y,r,col,a){
let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00')
c.globalAlpha=clamp(a);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
let t=clamp((f-10)/53),p=exp(-(((f-19)/6)**2))
glow(256,256,18+f*2+110*p,'#ff9422',.52*(1-t)+.4*p)
for(let i=0;i<7;i++){
 let a=i*2*PI/7+.03*f
 for(let j=0;j<49;j++){
 let u=j/48,w=u*PI*2.1+t*3,r=f<10?90-8*f:10+139*(1-exp(-t*8)),x=256+r*cos(a),y=256+r*sin(a),h=(.2+u)*r*.31
 glow(x+h*cos(w),y+h*sin(w),6+r*(.07+.12*u),j%4?'#9130cf':'#ecaaff',(.04+.19*p)*(1-t)*(.1+.9*smooth(f/9)))
 }
}
glow(256,256,85*p+8,'#ffef84',.8*p)
particles.forEach(([a,r,z,v,w],i)=>{
 let u=clamp((f-9-4*v)/(50-8*w)),s=1-(1-u)**4
 if(!u)return
 let x=256+cos(a)*r*s,y=256+sin(a)*r*.78*s-50*s+130*u*u
 let alpha=smooth(u*11)*(1-smooth((u-.46)/.54))
 if(i<17){
 c.save();c.globalAlpha=alpha;c.translate(x,y);c.rotate(z*6+u*(v-.5)*19)
 let m=(30+z*26)*smooth(u*8)*(1-u*.45)
 c.drawImage(candy[i%4],710,865,628,346,-m/2,-m*.275,m,m*.55)
 c.restore()
 }else{
 let h=(2+5*w)*(.75+.25*sin(f*.47+i))
 glow(x,y,h*2.5,'#ff901d',alpha*.84);c.globalAlpha=alpha;c.fillStyle='#fff8a1';c.beginPath()
 for(let j=0;j<8;j++){let b=j*PI/4+u*2,k=j%2?h*.3:h;c.lineTo(x+k*cos(b),y+k*sin(b))}
 c.closePath();c.fill()
 }
})
for(let j=0;j<11;j++){
 let a=j*2.4+f*.18,r=f<11?78-7*f:7+(f-11)*2.8
 glow(256+cos(a)*r,256+sin(a)*r,5+j%4,'#ffcb50',(1-t)*.85)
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
fs.writeFileSync('../manifest.json',JSON.stringify({themeId:'Y2-10',effect:'pumpkinparty',file:F.slice(3)+'.png',width:4096,height:4096,columns:8,rows:8,frames:64,frameWidth:512,frameHeight:512,fps:24,loop:false,frameOrder:'row-major-left-to-right',pivot:[.5,.5],recommendedBlend:'normal',alpha:true,peakFrameOneBased:max[0],sha256:hash.createHash('sha256').update(fs.readFileSync(F+'.png')).digest('hex')},null,2))
})()
