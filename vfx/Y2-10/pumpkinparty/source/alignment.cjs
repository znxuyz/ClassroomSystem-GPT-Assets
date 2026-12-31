const {createCanvas,loadImage}=require('@napi-rs/canvas')
;(async()=>{
const a=createCanvas(1152,384),c=a.getContext('2d'),d='../../../../cards/Y2-10/core/Y2-10-'
const [shell,glow,fx]=await Promise.all([d+'pumpkin.png',d+'pumpkin-glow.png','../Y2-10-fx-pumpkinparty.png'].map(load=>loadImage(load)))
c.fillStyle='#211135';c.fillRect(0,0,1152,384)
for(let [i,f] of [5,13,20].entries()){
 c.save();c.translate(192+384*i,225);c.scale(.68,.68);c.drawImage(shell,-255,-305,512,512);c.globalAlpha=(i+1)/3;c.drawImage(glow,-255,-305,512,512);c.globalAlpha=1;c.drawImage(fx,f%8*512,(f>>3)*512,512,512,-256,-256,512,512);c.restore()
}
require('fs').writeFileSync('../../../../previews/Y2-10/emission.png',a.toBuffer('image/png'))
})()
