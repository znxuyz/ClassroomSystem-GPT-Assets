const S=require('sharp')
;(async()=>{
const files=['','-1','-2','-3','-4','-5'].map(v=>'../Y2-01-egg'+v+'.png')
let [a,...p]=await Promise.all(files.map(n=>S(n).raw().toBuffer()))
let b=await S({create:{width:2048,height:2048,channels:4,background:'#0000'}}).composite(files.slice(1).map(input=>({input}))).raw().toBuffer()
let n=0,d=0,m=0,r=0
for(let k=0;k<a.length;k+=4){
let hits=0
for(let j of p)if(j[k+3]){hits++;if(j.readUInt32LE(k)!==a.readUInt32LE(k))throw Error('value')}
if(hits!==+(a[k+3]>0))throw Error('mask')
if(!hits)continue
n++
if(b[k+3]!==a[k+3])throw Error('alpha')
if(b.readUInt32LE(k)!==a.readUInt32LE(k))d++
for(let i=0;i<3;i++){
 let e=Math.abs(b[k+i]-a[k+i])
 m=Math.max(m,e);r=Math.max(r,e*a[k+3]/255)
}}
console.log({n,d,m,r})
})()
