const S=require('sharp'),V='../../../../previews/Y2-11/',P='../Y2-11-pack'
;(async()=>{
let cut=async(top,height,h)=>S('foil.png').extract({left:0,top,width:1024,height}).resize(986,h,{fit:'fill'}).ensureAlpha().raw().toBuffer()
let data=Buffer.concat([await cut(0,138,192),await cut(138,1398,1288)])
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
for(let y of [32,1456]){
let changes=0
for(let x=1;x<1000;x++){let i=(1000*y+x)*4+3;changes+=Number((raw[i]>127)!=(raw[i-4]>127))}
console.log('crossings',y,changes);if(changes<55)throw Error('teeth')}
const tile=(bg)=>S({create:{width:1000,height:1600,channels:3,background:bg}})
cols[1].top+=100
let imgs=await Promise.all([tile('#191734').composite([{input:a,top:0,left:0}]),tile('#f1e6e2').composite(cols),tile('#46354c').composite([{input:a,top:0,left:0},{input:Buffer.from('<svg width="1000" height="1480"><rect x="150" y="222" width="700" height="1036" fill="#31bdbc" opacity=".6"/></svg>'),top:0,left:0}])].map(async(im,i)=>({input:await im.png().toBuffer(),left:i*1000,top:0})))
let all=await S({create:{width:3000,height:1600,channels:3,background:'white'}}).composite(imgs).png().toBuffer()
await S(all).resize(870).png().toFile(V+'pack.png')
})()
