const S=require('sharp'),P='../Y2-01-egg',V='../../../../previews/Y2-01/',W=2048
const opt={raw:{width:W,height:W,channels:4}}
const paths=[[[540,975],[479,936],[439,961],[367,892],[339,902],[242,818],[198,850],[145,805],[0,852]],[[540,975],[615,924],[629,877],[703,891],[773,792],[799,808],[880,756],[935,785],[1024,703]],[[540,975],[538,1071],[483,1150],[499,1173],[461,1203],[458,1313],[394,1348],[414,1417],[373,1536]],[[540,975],[602,1040],[654,1022],[683,1089],[769,1111],[762,1151],[837,1190],[876,1280],[1024,1310]],[[540,975],[496,860],[510,810],[449,749],[474,674],[386,595],[407,530],[301,427],[302,381],[184,271],[180,0]]]
;(async()=>{
let a=await S('shell.png').extend({top:256,bottom:256,left:512,right:512,background:'#0000'}).raw().toBuffer()
let parts=paths.map(()=>Buffer.alloc(a.length)),bounds=paths.map(()=>[W,W,0,0]),edges=paths.map(()=>new Float64Array(1537))
for(let [i,line] of paths.entries())for(let j=1;j<line.length;j++){
 let [x,y]=line[j-1],[u,v]=line[j]
 if(i===2||i===4){[x,y]=[y,x];[u,v]=[v,u]}
 for(let k=Math.min(x,u);k<=Math.max(x,u);k++)edges[i][k]=y+(k-x)*(v-y)/(u-x)
}
for(let y=0;y<1536;y++)for(let x=0;x<1024;x++){
 let X=x+512,Y=y+256,k=4*(Y*W+X)
 if(!a[k+3])continue
 let i=y<(x<540?edges[0][x]:edges[1][x])?(x<edges[4][Math.min(y,975)]?0:1):y<975?(x<540?2:4):x<edges[2][y]?2:y>=edges[3][Math.max(540,x)]?3:4
 if(y>=975&&x<540&&x>=edges[2][y])i=3
 a.copy(parts[i],k,k,k+4)
 if(a[k+3]>127){let b=bounds[i];b[0]=Math.min(X,b[0]);b[1]=Math.min(Y,b[1]);b[2]=Math.max(X,b[2]);b[3]=Math.max(Y,b[3])}
}
let lines=paths.map(p=>'M'+p.map(([x,y])=>[x+512,y+256].join(',')).join('L')).join(' ')
const ink=(c,w)=>Buffer.from('<svg width="2048" height="2048"><path d="'+lines+' M986 930l60 -46 4 -44 39 -27 M879 1148l-11 -58 -66 -36 M1285 1048l-10 -49 26 -32 M1011 1429l70 46 8 52" fill="none" stroke="'+c+'" stroke-linejoin="round" stroke-width="'+w+'"/></svg>')
const halo=await S(ink('#ff9e13',34)).blur(21).png().toBuffer()
const cracks=await S(halo).composite([{input:ink('#ca5a06',14)},{input:ink('#ffdc42',11)},{input:ink('#ffffee',6)},{input:a,...opt,blend:'dest-in'}]).png().toBuffer()
let pics=[]
for(let [i,buf] of [a,cracks,...parts].entries()){
 let f=P+(['','-cracks','-1','-2','-3','-4','-5'][i])
 let im=i===1?S(buf):S(buf,opt)
 await im.png().toFile(f+'.png');await im.webp({quality:95,alphaQuality:100}).toFile(f+'.webp')
 pics.push({input:f+'.png'})
}
const blank={create:{width:W,height:W,channels:4,background:'#0000'}}
let full=await S(blank).composite(pics.slice(2)).raw().toBuffer()
let errors=0
for(let k=0;k<a.length;k+=4)if(a[k+3]&&a.readUInt32LE(k)!=full.readUInt32LE(k))errors++
console.log('differences',errors,bounds)
for(let k=0;k<a.length;k++)if(a[k]!==parts.reduce((sum,b)=>sum+b[k],0)&&a[(k&~3)+3])throw Error('reassembly')
let moves=[[-100,-110],[100,-100],[-155,40],[0,152],[145,61]]
let frames=[]
for(let [j,g] of [[pics[0]],pics.slice(0,2),pics.slice(2).map((p,i)=>({...p,left:moves[i][0],top:moves[i][1]}))].entries()){
 let b=await S({...blank,create:{...blank.create,background:j===2?'#ebe2cf':'#232138'}}).composite(g).png().toBuffer()
 frames.push({input:await S(b).resize(380).png().toBuffer(),top:0,left:j*380})
}
await S({create:{width:1140,height:380,channels:3,background:'white'}}).composite(frames).png().toFile(V+'core.png')
require('fs').writeFileSync('../assembly.json',JSON.stringify({canvas:[W,W],origin:'top-left',pivot:[1024,1786],impact:[1052,1231],boundsAlpha128:bounds,offsets:moves,pathsRelativeTo:[512,256],paths},null,2))
})()
