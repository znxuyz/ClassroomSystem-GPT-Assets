const S=require('sharp'),V='../../../../previews/Y2-10/',P='../Y2-10-pack'
;(async()=>{
let cut=async(top,height,h)=>S('foil.png').extract({left:0,top,width:1024,height}).resize(986,h,{fit:'fill'}).ensureAlpha().raw().toBuffer()
let data=Buffer.concat([await cut(0,32,31),await cut(32,66,161),await cut(98,1438,1288)])
const body=Buffer.from(data.subarray(192*986*4))
for(let y=0;y<1288;y++){let k=.44*Math.max(0,1-y/260)**2;for(let x=0;x<986;x++){let d=Math.min(x,985-x),a=d<130?d*1.72:223.6+(d-130)*269.4/363,u=d+k*(a-d)*2.25,v=x<493?u:985-u,i=(986*y+Math.floor(v))*4,f=v%1;for(let c=0;c<4;c++)data[((192+y)*986+x)*4+c]=Math.round(body[i+c]*(1-f)+body[i+4+c]*f)}}
let a=await S(data,{raw:{width:986,height:1480,channels:4}}).extend({left:7,right:7,background:'#0000'}).png().toBuffer()
let cols=[]
for(let [n,y,h] of [['',0,1480],['-top',0,192],['-body',192,1288]]){
 let im=S(a).extract({left:0,top:y,width:1000,height:h})
 await im.png().toFile(P+n+'.png')
 await im.webp({lossless:true}).toFile(P+n+'.webp')
 if(n)cols.push({input:P+n+'.png',top:y,left:0})
}
let raw=await S(a).raw().toBuffer()
if(!Buffer.concat(await Promise.all(cols.map(o=>S(o.input).raw().toBuffer()))).equals(raw))throw Error('split')
for(let y of [16,1464]){
let changes=0
for(let x=1;x<1000;x++){let i=(1000*y+x)*4+3;changes+=Number((raw[i]>127)!=(raw[i-4]>127))}
console.log('crossings',y,changes);if(changes<55)throw Error('teeth')}
const tile=(bg)=>S({create:{width:1000,height:1600,channels:3,background:bg}})
cols[1].top+=100
let imgs=await Promise.all([tile('#191734').composite([{input:a,top:0,left:0}]),tile('#f1e6e2').composite(cols),tile('#46354c').composite([{input:a,top:0,left:0},{input:Buffer.from('<svg width="1000" height="1480"><rect x="150" y="222" width="700" height="1036" fill="#31bdbc" opacity=".6"/></svg>'),top:0,left:0}])].map(async(im,i)=>({input:await im.png().toBuffer(),left:i*1000,top:0})))
let all=await S({create:{width:3000,height:1600,channels:3,background:'white'}}).composite(imgs).png().toBuffer()
await S(all).resize(870).png().toFile(V+'pack.png')
})()
