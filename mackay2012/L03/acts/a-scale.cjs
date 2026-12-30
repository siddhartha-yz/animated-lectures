'use strict'
// L02 b/c, same Roberval balance geometry as L01 dEnd.cjs.
// Pivot is the upper central pin. Radians clockwise, trays stay level.
const {c,W,K,line,disk,ring,scope,stroke}=require('../../core/stage.cjs')
const {ink}=require('../../core/hand.cjs')
const C='#57D8F5',Y='#FFDC48',B='#61B5FF'
const navy='#002844',mint='#63EAC5',edge='#C6FBEF',indigo='#153665',steel='#409AF4',brass='#FFC95B'
function poly(pts,fill,col,w=3){
 c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()
 if(fill){c.fillStyle=fill;c.fill()}
 if(col)stroke(col,w)
}
function ball(x,y,r,m="",p=1){
 // Identical, opaque in every position: no advance hint about the odd ball.
 disk(x,y,r,'#39BFAE')
 c.save();c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.clip()
 disk(x-.19*r,y-.22*r,.988*r,'#74E3C9')
 c.beginPath();c.arc(x,y,.74*r,-2.63,-1.96);stroke('#CBFFF0',Math.max(2,.087*r))
 c.restore()
 ring(x,y,r,'#9EF9E9',Math.max(1,.055*r))
 if(m)mark(x,y,r,m,p)
}
const arm=524,hinge=448,offset=122,pan=266
function pin(x,y,r,col){
 disk(x,y,r+3,K);disk(x,y,r,col);disk(x,y,r*.52,indigo);disk(x-1,y-1,r*.21,edge)
}

function mark(x,y,r,m,p=1){
 const paths={
 H:'M-11 -15 L-11 15 M-11 -1 L11 -1 M11 -15 L11 15',
 L:'M-8 -15 L-8 15 L10 15',
 G:'M11 -9 C5 -21 -13 -16 -13 0 C-13 13 -3 20 11 12 L11 1 L3 1'
 }
 if(!paths[m]||p<=0)return
 c.save();c.translate(x,y);c.scale(r/28,r/28)
 ink(paths[m],{H:'#7A0027',L:'#270477',G:'#004645'}[m],4.6,p)
 c.restore()
}
function pans(x=960,y=448,s=1,theta=0){
 return [-1,1].map(d=>[x+d*arm*s*Math.cos(theta),y+s*(pan-hinge+d*arm*Math.sin(theta))])
}
function scale(x=960,y=448,s=1,theta=0){
 c.save(); c.translate(x,y);c.scale(s,s);c.translate(-960,-hinge)
 const dx=arm*Math.cos(theta),dy=arm*Math.sin(theta)
 scope(1,()=>{
  // A parallelogram linkage (Roberval balance). The end posts remain vertical and its trays horizontal.
  const foot=1
  poly([[960-252*foot,724],[876,642],[1044,642],[960+252*foot,724]],indigo,steel,4)
  line(960-255*foot,724,960+255*foot,724,C,8)
  line(960,644,960,hinge-36,steel,24)
  line(960-58,642,1018,642,C,4.8)
  poly([[954,hinge+3],[966,hinge+3],[960+109*Math.sin(theta),hinge-109*Math.cos(theta)]],Y)
  for(let i=-2;i<=2;i++){
   const d=i*.07
   line(960+116*Math.sin(d),hinge-116*Math.cos(d),960+130*Math.sin(d),hinge-130*Math.cos(d),W,i?2.7:4.1)
  }
  for(const base of [hinge,hinge+offset]){
    const v=1
    line(960-dx*v,base-dy*v,960+dx*v,base+dy*v,'#D58E32',16)
    line(960-dx*v,base-dy*v-3,960+dx*v,base+dy*v-3,brass,8)
    pin(960,base,17,C)
  }
  for(const d of [-1,1]){
    const x=960+d*dx,h=d*dy
    const v=1
    scope(v,()=>{
     line(x,pan+h+3,x,hinge+offset+h,steel,11)
     line(x-2,pan+h+3,x-2,hinge+offset+h,C,4)
     for(const base of [hinge,hinge+offset])pin(x,base+h,12,C)
     const m=188*v
     poly([[x-m,pan+h],[x-m+27,pan+h+21],[x+m-27,pan+h+21],[x+m,pan+h]],'#1466A6',B,3)
     line(x-m,pan+h-18,x-m,pan+h,C,6)
     line(x-m,pan+h,x+m,pan+h,C,6)
     line(x+m,pan+h,x+m,pan+h-18,C,6)
    })
  }
 })

 c.restore()
 return pans(x,y,s,theta)
}
// Output indices 0..n-1 left, 12-n..11 right, n..11-n on the table.
// Radius 28*s, left and right ordered L to R within each group.
function coords(x=960,y=448,s=1,theta=0,n=6){
 const ends=pans(x,y,s,theta)
 return Array.from({length:12},(_,i)=>{
   const d=i<6?-1:1,j=i<6?i:11-i
   if(j<n){
    const [u,v]=ends[d<0?0:1]
    return [u+d*((n-1)/2-j)*61*s,v-31*s]
   }
   return [x+d*(690-(j-n)*70)*s,y+248*s]
 })
}
function end(){
 scale()
 for(const [x,y] of coords())ball(x,y,28)
}
module.exports={pans,scale,coords,ball,mark,end}
