module.exports=function(){
let s='<defs><radialGradient id="l"><stop stop-color="#fff3a1"/><stop offset="0.3" stop-color="#ff7d23" stop-opacity=".72"/><stop offset="1" stop-color="#ff4510" stop-opacity="0"/></radialGradient></defs>'
for(let i of [0,1]){
s+='<g transform="translate('+(i?4096:0)+' 0) scale('+(i?-1:1)+' 1)"><path stroke="#100f1d" stroke-width="7" fill="none" d="M0 60 Q864 549 1728 300"/>'
for(let x=50;x<1728;x+=121){
 let t=x/1728,y=60+978*t-738*t*t
 s+='<g transform="translate('+x+' '+y+') scale('+(1.35-t*.7)+')"><rect x="-10" y="-3" width="20" height="28" rx="4" fill="#311b1a"/><circle r="71" cy="39" fill="url(#l)"/><circle r="16" cy="39" fill="#ffba43"/><circle r="13" cy="40" fill="#fff5ce"/></g>'}
s+='</g>'}
return s}
