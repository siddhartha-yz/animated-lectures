// The outcomes follow the lecturer's chalk alphabet, top to bottom.
// In image coordinates positive angle means the left pan is high.
'use strict'
const {scale,ball,pans}=require('./b-scale.cjs')
const {c,K,C,W,G,Y,B,V,R,mix,E,win,scope,rgb,ink,line,along}=require('./cInk.cjs')
const tilt=.146, x0=395, s0=.465
const HUES=[C,Y,'#FD8BAF']
const order=[166,440,714]
const proposals=[['GGGG','LLLL','HHHH'],['GGG','LLL','LHHHHG'],['HHL','HHL','LLGGGG']]

// A stylised open pan and two upright posts in the order he draws them.
// The same chalk shorthand is used for the outcomes of both weighings.
function sign(x,y,w,state,p=1,focus=0){
 if(p<=0)return
 const flip=1-state,h=flip*22,col=HUES[state]
 c.save();c.translate(x,y);c.scale(w/200,w/200)
 const a=(lo,hi)=>Math.max(0,Math.min(1,(p-lo)/(hi-lo)))
 function tray(dx,dy,k){
  const d='M -31 -13 Q -30 -4 -28 0 H 28 Q 30 -6 31 -13'
  c.save();c.translate(dx,dy)
  ink(d,rgb(W,col,.15+.85*focus),5,k)
  c.restore()
 }
 tray(-67,-11-h,a(0,.22))
 const slope='M -67 '+(-11-h)+' v20 L 67 '+(9+h)+' v-20'
 ink(slope,col,5.8+focus*1.3,a(.22,.74))
 tray(67,-11+h,a(.74,1))
 c.restore()
}
function racks(table){
 if(table==='LHHHHG')return ['LHHHH','G']
 if(table==='LLGGGG')return ['LL','GGGG']
 if(table.length>4)return [table.slice(0,3),table.slice(3)]
 return [table]
}
function rowPoints(x,y,s,marks,r){
 return [...marks].map((m,i)=>({x:x+(i-(marks.length-1)*.5)*2.19*r,y,r,m}))
}
// Option 'opened' lets the small stash move below the scale as a row
// in the close view. The identities on each pan stay fixed.
function positions(x,y,s,left,right,table,theta=0,opened=0){
 let r=s*42.26
 const [l,h]=pans(x,y,s,theta)
 const on=(ray,ms)=>rowPoints(ray[0],ray[1]-r-s*4.4,s,ms,r)
 let off=[],cx=mix(x+1014*s-opened*(166+1014*.22)+47*win(opened,.01,.55,.16),x,E(opened,.36,.98)),cy=y+448*s*E(opened,.03,.60)
 const rows=racks(table),all=rowPoints(cx,cy,s,table,r)
 let i=0
 for(let j=0;j<rows.length;j++){
  let pts=rowPoints(cx,cy+(j-(rows.length-1)*.5)*r*2.22,s,rows[j],r)
  for(let pt of pts) {
   const q=all[i++]
   off.push({...pt,x:mix(pt.x,q.x,E(opened,.02,.26)),y:mix(pt.y,q.y,E(opened,.25,.48))})
  }
 }
 const len=mix(Math.max(2,...rows.map(m=>m.length)),table.length,opened)
 return {l:on(l,left),h:on(h,right),off,r,cx,cy,base:cy+r*(1.26+1.11*(rows.length-1)*(1-E(opened,.25,.48))),w:len*2.19*r+1.15*r}
}
function rest(q,p=1){
 along(q.cx-q.w/2,q.base,q.cx+q.w/2,q.base,p,'#8BBCED',4)
}
function scheme(x,y,s,left,right,table,theta=0){
 const q=positions(x,y,s,left,right,table,theta)
 scale(x,y,s,theta)
 if(table)rest(q)
 for(let b of [...q.l,...q.h,...q.off])ball(b.x,b.y,b.r,b.m)
 return q
}
module.exports={sign,HUES,tilt,x0,s0,order,proposals,positions,rest,scheme}
