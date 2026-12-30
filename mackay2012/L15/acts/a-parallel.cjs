'use strict'
// Pages 19 and 20. The comparison is written three times in his
// different work areas. Keep the same two x-coordinates when returning.
const {c,E,mix,scope,ink,stroke,rule,rect,win,letters,at,math,row,load,underline,arrowPath,hand,local,disk,line,box,C,G,B,Y,L,W,O,R}=require('./ink.cjs')
const {record}=require('./a-memory.cjs')
const {pigeon}=require('./a-pigeon.cjs'),{cray}=require('./a-cray.cjs')
const {brain}=require('./a-brain.cjs')
const x1=559,x2=1358,sw=57
async function init(){
 await load({
 'ap.3000':[math`(\sim\!1000)`,G],'ap.3':[math`\sim 3`,O],'ap.10':['10',O],
 'ap.1pc':[math`1\%`,R]})
}
function ports(t){
 // The gate and the channel of his little transistor symbol, then
 // the two drain/source connections; do not add a truth table.
 const axis=1413,h=409
 const a=769.31
 for(const [i,[x0,y0,x,y]] of [
  [-57,0,-8,0],[-8,-35,-8,34],[4,-31,4,32],[4,-26,27,-26],
  [27,-26,27,-52],[4,27,27,27],[27,27,27,56]
 ].entries())rule(t,axis+x0,h+y0,axis+x,h+y,a+i*.356,a+i*.356+.46,W,4.21)
 at('ap.3',1531,h,55,t,772.98,773.99)
 letters('or',1610,h,46,W,t,773.87,774.49)
 at('ap.10',1683,h,57,t,774.48,775.34)
}
function filing(t){
 if(t<720.47||t>749.31)return
 // Reuse the actual file card from 110 s to illustrate a fresh slot.
 const u=win(t,720.47,749.31,2.83)
 const z=E(t,736.56,742.19)
 const p=1-E(t,742.89,746.93)
 scope(u,()=>{
  rule(t,1210,409,1257,430,722.93,724.35,Y,3.57,1,13)
  local(1513,433,.82,()=>{
   const lo=-298
   for(let i=0;i<3;i++){
    const x=lo+i*197
    rect(t,x,-71,181,143,721.03+i*.32,723.43+i*.39,C,3.24)
    if(i<2){
     record(t,x+90,0,.46,724.31+i*.53,726.13+i*.72)
     line(x+31,-22,x+77,-22,i?G:Y,4.57,E(t,726.18,728.29))
    }
   }
   if(t>729.74)scope(E(t,729.75,733.34),()=>{
    record(t,lo+482+41*(1-z),-174*(1-z),.46,729.9,733.42)
   })
   rule(t,lo+499,172,lo+499,94,742.41,744.53,G,3.78,p,15)
  })
 })
}
function clusters(t){
 // A schematic fan beneath the estimate on the board; identical
 // branches represent connectivity, not an architecture for storage.
 const size=win(t,755.24,784.17,2.9)
 if(size<=0)return
 const q=E(t,757.51,761.74)
 const n=27
 scope(size,()=>{
  local(224,450,1,()=>{
   for(let i=0;i<n;i++){
    const a=-1.46+(i+.15)*3.32/n
    const s=E(t,755.43+.25*i,757.68+.25*i)
    const x=-135*Math.cos(a),y=146*Math.sin(a)
    rule(t,0,0,x,y,755.4+i*.25,756.82+i*.25,C,2.43)
    disk(x,y,5.76*s,G)
   }
   disk(0,0,12.1*q,C)
  })
 })
}
function returnMarks(t){
 line(1074,217,1075,218,'#000',1,0)
 // His chalk X is to the left of "Serial", the little arrow points
 // back to "Parallel". The board itself has not changed locations.
 rule(t,1175,221,1213,264,882.1,882.59,W,4.42)
 rule(t,1176,263,1212,220,882.5,883.03,W,4.42)
 rule(t,836,243,707,243,887.91,889.92,C,4.2,1,17)
 underline(t,552,449,393,893.14,894.8,G,3.42,win(t,893.14,898.53,.89))
 underline(t,541,627,300,895.76,897.65,G,3.42,win(t,895.76,901.27,.79))
}
function board(t){
 const again=t>=878
 const tim=again?788.22:t
 letters('Cray',x2,92,79,O,t,702.16,704.26)
 letters('Pigeon',x1,92,79,C,t,704.35,706.89)
 letters('Serial',x2,244,sw,W,t,711.3,714.69)
 letters('CPU',1127,408,sw,Y,t,715.81,717.49)
 letters('New memories',x2,602,sw,W,t,721.56,726.67)
 letters('in new virgin hardware',x2,703,54,L,t,731.3,737.58)
 filing(tim)
 letters('Parallel',x1,244,sw,C,t,749.37,752.19)
 letters('High connectivity',x1,393,sw,G,t,754.71,758.52)
 at('ap.3000',x1,497,57,t,759.47,763.59)
 ports(t);clusters(tim)
 const q=[[1029,402],[931,405],[1004,587],[850,588]]
 const v=E(t,782.05,784.65)
 require('./ink.cjs').curve(q,W,3.72,1,v)
 letters('Distributed',x1,587,sw,G,t,784.39,788.76)
 letters('New memories',x1,696,sw,W,t,793.85,801.32)
 letters('stored in same hardware',x1,793,53,L,t,802.25,807.98)
 if(again)returnMarks(t)
}
function idea(t){
 letters('Pigeon',x1,116,76,C,t,809.59,812.18)
 letters('Cray',x2,116,76,O,t,812.19,814.14)
 letters('Robust',x1,258,72,G,t,815.47,818.13)
 letters('Not',x2,258,72,R,t,834.71,836.28)
 underline(t,x1,177,251,831.15,832.48,C,3.61)
 underline(t,x2,177,208,832.57,833.63,O,3.61)
 const u=1-E(t,845.7,849.69)
 if(u>0){
  pigeon(t,x1,577,575,818.31,822.76)
  cray(t,x2,622,436,834.39,838.47)
  const damage=win(t,838.49,845.43,.85)
  at('ap.1pc',1683,563,64,t,838.83,840.49,damage)
  rule(t,1643,609,1544,672,840.41,841.72,R,3.97,damage,14)
  scope(1-u,()=>{c.fillStyle='#000';c.fillRect(48,310,1824,573)})
 }
 letters('Idea',337,540,71,C,t,850.77,852.73)
 underline(t,337,599,169,852.48,852.95,C,4.03)
 // "maybe" has a looped lower-case b in addition to the shared pen.
 const q=E(t,852.96,856.33)
 if(q>0){
  hand('may',580,536,.973,t,852.96,854.57,Y,5.12)
  ink('M652 562 C677 496 658 461 650 530 C639 582 648 539 667 527 C688 517 682 559 660 562 Q647 565 645 549',Y,4.53,E(t,854.42,855.47))
  hand('e',707,536,.973,t,855.37,856.33,Y,5.03)
 }
 letters('the style of computation',1193,541,68,W,t,868.35,876.66)
 letters('is the key',1192,675,71,Y,t,876.7,880.15)
}
function leave(t){
 // Return to the memory task he set up at 67 s. He has not yet
 // drawn a feedforward network or a feedback loop on the board.
 require('./ink.cjs').enter(t,901.24,905.22,board,()=>{
  brain(t,960,326,682,900.31,911.22)
  letters('Storing and recalling memories',960,739,75,C,t,905.01,909.53)
 },1)
}
function draw(t){
 const {enter}=require('./ink.cjs')
 if(t<807.94)return board(t)
 if(t<812.25)return enter(t,807.94,812.25,board,idea)
 if(t<880.19)return idea(t)
 if(t<882.27)return enter(t,880.19,882.27,idea,board,-1)
 if(t<901.24)return board(t)
 leave(t)
}
module.exports={init,draw,board,idea,leave}
