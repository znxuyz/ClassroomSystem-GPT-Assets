const {createCanvas,loadImage}=require('@napi-rs/canvas'),sharp=require('sharp'),fs=require('fs'),{spawn}=require('child_process'),{once}=require('events')
const m=+process.argv[2],story=process.argv[3]==='story',id='Y2-'+String(m).padStart(2,'0'),file='videos/Y2/'+id+(story?'-story':'-loop')+'.mp4'
const H=story?1080:960,W=1920,cv=createCanvas(W,H),c=cv.getContext('2d'),pi=Math.PI,T=2*pi,{cos,sin}=Math
const color='#'+(' ffc967 6affe8 ff91bc 9edefe 96faff ffd677 56edff ff638d ffce76 ff9b3c ffc160 96ffed'.split(' ')[m])
const asset=(g,n,w)=>read('cards/'+id+'/'+g+'/'+id+'-'+n+'.png',w)
async function read(p,w){return loadImage(w?await sharp(p).resize(w).png().toBuffer():fs.readFileSync(p))}
function alpha(a){c.globalAlpha=Math.max(0,Math.min(a,1))}
function glow(x,y,r,a,tint=color){
 c.save();c.globalCompositeOperation='screen';alpha(a)
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,tint);g.addColorStop(.36,tint+'77');g.addColorStop(1,tint+'00')
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()
}
async function atlas(name){
 let d='vfx/'+id+'/'+name+'/',meta=JSON.parse(fs.readFileSync(d+'manifest.json')),im=await read(d+meta.file),s=meta.frameWidth,n=meta.columns
 return (f,x,y,size,a=1)=>{if(f<0||f>=meta.frames)return;c.save();alpha(a);c.drawImage(im,f%n*s,Math.floor(f/n)*s,s,s,x-size/2,y-size/2,size,size);c.restore()}
}
async function weather(){
 const amb=await atlas('ambient'),bg=await asset('scene',m===12?'sky':'full',W)
 let layers=m===12?await Promise.all(['aurora','ridge','mid','near'].map(n=>asset('scene',n,W))):[]
 let seed=m*1777,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const p=Array.from({length:m===4?420:m===12?200:85},()=>[rand(),rand(),rand(),rand()])
 return f=>{
 const t=f/192,b=t*T
 c.drawImage(bg,0,0)
 layers.forEach((im,i)=>{alpha(i?1:.83+.17*sin(b));c.drawImage(im,i?0:-24+18*sin(b),0,i?W:W+48,H)});alpha(1)
 for(let side of [-1,1]){
 let x=960+side*(550+34*cos(b)),y=468+50*sin(b+side)
 glow(x,y,346,.22+.11*sin(2*b+side))
 amb((f>>1)%16,x,y,330,.64)
 }
 glow(960,221,300,.23+.13*sin(b*2))
 if(m===4)glow(1120,160,1050,.5*Math.pow(Math.max(0,cos(3*b)),20))
 for(const [u,v,z,k] of p){
 let q=(t*(m===4?6:m===7?3:1)+v)%1,h=T*q,r=1+z*4,x=1920*u+48*sin(h+7*k),y=980-1000*q
 let a=sin(q*pi)**2*(.38+.55*k)
 if(m===4||m===12||m===3||m===6)y=960-y
 if(m===4)x-=170*q
 if(m===7){x=2100*q-90;y=960*u-100*sin(q*pi)}
 if(m===8||m===2){y=880-500*q;x=960+Math.sign(u-.5)*(420+940*Math.abs(u-.5))+38*sin(h*2)}
 if(m===5||m===9){x=960+790*cos(T*u+b)*(1-.4*z);y=470+280*sin(T*u+b)+100*sin(3*b+k*T)}
 c.save();c.translate(x,y);alpha(a);c.fillStyle=k>.45?color:'#fffadc';c.strokeStyle=c.fillStyle;c.lineWidth=1+z
 if(m===4||m===7){c.beginPath();c.moveTo(0,0);c.lineTo(m===4?-6:-100*z,m===4?35:6);c.stroke()}
 else if(m===3||m===6){c.rotate(h*2+u*T);c.beginPath();c.ellipse(0,0,3*r,r*(1+.7*cos(3*h)),.4,0,T);c.fill()}
 else if(m===2){c.beginPath();c.arc(0,0,r*2,0,T);c.stroke();c.fillRect(-r,-r,2,2)}
 else if(m===8&&k>.54){glow(0,0,56+q*90,a*.21,'#ffeded')}
 else if([5,9,11].includes(m)){c.rotate(h+k*T);c.fillRect(-r,-r,r*2,r*2);if(m===11){c.strokeStyle='#ff7850';c.strokeRect(-r-2,-r-2,2*r+4,2*r+4)}}
 else {if(z>.55)glow(0,0,r*5,a*.65);c.beginPath();c.arc(0,0,r*.75,0,T);c.fill()}
 c.restore()
 }
 }
}
async function main(){
 if(fs.existsSync(file))throw Error(file+' exists')
 const draw=story?await require('./story.cjs')({c,m,id,asset,atlas,glow,alpha,read}):await weather()
 const out=file+'.part.mp4',proc=spawn('ffmpeg',('-loglevel error -y -f rawvideo -pix_fmt rgba -s 1920x'+H+' -r 24 -i - -an -c:v libx264 -threads 3 -preset veryfast -crf 16 -pix_fmt yuv420p -movflags +faststart '+out).split(' '),{stdio:['pipe','ignore','inherit']})
 const done=once(proc,'exit')
 for(let f=0;f<(story?240:192);f++){c.save();draw(f);c.restore();if(!proc.stdin.write(Buffer.from(cv.data())))await once(proc.stdin,'drain')}
 proc.stdin.end();if((await done)[0])throw Error(file);fs.renameSync(out,file);console.log(file)
}
main()
