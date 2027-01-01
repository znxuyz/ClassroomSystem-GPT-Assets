const S=require('sharp')
;(async()=>{for(let n=1;n<=12;n++){
let y='Y2-'+String(n).padStart(2,'0'),c='cards/'+y+'/',p=c+'pack/'+y+'-pack',s=c+'scene/'+y+'-'
const raw=f=>S(f+'.png').ensureAlpha().raw().toBuffer()
let a=await S(s+'sky.png').ensureAlpha().composite(['far','mid','near'].map(k=>({input:s+k+'.png'}))).raw().toBuffer()
let b=await raw(s+'full')
let count=0,max=0
for(let i=0;i<a.length;i++){let d=Math.abs(a[i]-b[i]);if(d)count++;max=Math.max(d,max)}
let pack=Buffer.concat([await raw(p+'-top'),await raw(p+'-body')]).equals(await raw(p))
if(count||!pack)throw Error(y)
console.log(y,count,max,pack)
}})()
