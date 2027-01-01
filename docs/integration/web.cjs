// Create small derivatives for the Pages-only 13s player. Leave the source tree untouched.
const sharp=require('sharp'),fs=require('fs')
const dir=process.argv[2]+'/screen'
fs.mkdirSync(dir,{recursive:true})
sharp.concurrency(1)
async function main(){
 for(let i=1;i<=12;i++){
 const y='Y2-'+String(i).padStart(2,'0'),core='egg mixer charged charged charged impact normal lit rune-tablet lit assembled assembled'.split(' ')[i-1]
 const base='cards/'+y+'/',fx='vfx/'+y+'/'
 const primary=JSON.parse(fs.readFileSync(base+'manifest.json')).find(r=>r.path.startsWith(fx)&&r.path.endsWith('.png')&&!/\/(rare|ambient)\//.test(r.path)).path
 for(let [k,p,w] of [['core',base+'core/'+y+'-'+core+'.png',768],['rare',fx+'rare/'+y+'-fx-rare.png',2048],['burst',primary,2048],['top',base+'pack/'+y+'-pack-top.png',500],['body',base+'pack/'+y+'-pack-body.png',500]]){
 let dest=dir+'/'+y+'-'+k+'.webp'
 if(!fs.existsSync(dest)){
 await sharp(p).resize(w).webp({quality:92,effort:3}).toFile(dest+'.tmp')
 fs.renameSync(dest+'.tmp',dest)
 }
 }
 console.log(y)
 }
}
main()
