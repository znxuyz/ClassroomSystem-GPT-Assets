const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),sp=require('child_process')
const V='../../../../previews/Y2-09/'
;(async()=>{
const im=await loadImage('../Y2-09-fx-runestoneburst.png')
const proc=sp.spawn('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1024x1024','-r','24','-i','-','-pix_fmt','yuv420p','-c:v','libx264','-crf','15',V+'burst.mp4'],{stdio:['pipe','inherit','inherit']})
let a=createCanvas(1024,1024),c=a.getContext('2d')
for(let i=0;i<64;i++){
 for(let j=0;j<4;j++){
 c.save();c.translate(j%2*512,(j>>1)*512);c.fillStyle=j%2?'#f2e7db':'#11162c';c.fillRect(0,0,512,512)
 if(j>=2){c.globalCompositeOperation='lighter';c.globalAlpha=j%2?.045:.26}
 c.drawImage(im,(i%8)*512,(i>>3)*512,512,512,0,0,512,512)
 c.restore()
 }
 if(i===20)fs.writeFileSync(V+'blend.png',a.toBuffer('image/png'))
 if(!proc.stdin.write(Buffer.from(c.getImageData(0,0,1024,1024).data)))await new Promise(r=>proc.stdin.once('drain',r))
}
proc.stdin.end()
})()
