'use strict'
// Lecture 2 pp.13–14. In graph-local units axes run from (0,0) to (796,0).
// Sample equal intervals in information, not x, to preserve the almost vertical tail.
const S=require('./b-pen.cjs')
const {c,scope,W,E,mix,label,local,poly,mark,row,hp,frac,line,disk,smooth,swipe,trace,ink,G,Y,A,L,B,T,R}=S
const X=p=>796*p,Z=p=>142*Math.log2(p)
function curve(t,x=933,y=689,s=1){
 const u=smooth(t,750.11,752.69), v=smooth(t,752.1,754.33), h=smooth(t,759.37,761.63)
 local(x,y,s,()=>{
  trace(-62,0,867,0,W,u,4,21)
  trace(0,37,0,-627,W,v,4,21)
  if(h>0)poly(f=>[X(2**(-4.13+f*4.13)),142*(-4.13+f*4.13)],164,B,6,1,h)
 })
 mark('p',x+s*880,y+70*s,72*s,t,754.25,754.99)
 row(t,x-107*s,y-569*s,63*s,[['h',755.81,756.49],['l',756.52,756.91],['p',756.97,757.37],['r',757.39,757.83]],.046)
 for(const [idx,p,k,a,b] of [[0,1,'np',768.87,770.68],[1,.5,'p5',774.03,775.93],[2,.9,'p9',788.13,790.94],[3,.1,'p1',820.68,822.63]]){
  const xx=X(p),yy=Z(p),lift=E(t,a,b),tag=E(t,b,b+(idx===2?6.53:idx===3?2:1))
  mark(k,x+(xx+(idx===2?-13:idx===0?12:0))*s,y+s*(idx===1?89:80),s*(idx===1?56:49),t,a,b)
  if(lift>0)local(x,y,s,()=>{
    line(xx,-7,xx,10,G,3,lift)
    if(idx===3||idx===1){
     const rise=smooth(t,b-.23,b+1.01),run=smooth(t,b+.97,b+(idx===3?3.51:2.86))
     if(rise>0)line(xx,0,xx,yy*rise,T,3.3)
     if(run>0)line(xx,yy,xx*(1-run),yy,T,3.3)
    }
    if(idx===2){
     if(tag>0)line(xx,0,xx,yy*tag,Y,3.5)
     if(t>797.6)line(xx,yy,xx*(1-smooth(t,797.6,801.91)),yy,Y,3.1)
    }
    const point=idx===0?lift:tag
    if(point>0)disk(xx,yy,9*point,idx===2?Y:A)
  })
 }
 mark('z',x-s*38,y+s*38,s*48,t,771.49,773.22)
 mark('nh',x-s*43,y-s*142,s*55,t,778.3,779.53)
 mark('low',x-s*86,y-s*29,s*50,t,809.6,811.19)
 mark('high',x-s*68,y+s*Z(.1),s*51,t,834.19,836.61)
}
function compact(t,x,y,s,p=1){
 row(t,x-s*3.17,y,s,['h','l'],.051)
 row(t,x-s*2.35,y,s,['p'])
 row(t,x-s*1.84,y,s,['r'])
 row(t,x-.08*s,y,s,['eq','log'],.2)
 frac(t,x+2.11*s,y,s,1.08,['p'],-3,-2)
}
function evaluated(t,j,x,y,s,o=1){
 const a=j?827.26:803.25
 scope(o,()=>{
  row(t,x-s*2.44,y,s,[['log',a,a+1.9]])
  frac(t,x-.66*s,y,s,1.68,[j?'p1':'p9'],a+1.84,a+(j?4.84:5.24))
  row(t,x+s*.53,y,s,[['approx',a+(j?5.04:5.27),a+(j?5.75:5.81)],[j?'high':'low',a+(j?5.8:5.9),a+(j?7.69:7.77)]],.14,0)
 })
}
function chart(t){
 const pass=E(t,857.46,863.32),fall=E(t,855.67,858.65)
 curve(t,933-604*pass,689-40*pass,1-.329*pass)
 scope(1-fall,()=>{
   compact(t,417,177,83)
   readings(t)
 })
}
function readings(t){
 const {coin,bits}=require('./a-coin.cjs')
 for(const j of [0,1]){
   const e=j?E(t,839.9,841.82):E(t,792.6,794.72)
   const yy=j?374:583
   scope(e,()=>coin(162,yy,75,j))
   evaluated(t,j,517,yy,66)
 }
 // This is the actual excerpt from row 1 on slide 9. Displayed once the lecturer points back to the file.
 const vals=bits[0].slice(13,30)
 for(let i=0;i<vals.length;i++){
   const one=vals[i]==='1',t0=841.84+i*.085
   mark(one?'ny':'n0',128+i*38,784,48,t,t0,t0+.37)
   if(one)swipe(128+i*38,814,27,Y,E(t,844+i*.06,844.36+i*.06))
 }
}
module.exports={curve,compact,evaluated,chart,readings}
