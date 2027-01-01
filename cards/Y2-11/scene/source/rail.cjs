const S=require('sharp')
;(async()=>{
const a=await S('train.png').resize(1390).raw().toBuffer()
for(let cx of [377,563,778,1127,1406,1723,2002]){
 let x=Math.round(cx*1390/2172),i=459
 while(i>0&&a[(i*1390+x)*4+3]<160)i--
 console.log('wheel',2650+x,'bottom',686+i,'rail 1114..1126')
 if(686+i<1113||686+i>1126)throw Error('contact')
}
})()
