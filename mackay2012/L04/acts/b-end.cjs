'use strict'
// Reusable from c: full end frame or either half, in source coordinates.
const S=require('./b-ink.cjs')
const {W,G,L,A,Y,write,put,swipe,say,label,scope,table,lengths,result6,symbols,trace,smooth,E}=S
function code6(t=1865,alpha=1){
 scope(alpha,()=>{
   symbols(t,173)
   table(t,6,475,{s:93})
   lengths(t,6,781)
   result6(t,475)
 })
}
function goals(t=1865,alpha=1){
 scope(alpha,()=>{
   label('Decode correctly!',1382,144,72,W)
   label('Uniquely decodable',1382,239,58,A)
   label('Easy to decode',1382,395,72,W)
   const p=smooth(t,1845.31,1846.44)
   trace(1228,452,1272,510,L,p,4,16)
   say('e.g. prefix code',1457,529,53,L,t,1846.43,1850.72)
   label('Small',1174,724,74,W)
   write(t,1482,724,72,['L','lp','C','comma','X','rp'],.045)
   swipe(1382,794,543,G,smooth(t,1851.1,1853.34))
 })
}
function end(t=1865,alpha=1){code6(t,alpha);goals(t,alpha)}
module.exports={init:S.init,code6,goals,end,draw:end}
