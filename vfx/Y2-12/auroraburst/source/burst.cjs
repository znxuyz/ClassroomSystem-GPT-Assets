const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),S=require('sharp'),hash=require('crypto')
const D='../../../../cards/Y2-12/core/',P='../../../../previews/Y2-12/',F='../Y2-12-fx-auroraburst'
const atlas=createCanvas(4096,4096),A=atlas.getContext('2d'),{sin,cos,exp,PI,pow}=Math
let seed=101,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
;(async()=>{
const shard=await loadImage(D+'Y2-12-ice-crystal.png'),stats=[],hashes=new Set()
const ice=Array.from({length:113},(_,i)=>[i*2.399,90+rnd()*111,rnd(),rnd()])
for(let f=0;f<64;f++){
let canvas=createCanvas(512,512),c=canvas.getContext('2d')
function glow(x,y,r,col,a){
let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00')
c.globalAlpha=clamp(a);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
let t=f/63,p=exp(-(((f-18)/7)**2)),s=smooth((f-6)/16)
glow(256,256,26+154*p,'#a4efff',(.25+.32*p)*(1-t))
for(let j=0;j<3;j++){
 for(let i=0;i<260;i++){
 let u=i/260,r=(12+178*u)*(.16+.84*s),a=2*PI*j/3+u*3.87+t*4.9
 let x=256+r*cos(a),y=256+r*sin(a)*.84
 let w=sin(u*PI)**.6*(1-t)*(.09+.91*p)
 glow(x,y,9+43*s,j===1?'#977cff':'#86dcff',.046*w)
 c.save();c.translate(x,y);c.rotate(a+.92)
 let g=c.createLinearGradient(-30,0,29,0)
 for(let [k,color] of [[0,'#8964ff00'],[.37,'#956bff68'],[.59,'#58ffd9b2'],[.68,'#deffff'],[1,'#68dcef00']])g.addColorStop(k,color)
 c.fillStyle=g;c.globalAlpha=w*(.21+.16*cos(i*.38+j));c.fillRect(-30,-6,59,12);c.restore()
 }
}
ice.forEach(([a,r,z,v],i)=>{
 let u=clamp((f-7-5*z)/(49+2*v)),d=r*(1-(1-u)**5),h=a+2.1*u
 let x=256+d*cos(h),y=256+d*.84*sin(h)+54*u*u
 let alpha=smooth(7*u)*(1-smooth((u-.34)/.66))
 if(!alpha)return
 glow(x,y,6+15*v,'#7feafa',alpha*.57)
 if(i<21){
 c.save();c.translate(x,y);c.rotate(h+PI/2+u*z*4)
 let l=(28+v*36)*(.54+.46*p)*smooth(u*8)
 c.globalAlpha=alpha;c.beginPath();c.moveTo(-l*.21,0);c.lineTo(0,-l*.51);c.lineTo(l*.21,-l*.12);c.lineTo(l*.08,l*.51);c.closePath();c.clip()
 c.drawImage(shard,742,278,568,1480,-l*.21,-l*.52,l*.42,l*1.04);c.restore()
 }else{
 c.globalAlpha=alpha;c.fillStyle='#ddffff';let q=1+2*v
 c.fillRect(x-q,y-.8,q*2,1.6);c.fillRect(x-.8,y-q,1.6,2*q)
 }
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
fs.writeFileSync('../manifest.json',JSON.stringify({themeId:'Y2-12',effect:'auroraburst',file:F.slice(3)+'.png',width:4096,height:4096,columns:8,rows:8,frames:64,frameWidth:512,frameHeight:512,fps:24,loop:false,frameOrder:'row-major-left-to-right',pivot:[.5,.5],recommendedBlend:'normal',alpha:true,peakFrameOneBased:max[0],sha256:hash.createHash('sha256').update(fs.readFileSync(F+'.png')).digest('hex')},null,2))
})()
