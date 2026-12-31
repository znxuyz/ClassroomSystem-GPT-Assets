const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),S=require('sharp'),hash=require('crypto')
const D='../../../../cards/Y2-01/core/',P='../../../../previews/Y2-01/',F='../Y2-01-fx-hatchburst'
const atlas=createCanvas(4096,4096),A=atlas.getContext('2d'),{sin,cos,exp,PI,pow}=Math
let seed=101,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const motes=Array.from({length:204},()=>[rnd()*PI*2,55+rnd()*145,rnd()*8,.6+rnd()*2.9,rnd()])
const faces=[[720,877,-2.37],[1120,730,-1.01],[747,1409,2.63],[1118,1494,1.25],[1282,1180,.13]]
const clamp=x=>Math.max(0,Math.min(x,1)),ease=x=>x*x*(3-2*x)
;(async()=>{
const imgs=await Promise.all(['cracks',1,2,3,4,5].map(k=>loadImage(D+'Y2-01-egg-'+k+'.png')))
let stats=[],hashes=new Set()
for(let f=0;f<64;f++){
const canvas=createCanvas(512,512),c=canvas.getContext('2d')
c.translate(256,256)
function halo(x,y,r,col,o){
 if(r<=0||o<=0)return
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,col+'ff');g.addColorStop(.21,col+'99');g.addColorStop(1,col+'00')
 c.globalAlpha=clamp(o);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
const t=Math.max(0,f-10),peak=exp(-(((f-19)/5.8)**2)),end=ease(clamp((63-f)/29)),rise=ease(clamp(f/12))
halo(0,0,20+rise*205,'#ffac31',(.12+.78*peak)*end)
if(f<15){
 c.save();c.beginPath();c.arc(0,0,3+f*9,0,2*PI);c.clip();c.globalAlpha=clamp((15-f)/4);c.drawImage(imgs[0],-105.2,-123.1,204.8,204.8);c.restore()
}
if(t>0){
for(let [a,r,d,z,u] of motes.slice(0,44)){
 let h=clamp((t-d*.44)/12),l=(35+r*.86)*h
 if(!h)continue
 c.save();c.rotate(a);c.globalAlpha=peak*(.16+.6*u)
 let g=c.createLinearGradient(0,0,l,0);g.addColorStop(0,'#ffffee00');g.addColorStop(.38,'#fffbc8');g.addColorStop(1,'#ffab2700')
 c.fillStyle=g;c.beginPath();c.moveTo(3,0);c.lineTo(l*.48,-z);c.lineTo(l,0);c.lineTo(l*.48,z*.72);c.fill();c.restore()
}
for(let j=0;j<3;j++){
 let R=19+160*(1-exp(-t/12))+j*9
 c.save();c.rotate(j*.95+.016*t);c.scale(1,.82);c.strokeStyle=['#fff6bb','#ffdb64','#9cfaff'][j]
 for(let w of [14,5,1.6]){
  c.globalAlpha=clamp(peak*.97+end*.19)*1.4/w;c.lineWidth=w;c.beginPath();c.arc(0,0,R,j,j+PI*1.52);c.stroke()
 }
 c.restore()
}
for(let [i,[cx,cy,a]] of faces.entries()){
 let h=1-exp(-t/12),dist=129*h,scale=.1*(1-.44*h)
 c.save();c.globalAlpha=clamp(t/2)*ease(clamp((44-f)/17))
 c.translate((cx-1052)*.1+dist*cos(a),(cy-1231)*.1+dist*sin(a)-t*1.54+t*t*.082)
 c.rotate(t*(i%2?-.065:.056));c.scale(scale*(.66+.34*cos(t*.21)),scale)
 c.shadowColor='#bc621d';c.shadowOffsetY=2;c.drawImage(imgs[1+i],-cx,-cy);c.restore()
}
for(let [i,[a,r,d,z,u]] of motes.entries()){
 let dt=t-d
 if(dt<=0)continue
 let h=1-exp(-dt/(8+7*u)),b=a+u*.22*h,L=r*h
 let x=L*cos(b),y=L*sin(b)+dt*(dt*.025-.93)
 let o=clamp(dt/2)*end*(.73+.27*cos(dt*.41+d))*clamp((239-Math.hypot(x,y))/23)
 if(u<.48)o*=clamp((48-f)/14)
 if(o<=0)continue
 let col=i%5?'#ffcb52':'#71ffe9'
 halo(x,y,z*4,col,o*.83)
 c.save();c.translate(x,y);c.rotate(a+t*u*.21);c.globalAlpha=o;c.fillStyle='#fffcd8'
 c.beginPath()
 if(i%7===0){for(let j=0;j<8;j++){let l=z*(j%2?.45:3);c.lineTo(l*cos(j*PI/4),l*sin(j*PI/4))}}
 else if(i%4===0){c.moveTo(-z*2,-z);c.lineTo(z,-z*2);c.lineTo(z*2,z);c.lineTo(0,z*2)}
 else c.arc(0,0,z*.7,0,2*PI)
 c.fill();c.restore()
}
}
halo(0,0,7+98*peak,'#fff7b4',.82*peak+.3*end)
let data=c.getImageData(0,0,512,512).data,sum=0,edge=0
for(let k=3;k<data.length;k+=4){
 let i=k>>2,x=i%512,y=i>>9
 sum+=data[k]
 if(x==0||x==511||y==0||y==511)edge=Math.max(edge,data[k])
}
let digest=hash.createHash('sha256').update(data).digest('hex');hashes.add(digest)
stats.push([f+1,sum,edge,digest]);A.drawImage(canvas,f%8*512,(f>>3)*512)
}
let max=stats.reduce((a,b)=>a[1]>b[1]?a:b)
console.log(max,hashes.size,stats.filter(x=>x[2]).map(x=>x.slice(0,3)))
fs.writeFileSync(P+'frames.csv','frame,alphaSum,maxBorderAlpha,sha256rgba\n'+stats.map(x=>x.join(',')).join('\n'))
fs.writeFileSync(F+'.png',atlas.toBuffer('image/png'))
await S(F+'.png').webp({lossless:true}).toFile(F+'.webp')
await S(F+'.png').resize(1024).flatten({background:'#182032'}).png().toFile(P+'sheet.png')
fs.writeFileSync('../manifest.json',JSON.stringify({themeId:'Y2-01',effect:'hatchburst',file:F.slice(3)+'.png',width:4096,height:4096,columns:8,rows:8,frames:64,frameWidth:512,frameHeight:512,fps:24,loop:false,frameOrder:'row-major-left-to-right',pivot:[.5,.5],recommendedBlend:'normal',alpha:true,peakFrameOneBased:max[0],sha256:hash.createHash('sha256').update(fs.readFileSync(F+'.png')).digest('hex')},null,2))
})()
