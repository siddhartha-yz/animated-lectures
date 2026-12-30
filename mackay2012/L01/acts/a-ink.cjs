// Local palette and pen. Only the lecturer's words are revealed by letter.
const stage=require('../../core/stage.cjs')
const {c,E,mix,scope,textFont,label,arrow,W,stroke}=stage
const {hand,ink,rgb}=require('../../core/hand.cjs')
const {Path2D}=require('@napi-rs/canvas')
const gold='#FFDC48', red='#FF5A62',green='#45E697',aqua='#57D8F5',lav='#BF8CFF',sky='#61B5FF',teal='#59DDD2',copper='#FFA25F'
const clamp=v=>Math.max(0,Math.min(1,v)), smooth=(t,a,b)=>{let p=clamp((t-a)/(b-a));return p*p*(3-2*p)}
const parts=new Map()
function say(str,x,y,size,col,t,a,b,alpha=1,align='center',weight=400){
 if(t<=a||alpha<=.001)return
 if(t>=b)return label(str,x,y,size,col,alpha,{align,weight})
 c.font=textFont(size,weight)
 if(parts.size>224)parts.clear()
 const key=str+'@'+size+';'+weight
 if(!parts.has(key))parts.set(key,[0,...Array.from(str,(_,i)=>c.measureText(str.slice(0,i+1)).width)])
 const widths=parts.get(key),w=widths.at(-1)
 x-=align==='center'?w/2:align==='right'?w:0
 const u=(t-a)/(b-a)*(w+.3*size)
 let i=0;while(i<str.length&&widths[i+1]<=u-.3*size)i++
 if(i)label(str.slice(0,i),x,y,size,col,alpha,{align:'left',weight})
 for(let j=i;j<str.length&&widths[j]<u;j++){
  const k=smooth(u,widths[j],widths[j+1]+.3*size)
  label(str[j],x+widths[j+1],y+.035*size*(1-k),size,col,alpha*k,{align:'right',weight})
 }
}
function local(x,y,s,fn,r=0){
 c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,s);fn();c.restore()
}
function fill(path,col,alpha=1){
 scope(alpha,()=>{c.fillStyle=col;c.fill(new Path2D(path))})
}
function trace(x,y,u,v,col,p=1,w=4,h=21,a=1){
 if(p<=0)return
 arrow(x,y,mix(x,u,p),mix(y,v,p),col,w,a*Math.min(1,p*15),Math.min(h,Math.hypot(u-x,v-y)*p*.61))
}
function ellipse(x,y,rx,ry,col,w=3,alpha=1,angle=0){
 c.beginPath();c.ellipse(x,y,rx,ry,angle,0,Math.PI*2)
 if(w)stroke(col,w,alpha);else scope(alpha,()=>{c.fillStyle=col;c.fill()})
}
function poly(fn,n,col,w,a=1,progress=1){
 if(a<.001||progress<=0)return
 c.beginPath();c.moveTo(...fn(0))
 for(let i=1;i<=Math.ceil(n*progress);i++)c.lineTo(...fn(Math.min(i/n,progress)))
 stroke(col,w,a)
}
function reliable(t){
 // MacKay chalks the R first, then later the prefix "un" across the second line.
 local(316,359,1.51,()=>{
  ink('M-19 -25 Q-15 5 -17 44 M-27 -27 C12 -68 50 -32 -16 0 Q18 38 29 37',green,5.35,smooth(t,44.39,45.08))
  hand('elia',105,0,1,t,45.08,46.66,green)
  end(191,0,1,green,46.66,47.63)
 })
 hand('unrelia',823,505,1.51,t,56.1,58.65,red)
 end(1060,505,1.51,red,58.65,59.71)
 function end(x,y,s,col,a,b){
  local(x,y,s,()=>{
   ink('M4 29 C38 -52 5 -66 3 9 Q-1 53 32 20 C55 -15 19 -18 15 6 Q14 22 43 10',col,5.5,smooth(t,a,a+.45))
   hand('le',84,0,1,t,a+.45,b,col)
  })
 }
}
module.exports={...stage,hand,ink,rgb,gold,red,green,aqua,lav,sky,teal,copper,clamp,smooth,say,local,fill,trace,ellipse,poly,reliable}
