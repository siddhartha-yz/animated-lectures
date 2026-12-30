// MacKay L04. Position separate Write strokes on a common TeX math axis.
// A small atom can then move between rows without resetting the rest of a line.
const S=require('../../core/stage.cjs')
const {c,W,K,book,prep,tex,write,mix,E,line,arrow,scope}=S
const {render}=require('../../core/base.cjs')
const H=require('../../core/hand.cjs')
const C='#57D8F5',Y='#FFDC48',G='#45E697',R='#FF5A62',V='#BF8CFF',B='#61B5FF',T='#59DDD2'
const id=k=>'dk4_'+k, geom={}
async function load(list){
  for(let [k,v] of Object.entries(list)){
    const [s,col=W]=typeof v==='string'?[v]:v
    if(geom[k]){
      if(geom[k].s!==s||geom[k].col!==col)throw Error('conflicting chalk '+k)
      continue
    }
    await prep(id(k),s,col)
    const [,y,w,h]=render(s).match(/viewBox="(.*?)"/)[1].split(' ').map(Number)
    const {ox,oy}=book.get(id(k))
    geom[k]={s,col,w:w/1000,dx:ox,dy:(y+h/2+250)/1000+oy}
  }
}
function mark(k,x,y,size,t=1,a=-1,b=0,u=1){write(id(k),x,y,size,t,a,b,u)}
function at(k,x,y,size,t,a,b,u=1){
 const m=geom[k]
 mark(k,x+size*m.dx,y+size*m.dy,size,t,a,b,u)
}
function layout(x,y,size,arr,gap=.12,align=.5){
 let w=0, slots=[]
 for(let m of arr){
   if(typeof m==='string')m=[m]
   const [k,a=-1,b=0,u=1,space=gap]=m, width=geom[k].w*size
   if(slots.length)w+=space*size
   slots.push({k,a,b,u,x:w+width/2,w:width,l:w,r:w+width,size,y});w+=width
 }
 let left=x-align*w
 for(const p of slots){p.x+=left;p.l+=left;p.r+=left}
 return slots
}
function paint(t,p){for(let q of p)at(q.k,q.x,q.y,q.size,t,q.a,q.b,q.u);return p}
function row(t,...args){return paint(t,layout(...args))}
function move(p,q,u){return {...p,x:mix(p.x,q.x,u),y:mix(p.y,q.y,u),size:mix(p.size,q.size,u)}}
function along(x,y,X,Y,p,col=W,w=4,alpha=1,head=0){
 if(p<=.001||alpha<=.001)return
 const a=alpha*Math.min(1,p*12)
 const args=[x,y,mix(x,X,p),mix(y,Y,p),col,w,a]
 if(head)arrow(...args,head*Math.min(1,p*5));else line(...args)
}
function slant(x,y,w,t,a,b,col=Y,alpha=1,weight=4){
 H.ink('M '+(x-w/2)+' '+y+' q '+w*.55+' 4 '+w+' -2',col,weight,E(t,a,b),alpha)
}
module.exports={...S,...H,C,Y,G,R,V,B,T,load,mark,at,row,layout,paint,move,along,slant}
