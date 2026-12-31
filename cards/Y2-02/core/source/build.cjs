const S=require('sharp'),{createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
const P='../Y2-02-mixer',V='../../../../previews/Y2-02/',W=2048
;(async()=>{
let out={canvas:W,pivot:[1019,1130],mouth:[1024,452],anchor:[1024,1645],vents:[[514,504],[1535,504]],parts:{}}
async function save(name,a){
 let file=P+name+'.png'
 await a.png().toFile(file)
 let im=S(file)
 await im.webp({quality:96}).toFile(P+name+'.webp')
 let {data,info}=await im.raw().toBuffer({resolveWithObject:true}),l=W,r=0,t=W,b=0,max=0
 for(let k=3;k<data.length;k+=4)if(data[k]>127){
 let x=(k>>2)%W,y=(k>>2)>>11
 l=Math.min(l,x);t=Math.min(t,y);b=Math.max(b,y);r=Math.max(r,x)
 max=Math.max(max,Math.hypot(x-1019,y-1130))
 }
 out.parts[name||'body']=[l,t,r,b]
 if(name==='-rotor'){out.radius=max;if(max>=275)throw Error('collision')}
 return loadImage(file)
}
const blank={create:{width:W,height:W,channels:4,background:'#0000'}}
let base=await save('',S(blank).composite([{input:'motor.png',left:397,top:397}]))
let face=await save('-lip',S(P+'.png').composite([{input:Buffer.from('<svg width="2048" height="2048"><path d="M682 454 Q1024 543 1366 454 L1366 753H682Z" fill="white"/></svg>'),blend:'dest-in'}]))
let images=[]
for(let [i,name] of ['rotor','orange','pencil','gear'].entries()){
 let raw=await S('parts.png').extract({left:627*(i%2),top:627*(i>>1),width:627,height:627}).raw().toBuffer()
 for(let j=3;j<raw.length;j+=4)if(raw[j]<12)raw[j]=0
 let piece=S(raw,{raw:{width:627,height:627,channels:4}})
 if(!i)piece.resize(580)
 images.push(await save('-'+name,S(blank).composite([{input:await piece.png().toBuffer(),left:i?711:729,top:i?711:851}])))
}
let glow=Buffer.from('<svg width="2048" height="2048"><defs><radialGradient id="a"><stop stop-color="#ffeb80"/><stop offset="1" stop-color="#ff3924" stop-opacity="0"/></radialGradient></defs><circle cx="1019" cy="1130" r="280" fill="url(#a)"/></svg>')
await save('-glow',S(glow))
fs.writeFileSync('../mount.json',JSON.stringify(out,null,2));console.log(out)
let pic=createCanvas(1200,520),c=pic.getContext('2d')
c.fillStyle='#242337';c.fillRect(0,0,1200,520)
for(let i=0;i<3;i++){
 c.save();c.translate(200+400*i,274);c.scale(.297,.297);c.translate(-1024,-930)
 c.drawImage(base,0,0)
 c.drawImage(images[i+1],1024-375*(1-i*.5)-270,120+155*i-270,540,540)
 c.drawImage(face,0,0)
 c.translate(1019,1130);c.rotate(.29*i);c.drawImage(images[0],-1019,-1130);c.restore()
}
fs.writeFileSync(V+'core.png',pic.toBuffer('image/png'))
})()
