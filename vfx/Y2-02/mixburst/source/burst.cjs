const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),S=require('sharp'),hash=require('crypto')
const D='../../../../cards/Y2-02/core/',P='../../../../previews/Y2-02/',F='../Y2-02-fx-mixburst'
const atlas=createCanvas(4096,4096),A=atlas.getContext('2d'),{sin,cos,exp,PI,pow}=Math
let seed=101,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
const dust=Array.from({length:92},(_,i)=>[i%2?-1:1,rnd()*4.7-1.7,rnd()*.8+.2,rnd()*6,rnd()-.5])
const noise=Float32Array.from({length:65536},()=>rnd()-.5)
function val(x,y){
 let i=x|0,j=y|0,a=smooth(x-i),b=smooth(y-j),k=(i+256*j)&65535
 return (1-b)*(noise[k]*(1-a)+noise[(k+1)&65535]*a)+b*(noise[(k+256)&65535]*(1-a)+noise[(k+257)&65535]*a)
}
const rgb=[[255,79,86],[255,179,14],[22,202,221],[164,64,235]]
const clouds=Array.from({length:48},(_,i)=>[i%2?1:-1,rnd()*4.95-2.1,65+rnd()*66,22+rnd()*29,rnd()*7,i%2?i%4==1?0:1:i%4==0?2:3])
;(async()=>{
const imgs=await Promise.all(['orange','gear','pencil'].map(k=>loadImage(D+'Y2-02-mixer-'+k+'.png')))
let stats=[],hashes=new Set()
for(let f=0;f<64;f++){
 const canvas=createCanvas(512,512),c=canvas.getContext('2d')
 let fields=new Float32Array(512*512*4)
 for(let [s,a,l,r,d,j] of clouds){
  let t=Math.max(0,f+1-d),h=1-exp(-t/10),angle=a+1.35*h+.012*t
  let x=256+s*(60+cos(angle)*l*h),y=256+sin(angle)*l*h-1.12*t
  let z=(.045+.955*h)*r*(1+.012*t),w=smooth((50-f)/30)*(.6+.4*sin(2*a+.08*t))
  if(!w)continue
  for(let v=Math.max(0,Math.floor(y-z));v<Math.min(512,y+z);v++)for(let u=Math.max(0,Math.floor(x-z));u<Math.min(512,x+z);u++){
    let q=((u-x)**2+(v-y)**2)/(z*z)
    if(q<1)fields[(v*512+u)*4+j]+=w*(1-q)**2
  }
 }
 let pix=c.createImageData(512,512)
 for(let y=4;y<508;y++)for(let x=4;x<508;x++){
  let k=(y*512+x)*4,dy=y+f*.95,dx=x+sin(dy*.036)*f*.29
  let n=val(dx*.037,dy*.037)+.54*val(x*.091,dy*.091)+.23*val(x*.22,dy*.22)
  let m=k+4*(Math.round(n*12)+Math.round(val(x*.04,dy*.04)*18)*512)
  let v=0,r=0,g=0,b=0
  for(let j=0;j<4;j++){let a=fields[m+j];v+=a;r+=a*rgb[j][0];g+=a*rgb[j][1];b+=a*rgb[j][2]}
  if(!(v>.001))continue
  let alpha=clamp(v*1.54+n*.39)*smooth(v*6)*smooth((243-Math.hypot(x-256,y-256))/28)
  let light=.69+.57*clamp(v*.9+n*.6)+.16*n
  pix.data[k]=r/v*light+27;pix.data[k+1]=g/v*light+16;pix.data[k+2]=b/v*light+22;pix.data[k+3]=alpha*242*exp(-Math.max(0,f-19)*.064)
 }
 c.putImageData(pix,0,0);c.translate(256,256)
 const peak=exp(-(((f-19)/5.3)**2))
 for(let s of [-1,1]){
  let g=c.createRadialGradient(s*60,0,0,s*60,0,113)
  g.addColorStop(0,'#fff6bb');g.addColorStop(.4,'#ffcf6544');g.addColorStop(1,'#ffb74400')
  c.fillStyle=g;c.globalAlpha=peak;c.fillRect(-200,-160,400,320)
 }
 for(let [i,[s,a,r,d,spin]] of dust.entries()){
  let t=f-6-d;if(t<=0)continue
  let h=1-exp(-t/11),u=a+1.1*h,L=(53+93*r)*h
  let x=s*(60+L*cos(u)),y=L*sin(u)-2*t+t*t*.062
  let o=smooth(t/6)*smooth((63-f)/28)*smooth((216-Math.hypot(x,y))/26)
  c.save();c.globalAlpha=o;c.translate(x,y);c.rotate(t*spin*.39)
  if(i<21){
   let size=(80+97*r)*smooth(t/7)
   c.drawImage(imgs[i%3],-size/2,-size/2,size,size)
  }else if(i<32){
   c.lineWidth=2.7;c.strokeStyle='#ffc338';c.beginPath()
   for(let j=0;j<100;j++)c.lineTo(4*sin(j*.33),j*.29-14+2*cos(j*.33))
   c.stroke()
  }else{
   c.fillStyle=['#fff3a5','#fb6879','#77fbff'][i%3];c.beginPath()
   for(let j=0;j<8;j++){let l=(j%2?1.4:6)*r;c.lineTo(l*cos(j*PI/4),l*sin(j*PI/4))}c.fill()
  }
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
let max=stats.reduce((a,b)=>a[1]>b[1]?a:b)
console.log(max,hashes.size,stats.filter(x=>x[2]).map(x=>x.slice(0,3)))
fs.writeFileSync(P+'frames.csv','frame,alphaSum,maxBorderAlpha,sha256rgba\n'+stats.map(x=>x.join(',')).join('\n'))
fs.writeFileSync(F+'.png',atlas.toBuffer('image/png'))
await S(F+'.png').webp({lossless:true}).toFile(F+'.webp')
await S(F+'.png').resize(1024).flatten({background:'#182032'}).png().toFile(P+'sheet.png')
fs.writeFileSync('../manifest.json',JSON.stringify({themeId:'Y2-02',effect:'mixburst',file:F.slice(3)+'.png',width:4096,height:4096,columns:8,rows:8,frames:64,frameWidth:512,frameHeight:512,fps:24,loop:false,frameOrder:'row-major-left-to-right',pivot:[.5,.5],recommendedBlend:'normal',alpha:true,peakFrameOneBased:max[0],sha256:hash.createHash('sha256').update(fs.readFileSync(F+'.png')).digest('hex')},null,2))
})()
