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
// Atom placement on a common TeX math axis. Geometry follows the layout in L01.
const {render}=require('../../core/base.cjs')
const key=k=>'m4a_'+k,geom={}
async function load(list){
 for(let [k,v] of Object.entries(list)){
  const [s,col=W]=typeof v==='string'?[v]:v
  if(geom[k]){
    if(geom[k].s!==s||geom[k].col!==col)throw Error('conflicting glyph '+k)
    continue
  }
  await stage.prep(key(k),s,col)
  const [,y,w,h]=render(s).match(/viewBox="(.*?)"/)[1].split(' ').map(Number)
  const {ox,oy}=stage.book.get(key(k))
  geom[k]={s,col,w:w/1000,dx:ox,dy:(y+h/2+250)/1000+oy}
 }
}
function mark(k,x,y,size,t=1,a=-1,b=0,u=1){stage.write(key(k),x,y,size,t,a,b,u)}
function row(t,x,y,size,arr,gap=.12,align=.5){
 let w=0,slots=[]
 for(let m of arr){
  if(typeof m==='string')m=[m]
  const [k,a=-1,b=0,u=1,space=gap]=m,width=geom[k].w*size
  if(slots.length)w+=space*size
  slots.push({k,a,b,u,x:w+width/2});w+=width
 }
 for(let slot of slots){
  const {k,a,b,u}=slot,g=geom[k]
  slot.x+=x-align*w
  mark(k,slot.x+size*g.dx,y+size*g.dy,size,t,a,b,u)
 }
 return slots
}
module.exports={...stage,hand,ink,rgb,gold,red,green,aqua,lav,sky,teal,copper,clamp,smooth,say,local,fill,trace,ellipse,poly,load,mark,row,key}
